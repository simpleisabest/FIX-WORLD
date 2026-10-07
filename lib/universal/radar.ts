import { normalizeLanguage, coreLanguage } from './languages';
export type LanguageEvent = { type:'language-switch'|'translation-request'|'cache-hit'|'translation-failure'|'solved-session'|'return-visit'; coreLocale:string; requestedLocale:string; onDemand:boolean };
// Extend existing 24/7 RADAR through this port. No telemetry transport or identifiers.
export interface LanguageRadarPort { emit(event:LanguageEvent):void; }
export const languageRadar:LanguageRadarPort={ emit:()=>{} };
export type LanguageDemand = { language:string; requests:number; uniqueUsers:number; qualityPassed:boolean; maintenanceReviewed:boolean; safetyReviewed:boolean; seoOpportunityReviewed:boolean; solvedSessions?:number; returnRate?:number; coarseCountries?:string[]; revenuePotential?:number; traffic?:number; cacheHits?:number; translationFailures?:number; deviceBreakdown?:Partial<Record<"mobile"|"tablet"|"desktop",number>>; searchQueryLanguages?:Record<string,number> };
export function languagePromotionProposals(demand:LanguageDemand[]) {
  return demand.filter(item=>normalizeLanguage(item.language)&&!coreLanguage(item.language)&&Number.isFinite(item.requests)&&item.requests>=100&&Number.isFinite(item.uniqueUsers)&&item.uniqueUsers>=50&&item.qualityPassed&&item.maintenanceReviewed&&item.safetyReviewed&&item.seoOpportunityReviewed).map(item=>({ language:normalizeLanguage(item.language) as string, stage:'PROPOSAL_ONLY' as const, humanApprovalRequired:true as const, requests:item.requests, uniqueUsers:item.uniqueUsers }));
}
export function languageSearchContext(language:string, identifiers:readonly string[],canonicalEntityId?:string) {
  return { language:normalizeLanguage(language), identifiers:[...identifiers], canonicalEntityId:canonicalEntityId??null };
}
