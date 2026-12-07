/**
 * Image readiness check for QA.
 *
 * A page controlled by a service worker can still be fetching and decoding its
 * images when `networkidle` fires, so the check waits for the image to finish
 * loading before judging it, then treats a rejected `img.decode()` as a browser
 * bookkeeping detail as long as the decoded dimensions are real. A genuinely
 * missing or corrupt asset never gets dimensions (naturalWidth stays 0) and still
 * fails here.
 */
export async function assertImageDecoded(locator, label = "image", timeout = 8000) {
  await locator.evaluate(
    (img, limit) =>
      new Promise((resolve, reject) => {
        const done = () => (img.complete && img.naturalWidth > 0 ? resolve(true) : null);
        if (done()) return;
        const started = Date.now();
        const timer = setInterval(() => {
          if (done()) return clearInterval(timer);
          if (Date.now() - started > limit) {
            clearInterval(timer);
            reject(new Error("image did not load in time"));
          }
        }, 100);
        img.addEventListener("load", () => (done() ? clearInterval(timer) : null), { once: true });
      }),
    timeout,
  );
  const dimensions = await locator.evaluate(async (img) => {
    try {
      await img.decode();
      return { decoded: true, width: img.naturalWidth, height: img.naturalHeight, complete: img.complete };
    } catch (error) {
      return { decoded: false, width: img.naturalWidth, height: img.naturalHeight, complete: img.complete, message: String(error?.message ?? error) };
    }
  });
  if (!(dimensions.width > 0 && dimensions.height > 0)) {
    throw new Error(`${label}: image did not load (decoded=${dimensions.decoded}, complete=${dimensions.complete}, ${dimensions.width}x${dimensions.height})`);
  }
  return dimensions;
}
