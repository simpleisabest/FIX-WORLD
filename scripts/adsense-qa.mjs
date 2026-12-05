// Third-party traffic produced by the always-on AdSense loader (DECISIONS.md D-015).
//
// The publisher tag and `adsbygoogle.js` are served on every page, so Google's ad stack
// opens its own requests (and a report-only CSP notice) during page QA. None of it is a
// page runtime error, and none of it carries user input. The QA gates exclude exactly
// these origins; every other third-party request, and any request carrying the typed
// probe, still fails.
const AD_HOSTS =
  /^https?:\/\/([a-z0-9-]+\.)*(googlesyndication\.com|doubleclick\.net|adtrafficquality\.google|csp\.withgoogle\.com|googletagservices\.com|googleadservices\.com|gstatic\.com)\//i;
const AD_RECAPTCHA = /^https?:\/\/www\.google\.com\/recaptcha\//i;
const AD_CONSOLE_NOISE = /report-only Content Security Policy|Framing 'https?:\/\/www\.google\.com\/'/;

export const isAdsenseUrl = (url) => AD_HOSTS.test(url) || AD_RECAPTCHA.test(url);

export const isAdsenseConsoleNoise = (text) => AD_CONSOLE_NOISE.test(text);
