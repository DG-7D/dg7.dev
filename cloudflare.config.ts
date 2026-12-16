import { defineConfig } from "cf/config";

export default defineConfig({
    worker: {
        name: "azumino",
        compatibilityDate: "2026-12-16",
        workersDev: false,
        previewUrls: true,
        assets: {
            notFoundHandling: "404-page",
        },
        domains: ["dg7.dev"],
    },
});
