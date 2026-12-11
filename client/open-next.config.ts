import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// No ISR, revalidate or "use cache" in this app, so prerendered pages are served read-only from the
// Worker's static assets; no R2 bucket needed.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
