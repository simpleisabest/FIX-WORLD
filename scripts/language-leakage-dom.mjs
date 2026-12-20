import { catalogue, contactEmail, dictionaries, dictionaryMaps, isIdentifier, localeInfo, normalize, scriptIssue } from './i18n-policy.mjs';

export function homepageRules(locale) {
  const t = dictionaries[locale];
  const rules = [];
  const add = (selector, key, attribute) => rules.push({ selector, key, expected: key.split('.').reduce((value, part) => value[part], t), attribute });
  const array = (selector, key) => key.split('.').reduce((value, part) => value[part], t).forEach((text, index) => { rules.push({ selector, index, key: `${key}.${index}`, expected: text }); });
  add('.skip-link', 'skip'); add('.desktop-nav', 'navigation', 'aria-label');
  for (const [selector, key] of [
    ['.hero .eyebrow','eyebrow'], ['.hero h1','title'], ['.hero__subtitle','subtitle'], ['.hero__question','question'], ['.search-helper','searchHelper'],
    ['.search-box label','placeholder'], ['.search-box button','search'], ['.quick-inputs legend','quickLabel'],
    ['.trust-strip','trustLabel'], ['#solutions h2','trending'], ['#solutions .section-description','trendingBody'], ['.empty-pill','trendingTag'],
    ['#categories h2','categories'], ['#categories .section-description','categoriesBody'],
    ['.safety-card__content .section-kicker','safetyEyebrow'], ['.safety-card__content h2','safetyTitle'], ['.safety-card__content .section-description','safetyBody'],
    ['#method .section-kicker','methodEyebrow'], ['#method h2','methodTitle'], ['.success-card .section-kicker','successEyebrow'], ['.success-card h2','successTitle'],
    ['.success-card .section-description','successBody'], ['.success-empty > span','successBadge'], ['.footer__intro','footerIntro'],
    ['.footer-navigation','footerNavigation'], ['#community-info p','community'],
  ]) add(selector, key, key === 'trustLabel' || key === 'footerNavigation' ? 'aria-label' : undefined);
  add('#problem-search', 'placeholder', 'placeholder');
  array('.desktop-nav a', 'nav'); array('.quick-inputs__grid button', 'quick'); array('.category-card', 'categoryNames');
  array('.safety-card ul li', 'safetyPoints'); array('.steps h3', 'steps'); array('.steps p', 'stepDescriptions');
  t.trust.forEach(([heading, body], index) => {
    rules.push({selector:'.trust-item h2',index,key:`trust.${index}.0`,expected:heading},{selector:'.trust-item p',index,key:`trust.${index}.1`,expected:body});
  });
  t.footer.slice(0, 6).forEach((text, index) => { rules.push({selector:'.footer-navigation > a, .footer-navigation > details > summary',index,key:`footer.${index}`,expected:text}); });
  // 약관·개인정보는 접히는 안내문이 아니라 자기 주소를 가진 문서 페이지로 간다(2026-12-15).
  rules.push({selector:'.footer-navigation a[href$="/privacy"]',key:'footer.4',expected:t.footer[4]},
    {selector:'.footer-navigation a[href$="/terms"]',key:'footer.5',expected:t.footer[5]});
  // 2026-12-20: 푸터 최하단은 [편지 SVG] support@… 한 줄(라벨 없음)로 바뀌었다(대표님 지시).
  rules.push({selector:'.footer__contact',key:'contactLabel',expected:contactEmail},
    {selector:'.footer__contact-link',key:'contactLabel',attribute:'aria-label',expected:`${t.contactLabel}: ${contactEmail}`},
    {selector:'.footer__legal',key:'copyright',expected:`© ${new Date().getFullYear()} ${t.copyright}`});
  for (const scope of ['.header','.footer']) {
    rules.push({selector:`${scope} .language-selector > summary`,key:'language',attribute:'aria-label',expected:`${t.language}: ${localeInfo[locale].name}`},
      {selector:`${scope} .language-selector > summary bdi`,key:'language',expected:localeInfo[locale].name});
    add(`${scope} .language-options`, 'language', 'aria-label');
  }
  return rules;
}
export async function collectPage(page, rules = []) {
  return page.evaluate((rules) => {
    function path(element) { return element.id ? `#${element.id}` : `${element.tagName.toLowerCase()}.${[...element.classList].join('.')}`; }
    function visible(element) { return element.checkVisibility() && element.getBoundingClientRect().width > 0 && element.getBoundingClientRect().height > 0; }
    function context(element) {
      const native = element.closest('bdi[lang],.language-option[lang],.universal-picker__options a[lang]');
      const summary = element.closest('.language-selector > summary');
      const option = element.closest('.language-option,.universal-picker__options a,.universal-picker__options button');
      const code = element.closest('.universal-picker__options span,.universal-picker__code bdi');
      return { locator: path(element), lang: native?.getAttribute('lang'), summary: Boolean(summary), option: Boolean(option),
        requested: Boolean(element.closest('[role=status] bdi,.language-suggestion bdi')), code: Boolean(code),
        selectorAria: Boolean(summary && element === summary) };
    }
    const text = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const element = walker.currentNode.parentElement;
      if (!element || element.closest('script,style,svg,noscript,template') || !visible(element)) continue;
      const value = walker.currentNode.textContent.trim();
      if (value) text.push({ text: value, ...context(element) });
    }
    for (const element of document.querySelectorAll('[aria-label],[placeholder],[alt],[title]')) {
      if (!visible(element)) continue;
      for (const attribute of ['aria-label','placeholder','alt','title']) if (element.hasAttribute(attribute)) text.push({ text: element.getAttribute(attribute), attribute, ...context(element) });
    }
    return {
      url: location.pathname, lang: document.documentElement.lang, dir: document.documentElement.dir, translate: document.documentElement.translate,
      title: document.title,
      description: document.querySelector('meta[name=description]')?.content,
      ogTitle: document.querySelector('meta[property="og:title"]')?.content,
      ogDescription: document.querySelector('meta[property="og:description"]')?.content,
      googleTranslate: document.querySelector('meta[name=google]')?.content,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      selectors: [...document.querySelectorAll('.language-selector')].map(element => ({options:[...element.querySelectorAll('.language-option')].map(option => ({lang:option.lang,dir:option.dir,href:option.getAttribute('href'),text:option.textContent.replace(/^\p{Regional_Indicator}{2}\s*/u,''),current:option.getAttribute('aria-current')}))})),
      text,
      bindings: rules.map(rule => {
        const element = document.querySelectorAll(rule.selector)[rule.index ?? 0];
        return { ...rule, actual: element ? rule.attribute ? element.getAttribute(rule.attribute) : element.textContent : null };
      }),
    };
  }, rules);
}
export function renderedFindings(locale, snapshot) {
  const findings = [];
  const t = dictionaries[locale];
  const values = [...dictionaryMaps[locale].values()].map(normalize);
  function record(cause, text, detail, key) { findings.push({ locale, cause, text, detail, key }); }
  if (snapshot.url !== `/${locale}` || snapshot.lang !== locale || snapshot.dir !== localeInfo[locale].direction) record('ROUTING_ERROR',snapshot.url,'route/lang/dir mismatch');
  if (snapshot.translate !== false || snapshot.googleTranslate !== 'notranslate') record('BROWSER_TRANSLATION_GUARD',`${snapshot.translate}/${snapshot.googleTranslate}`,'browser translation can mutate verified Core copy');
  if (snapshot.overflow) record('LAYOUT_OVERFLOW','','horizontal overflow');
  for (const selector of snapshot.selectors) {
    const expected = Object.entries(localeInfo).map(([code,info])=>({lang:code,dir:info.direction,href:`/${code}`,text:info.name,current:code===locale?'page':null}));
    if (JSON.stringify(selector.options) !== JSON.stringify(expected)) record('ROUTING_ERROR','','language native name/code/active mapping');
  }
  for (const [field, expected] of Object.entries({title:`${t.question} | FIX WORLD™`,description:t.seoDescription,ogTitle:`${t.question} | FIX WORLD™`,ogDescription:t.seoDescription})) {
    if (normalize(snapshot[field] ?? '') !== normalize(expected)) record('METADATA_ERROR',snapshot[field],field);
  }
  for (const item of snapshot.bindings) if (normalize(item.actual ?? '') !== normalize(item.expected)) {
    record(scriptIssue(locale,item.actual ?? '') ?? (locale !== 'en' && normalize(item.actual ?? '') === normalize(dictionaryMaps.en.get(item.key) ?? '') ? 'FALLBACK_LEAK' : 'WRONG_TRANSLATION_VALUE'),item.actual,item.selector,item.key);
  }
  for (const item of snapshot.text) {
    // Operator identity (lib/operator.json) is legal disclosure, not translatable UI copy:
    // the Korean form on /ko and the English form elsewhere are both fixed by the representative.
    if (item.locator === 'p.footer__operator-line') continue;
    // 상단 공지 배너(components/top-banner.tsx + lib/top-banner-locale.ts)는 운영 공지 문장이라
    // 번역 사전의 UI 문구가 아니다. 로케일마다 검토된 한 문장을 그대로 쓰므로 배너 안쪽은 건너뛴다.
    if (item.locator.includes('bzt-banner')) continue;
    // 2026-12-20: 운영사 안내 포스터(b2b-promo)는 한국어(/ko·한국어 블로그) 전용 고정 박스라 렌더 게이트에서 건너뛴다.
    if (item.locator.includes('b2b-')) continue;
    let text = normalize(item.text);
    if (item.code && catalogue.some(language => language.code === text)) continue;
    const native = catalogue.find(language => language.code === item.lang && language.nativeName === text);
    if (native && (item.option || item.requested || (item.summary && item.lang === locale))) continue;
    // 70개 언어 선택기의 나라 이름·국기는 레지스트리의 참조 데이터다(번역할 UI 문구가 아니다).
    // 같은 표에서 오므로 로케일이 달라도 값이 같고, 여기서 허용하지 않으면 모든 로케일이 실패한다.
    if (catalogue.some(language => normalize(language.countryName ?? '') === text)) continue;
    if (catalogue.some(language => normalize(language.flag ?? '') === text)) continue;
    if (item.selectorAria && item.attribute === 'aria-label' && text === `${t.language}: ${localeInfo[locale].name}`) text = t.language;
    if (item.requested && item.lang && text === item.lang && /^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$/.test(text)) continue;
    if (isIdentifier(text)) continue;
    if (item.attribute === 'aria-label' && item.locator === 'a.footer__contact-link' && text === `${t.contactLabel}: ${contactEmail}`) continue;
    text = text.replace(/^[\s©\d:·—.,]+|[\s:·—.,]+$/gu, '');
    if (!/\p{L}/u.test(text) || isIdentifier(text)) continue;
    const script = scriptIssue(locale, text);
    if (script) { record(script,text,item.locator); continue; }
    // A fixed English subtitle is not a native-name exemption.
    if (item.option && !item.lang && catalogue.some(language => language.englishName === text && language.nativeName !== text)) {
      record('FALLBACK_LEAK',text,'English-only catalog display'); continue;
    }
    const english = [...dictionaryMaps.en.entries()].find(([, value]) => normalize(value) === text);
    if (locale !== 'en' && english && !values.includes(text)) { record('FALLBACK_LEAK',text,item.locator,english[0]); continue; }
    if (!values.some(value => value.includes(text))) record('HARD_CODED_STRING',text,item.locator);
  }
  return findings;
}

export async function waitForLocaleRender(page, locale) {
  const t = dictionaries[locale];
  // App Router may commit the new body before its streamed metadata reaches head.
  // Require real expected metadata; a wrong/stale value still times out and fails.
  await page.waitForFunction(expected => document.documentElement.lang === expected.locale
    && document.title === expected.title
    && document.querySelector('meta[name=description]')?.content === expected.description
    && document.querySelector('meta[property="og:title"]')?.content === expected.title
    && document.querySelector('meta[property="og:description"]')?.content === expected.description,
  {locale,title:`${t.question} | FIX WORLD™`,description:t.seoDescription}, {timeout:5000});
}

// Content routes carry approved knowledge text that is not UI copy. The checks
// below still demand the locale chrome, metadata-free structure and language
// attributes; article text is allowed only from the reviewed JSON records.
export function contentIndexRules(locale) {
  const t = dictionaries[locale];
  const readable = ['en', 'ko'].includes(locale);
  const rules = [
    { selector: '.fixes-hero .section-kicker', key: 'content.eyebrow', expected: t.content.eyebrow },
    { selector: '.fixes-hero h1', key: 'content.indexTitle', expected: t.content.indexTitle },
    { selector: '.fixes-hero__intro', key: 'content.indexIntro', expected: t.content.indexIntro },
    { selector: '.fixes-hero__notice', key: 'content.languageNotice', expected: readable ? t.content.availableNotice : t.content.languageNotice },
    { selector: '.topic-filter .topic-chip', index: 0, key: 'content.allTopics', expected: t.content.allTopics },
  ];
  for (const [index, text] of Object.values(t.content.topics).entries()) rules.push({ selector: '.topic-filter .topic-chip', index: index + 1, key: `content.topics.${index}`, expected: text });
  return rules;
}

export function contentArticleRules(locale, fix) {
  const t = dictionaries[locale];
  const text = fix[locale] ?? fix.en;
  return [
    { selector: '.back-link', key: 'content.backToIndex', expected: t.content.backToIndex },
    { selector: '.fix-article__title', key: 'content.articleTitle', expected: text.title },
    { selector: '.fix-article__symptom', key: 'content.articleSymptom', expected: text.symptom },
    { selector: '.fix-section h2', index: 0, key: 'safetyEyebrow', expected: t.safetyEyebrow },
    { selector: '#scope-heading', key: 'content.appliesTo', expected: t.content.appliesTo },
    { selector: '#causes-heading', key: 'content.causes', expected: t.content.causes },
    { selector: '#checks-heading', key: 'content.checks', expected: t.content.checks },
    { selector: '#steps-heading', key: 'content.steps', expected: t.content.steps },
    { selector: '#rollback-heading', key: 'content.rollback', expected: t.content.rollback },
    { selector: '#escalate-heading', key: 'content.escalate', expected: t.content.escalate },
    { selector: '#sources-heading', key: 'content.sources', expected: t.content.sources },
  ];
}

// The radar page repeats the locale chrome around feed data. Bindings cover the
// fixed UI copy; each entry's headline, publisher, region and identifier are
// approved by the committed feed JSON, which the caller passes as `allowed`.
export function radarPageRules(locale, categories = []) {
  const t = dictionaries[locale];
  const rules = [
    { selector: '.fixes-hero h1', key: 'radar.title', expected: t.radar.title },
    { selector: '.fixes-hero__intro', key: 'radar.intro', expected: t.radar.intro },
    { selector: '.fixes-hero__notice', key: 'radar.notice', expected: t.radar.notice },
    { selector: '.radar-guides a', key: 'radar.guide', expected: t.radar.guide },
  ];
  for (const [index, category] of categories.entries()) {
    rules.push({ selector: '.radar-group__title', index, key: `radar.categories.${category}`, expected: t.radar.categories[category] });
  }
  return rules;
}

export function contentPageFindings(locale, snapshot, { url, allowed = [] }) {
  const findings = [];
  const permitted = allowed.map(normalize);
  function record(cause, text, detail, key) { findings.push({ locale, cause, text, detail, key }); }
  if (snapshot.url !== url || snapshot.lang !== locale || snapshot.dir !== localeInfo[locale].direction) record('ROUTING_ERROR', snapshot.url, 'route/lang/dir mismatch');
  if (snapshot.translate !== false || snapshot.googleTranslate !== 'notranslate') record('BROWSER_TRANSLATION_GUARD', `${snapshot.translate}/${snapshot.googleTranslate}`, 'browser translation can mutate verified copy');
  if (snapshot.overflow) record('LAYOUT_OVERFLOW', '', 'horizontal overflow');
  for (const selector of snapshot.selectors) {
    const expected = Object.entries(localeInfo).map(([code, info]) => ({ lang: code, dir: info.direction, href: `/${code}`, text: info.name, current: code === locale ? 'page' : null }));
    if (JSON.stringify(selector.options) !== JSON.stringify(expected)) record('ROUTING_ERROR', '', 'language native name/code/active mapping');
  }
  for (const item of snapshot.bindings) {
    if (normalize(item.actual ?? '') !== normalize(item.expected ?? '')) record(scriptIssue(locale, item.actual ?? '') ?? 'WRONG_TRANSLATION_VALUE', item.actual, item.selector, item.key);
  }
  for (const item of snapshot.text) {
    // Operator identity (lib/operator.json) is legal disclosure, not translatable UI copy:
    // the Korean form on /ko and the English form elsewhere are both fixed by the representative.
    if (item.locator === 'p.footer__operator-line') continue;
    if (item.locator.includes('bzt-banner')) continue;
    // 2026-12-20: 운영사 안내 포스터(b2b-promo)는 한국어(/ko·한국어 블로그) 전용 고정 박스라 렌더 게이트에서 건너뛴다.
    if (item.locator.includes('b2b-')) continue;
    let text = normalize(item.text);
    const native = catalogue.find((language) => language.code === item.lang && language.nativeName === text);
    if (native && (item.option || item.summary && item.lang === locale)) continue;
    if (item.selectorAria && item.attribute === 'aria-label' && text === `${dictionaries[locale].language}: ${localeInfo[locale].name}`) text = dictionaries[locale].language;
    if (isIdentifier(text)) continue;
    if (item.attribute === 'aria-label' && item.locator === 'a.footer__contact-link' && text === `${dictionaries[locale].contactLabel}: ${contactEmail}`) continue;
    text = text.replace(/^[\s©\d:·—.,]+|[\s:·—.,]+$/gu, '');
    if (!/\p{L}/u.test(text) || isIdentifier(text)) continue;
    const script = scriptIssue(locale, text);
    if (script) { record(script, text, item.locator); continue; }
    if (!permitted.some((value) => value.includes(text))) record('HARD_CODED_STRING', text, item.locator);
  }
  return findings;
}
