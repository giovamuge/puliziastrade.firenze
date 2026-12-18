import { browser, dev } from "$app/env";
import { inject } from "@vercel/analytics";

/**
 * Vercel Web Analytics: cookieless page views, including client-side navigations
 * (sent per route by +layout.svelte; @vercel/analytics/sveltekit still uses $app/stores, removed in Kit 3).
 * Production only: in development the debug script comes from va.vercel-scripts.com,
 * which the CSP blocks (and there is nothing to measure locally).
 */
if (browser && !dev)
	inject({
		mode: "production",
		framework: "sveltekit",
		disableAutoTrack: true,
	});
