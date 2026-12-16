import { defineConfig } from "cf/config";

export default defineConfig({
    worker: {
        name: "azumino",
        compatibilityDate: "2026-12-16",
        assets: {
            notFoundHandling: "404-page",
        },
        domains: [
            {
                hostname: "dg7.dev",
                production: true,
                previews: true,
            },
        ],
    },
});
