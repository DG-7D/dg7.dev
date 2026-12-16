import { defineConfig } from "cf/config";

/**
 * This migration needs manual work. Resolve every TODO in this file, then remove the error below.
 */
/**
 * TODO(@cloudflare): cf migrate: previews: Preview configuration was converted to `ctx.isPreview` handling. Review the generated Preview branch.
 * @see https://developers.cloudflare.com/workers/wrangler/configuration/#previews
 */
throw new Error("Migration incomplete. Resolve every cf migrate TODO in `cloudflare.config.ts`.");

export default defineConfig((ctx) => {
	if (ctx.isPreview) {
		return {
			worker: {
				name: "azumino",
				compatibilityDate: "2026-12-09",
				workersDev: false,
				previewUrls: true,
				assets: {
					notFoundHandling: "404-page",
				},
				domains: [
					"dg7.dev",
				],
			},
		};
	}
	return {
		worker: {
			name: "azumino",
			compatibilityDate: "2026-12-09",
			workersDev: false,
			previewUrls: true,
			assets: {
				notFoundHandling: "404-page",
			},
			domains: [
				"dg7.dev",
			],
			/**
			 * TODO(@cloudflare): cf migrate: Preview configuration was converted to `ctx.isPreview` handling. Review the generated Preview branch.
			 * @see https://developers.cloudflare.com/workers/wrangler/configuration/#previews
			 */
		},
	};
});
