import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// El sitio es estático (sin revalidate ni "use cache"): las páginas prerenderizadas se sirven
// desde los assets del Worker, sin necesidad de un bucket R2.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
