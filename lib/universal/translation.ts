import { normalizeLanguage, coreLanguage } from './languages';
export type Risk = 'GREEN' | 'YELLOW' | 'ORANGE' | 'RED';
export type Verification = 'OFFICIAL' | 'VERIFIED' | 'AI_TRANSLATED' | 'COMMUNITY_REVIEWED' | 'UNVERIFIED';
export type Content = { canonicalId: string; sourceVersion: string; sourceHash: string; sourceLanguage: string; text: string; risk: Risk; identifiers: string[]; evidenceUrl?: string };
export type TranslationRequest = { content: Content; targetLanguage: string; translationVersion: string };
export type Translation = { text: string; targetLanguage: string; sourceHash: string; translationVersion: string; verification: Verification; reviewedSafety: boolean; evidenceUrl?: string };
export interface TranslationAdapter { id: string; tier: 'official' | 'open-source' | 'ai' | 'human'; costUnits: number; translate(request: TranslationRequest): Promise<Translation>; }
export interface TranslationCache { get(key: string): Translation | undefined; set(key: string, value: Translation): void; invalidate(canonicalId: string, sourceHash: string): void; }
export async function hashSource(text: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((value) => value.toString(16).padStart(2,'0')).join('');
}
export function cacheKey(request: TranslationRequest) {
  return JSON.stringify([request.content.canonicalId,request.content.sourceVersion,request.content.sourceHash,request.targetLanguage,request.translationVersion]);
}
export function protectedIdentifiers(text: string, identifiers: string[] = []) {
  return [...new Set([...identifiers,...(text.match(/FIX WORLD™?|https?:\/\/[^\s<>]+|\bHTTP\s+\d{3}\b|\b[A-Z]+(?:_[A-Z0-9]+)+\b|\b[PBCU]\d{4}\b|\b0x[0-9a-fA-F]+\b|\b(?:HTTP|TLS|USB)\/\d(?:\.\d+)?\b|\bv?\d+\.\d+(?:\.\d+)?\b/g) ?? [])])];
}
export function qualityAndSafety(request: TranslationRequest, value: Translation): boolean {
  const { content } = request;
  if (!value.text.trim() || value.text.length > 100000 || /\uFFFD|\[object Object\]|<script\b/i.test(value.text)) return false;
  if (value.sourceHash !== content.sourceHash || normalizeLanguage(value.targetLanguage) !== request.targetLanguage || value.translationVersion !== request.translationVersion) return false;
  if (!protectedIdentifiers(content.text,content.identifiers).every((identifier) => value.text.includes(identifier))) return false;
  if (!['OFFICIAL','VERIFIED','COMMUNITY_REVIEWED'].includes(value.verification)) return false;
  if (content.risk !== 'GREEN' && (!content.evidenceUrl || value.evidenceUrl !== content.evidenceUrl)) return false;
  if (['ORANGE','RED'].includes(content.risk) && (value.reviewedSafety!==true || !['OFFICIAL','VERIFIED'].includes(value.verification))) return false;
  return true;
}
export class MemoryTranslationCache implements TranslationCache {
  private entries = new Map<string,{ value: Translation; expires: number }>();
  constructor(private capacity=100,private ttlMs=3600000,private now=()=>Date.now()) {}
  get(key: string) { const entry=this.entries.get(key); if (!entry) return; if (entry.expires<=this.now()) { this.entries.delete(key); return; } return { ...entry.value }; }
  set(key: string,value: Translation) { if (this.capacity<=0) return; this.entries.delete(key); if (this.entries.size>=this.capacity) this.entries.delete(this.entries.keys().next().value as string); this.entries.set(key,{value:{...value},expires:this.now()+this.ttlMs}); }
  invalidate(canonicalId: string,sourceHash: string) { for (const key of this.entries.keys()) { const parts=JSON.parse(key); if(parts[0]===canonicalId&&parts[2]!==sourceHash) this.entries.delete(key); } }
}
export type Result = { state:'core'; locale:string } | { state:'ready'; translation:Translation; from:'official'|'cache'|'adapter' } | { state:'unavailable'|'blocked'|'invalid'|'failed' };
// Memory guards are a testable frontend policy, NOT authoritative distributed rate/bot enforcement.
export type TranslationPolicy = { enabled:boolean; dailyBudget:number; requestsPerMinute:number; isAutomatedTraffic?:(request:TranslationRequest)=>boolean };
export const universalSeoPolicy={ index:false, createRoutes:false, includeInSitemap:false } as const;
export class TranslationService {
  private pending = new Map<string,Promise<Result>>();
  private spent=0; private requestTimes:number[]=[]; private day='';
  constructor(private cache:TranslationCache,private adapters:TranslationAdapter[]=[],private policy:TranslationPolicy={ enabled:false, dailyBudget:0, requestsPerMinute:20 },private official?: (request:TranslationRequest)=>Promise<Translation|undefined>) {}
  async request(input:TranslationRequest):Promise<Result> {
    const target=normalizeLanguage(input.targetLanguage);
    if(!target || !input.translationVersion || !input.content.canonicalId || !input.content.sourceVersion || input.content.text.length>50000 || !['GREEN','YELLOW','ORANGE','RED'].includes(input.content.risk)) return {state:'invalid'};
    const core=coreLanguage(target); if(core) return {state:'core',locale:core};
    const request={...input,targetLanguage:target};
    if(this.pending.size>=100) return {state:'blocked'};
    if(await hashSource(request.content.text)!==request.content.sourceHash) return {state:'invalid'};
    const key=cacheKey(request);
    if(this.pending.has(key)) return this.pending.get(key) as Promise<Result>;
    const run=this.resolve(request,key); this.pending.set(key,run);
    try {return await run;} finally {this.pending.delete(key);}
  }
  private async resolve(request:TranslationRequest,key:string):Promise<Result> {
    try {
      this.cache.invalidate(request.content.canonicalId,request.content.sourceHash);
      const official=await this.official?.(request);
      if(official && official.verification==='OFFICIAL' && qualityAndSafety(request,official)) {this.cache.set(key,official);return {state:'ready',translation:official,from:'official'};}
      const cached=this.cache.get(key);
      if(cached&&qualityAndSafety(request,cached)) return {state:'ready',translation:cached,from:'cache'};
      if(!this.adapters.length) return {state:'unavailable'};
      if(!this.policy.enabled || !Number.isFinite(this.policy.dailyBudget) || this.policy.dailyBudget<0 || !Number.isInteger(this.policy.requestsPerMinute) || this.policy.requestsPerMinute<=0) return {state:'blocked'};
      if(this.policy.isAutomatedTraffic?.(request)) return {state:'blocked'};
      const now=Date.now(); const day=new Date(now).toISOString().slice(0,10);
      if(day!==this.day){this.day=day;this.spent=0;}
      this.requestTimes=this.requestTimes.filter(time=>now-time<60000);
      if(this.requestTimes.length>=this.policy.requestsPerMinute) return {state:'blocked'};
      this.requestTimes.push(now);
      const priority={official:0,'open-source':1,ai:2,human:3};
      for(const adapter of [...this.adapters].sort((a,b)=>priority[a.tier]-priority[b.tier])) {
        if(!Number.isFinite(adapter.costUnits)||adapter.costUnits<0||this.spent+adapter.costUnits>this.policy.dailyBudget) continue;
        this.spent+=adapter.costUnits;
        const value=await adapter.translate(request);
        if(qualityAndSafety(request,value)){this.cache.set(key,value);return {state:'ready',translation:value,from:'adapter'};}
      }
      return {state:'blocked'};
    } catch {return {state:'failed'};}
  }
}
// No provider, no transport, no persistent shared cache in this frontend phase.
export const universalTranslation = new TranslationService(new MemoryTranslationCache());
