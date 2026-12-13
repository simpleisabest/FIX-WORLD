import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The guide section is statically generated, so prerendered pages have to be readable
// from Workers static assets (`cdn-cgi/_next_cache`). With the default no-op cache the
// worker answers 404 for every prerendered route whose params are not dynamic.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
