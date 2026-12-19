import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "gthousing",
		compatibilityDate: "2026-12-16",
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
