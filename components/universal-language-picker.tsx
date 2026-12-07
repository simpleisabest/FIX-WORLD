"use client";
import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Locale } from '@/lib/i18n';
import type { Messages } from '@/lib/messages';
import { coreLanguage, detectLanguage, languageCatalog, languageDirection, normalizeLanguage, readLanguagePreference, saveLanguagePreference, searchLanguages, type LanguageEntry } from '@/lib/universal/languages';
import { hashSource, universalTranslation } from '@/lib/universal/translation';
import { languageRadar } from '@/lib/universal/radar';

/**
 * 70개 언어 선택기.
 *
 * 모든 행은 `국기 + 자국어명 + 나라 이름 + 언어 코드`를 함께 보여 준다.
 * 국기는 레지스트리의 ISO 국가 코드에서 계산되므로 국기와 나라가 어긋날 수 없고,
 * 영어·스페인어·아랍어처럼 여러 나라가 쓰는 언어는 대표 나라 이름을 함께 적어
 * "왜 이 국기인지"가 화면에서 바로 읽히게 한다.
 */
export function UniversalLanguagePicker({ locale, labels, sourceTitle, trigger }: { locale:Locale; labels:Messages['universal']; sourceTitle:string; trigger:React.ReactNode }) {
  const dialogRef=useRef<HTMLDialogElement>(null);
  const id=useId(); const router=useRouter();
  const [query,setQuery]=useState(''); const [requested,setRequested]=useState<string|null>(null);
  const [suggestion,setSuggestion]=useState<string|null>(null); const [invalid,setInvalid]=useState(false);
  function refreshPreference() {
    let manual:string|null=null;
    try {manual=readLanguagePreference(window.localStorage);} catch {}
    const detection=detectLanguage({manual,currentLocale:locale,browserLanguages:navigator.languages});
    setRequested(manual && !coreLanguage(manual) ? manual : null);
    setSuggestion(detection.suggestion && coreLanguage(detection.suggestion)!==locale ? detection.suggestion : null);
  }
  function persist(code:string) {try {saveLanguagePreference(window.localStorage,code);} catch {}}
  async function choose(value:string) {
    const code=normalizeLanguage(value); if(!code){setInvalid(true);return;}
    setInvalid(false); persist(code);
    const core=coreLanguage(code);
    languageRadar.emit({type:core?'language-switch':'translation-request',coreLocale:locale,requestedLocale:code,onDemand:!core});
    if(core){dialogRef.current?.close();router.push(`/${core}`);return;}
    setRequested(code); setSuggestion(null);
    // Capability check uses only curated UI copy, never the troubleshooting input.
    await universalTranslation.request({targetLanguage:code,translationVersion:'universal-v1',content:{canonicalId:'homepage.title',sourceVersion:'core-ui-v1',sourceHash:await hashSource(sourceTitle),sourceLanguage:locale,text:sourceTitle,risk:'GREEN',identifiers:['FIX WORLD']}});
  }
  function body(item:LanguageEntry) {
    return <>
      <span className="language-flag" aria-hidden="true">{item.flag}</span>
      <span className="universal-option__names">
        <bdi lang={item.code} dir={item.direction}>{item.nativeName}</bdi>
        <span className="universal-option__country"><bdi dir="ltr">{item.countryName}</bdi> · <bdi dir="ltr">{item.code}</bdi></span>
      </span>
    </>;
  }
  const options=searchLanguages(query);
  const code=normalizeLanguage(query.trim());
  const name=(value:string)=>languageCatalog.find(item=>item.code===value)?.nativeName??value;
  return <>
    <button type="button" className="language-more" onClick={()=>{refreshPreference();dialogRef.current?.showModal();}}>{trigger}</button>
    <dialog ref={dialogRef} className="universal-picker" aria-labelledby={id}>
      <div className="universal-picker__heading"><h2 id={id}>{labels.title}</h2><button type="button" onClick={()=>dialogRef.current?.close()}>{labels.close}</button></div>
      <p>{labels.helper}</p>
      {suggestion && <p className="language-suggestion">{labels.suggestion}: <button type="button" onClick={()=>void choose(suggestion)}><bdi lang={suggestion}>{name(suggestion)}</bdi></button></p>}
      <label className="universal-picker__search">{labels.search}<input type="search" value={query} onChange={event=>{setQuery(event.target.value);setInvalid(false);}} maxLength={80} dir="auto" /></label>
      <div className="universal-picker__options">
        {options.map(item=>item.core
          ? <Link key={item.code} href={`/${item.code}`} lang={item.code} onClick={()=>{persist(item.code);languageRadar.emit({type:"language-switch",coreLocale:locale,requestedLocale:item.code,onDemand:false});dialogRef.current?.close();}}>{body(item)}</Link>
          : <button type="button" key={item.code} onClick={()=>void choose(item.code)}>{body(item)}</button>)}
      </div>
      <button type="button" className="universal-picker__code" onClick={()=>void choose(query.trim())}>{labels.useCode}{code && <>: <bdi dir="ltr">{code}</bdi></>}</button>
      {invalid && <p role="alert">{labels.invalidCode}</p>}
      {requested && <div role="status" className="universal-picker__status"><p>{labels.preference}: <bdi lang={requested} dir={languageDirection(requested)}>{name(requested)}</bdi></p><p>{labels.unavailable}</p></div>}
    </dialog>
  </>;
}
