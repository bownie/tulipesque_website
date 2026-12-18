import { defineConfig } from "astro/config";

const siteMode = process.env.SITE_MODE ?? "production";

if (siteMode !== "preview" && siteMode !== "production") {
  throw new Error('SITE_MODE must be either "preview" or "production".');
}

const isPreview = siteMode === "preview";

export default defineConfig({
  site: isPreview ? "https://bownie.github.io" : "https://tulipesque.com",
  base: isPreview ? "/tulipesque_website/" : "/",
  output: "static",
  trailingSlash: "always"
});
