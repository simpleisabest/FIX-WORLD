// Third-party traffic produced by the always-on AdSense loader (DECISIONS.md D-015).
//
// The publisher tag and `adsbygoogle.js` are served on every page, so Google's ad stack
// opens its own requests (and a report-only CSP notice) during page QA. None of it is a
// page runtime error, and none of it carries user input. QA therefore answers those
// requests locally: the page keeps its script tag and meta tag, but no third-party SDK
// runs, so a run is deterministic and a blocked ad can never fail a page test.
const AD_HOSTS =
  /^https?:\/\/([a-z0-9-]+\.)*(googlesyndication\.com|doubleclick\.net|adtrafficquality\.google|csp\.withgoogle\.com|googletagservices\.com|googleadservices\.com|gstatic\.com)\//i;
const AD_RECAPTCHA = /^https?:\/\/www\.google\.com\/recaptcha\//i;
const AD_CONSOLE_NOISE = /report-only Content Security Policy|Framing 'https?:\/\/www\.google\.com\/'/;

export const isAdsenseUrl = (url) => AD_HOSTS.test(url) || AD_RECAPTCHA.test(url);

export const isAdsenseConsoleNoise = (text) => AD_CONSOLE_NOISE.test(text);

/**
 * Answer AdSense requests with an empty script so QA stays offline and fast.
 * The document still contains the real `<script src="…adsbygoogle.js?client=…">`
 * and `google-adsense-account` meta tag, which is what the page owns.
 */
export async function stubAdsense(page) {
  await page.route("**/*", (route) => {
    if (!isAdsenseUrl(route.request().url())) return route.continue();
    return route.fulfill({ status: 200, contentType: "text/javascript", body: "" });
  });
}
