<script lang="ts">
	import "../app.css";
	import { onMount } from "svelte";
	import { dev } from "$app/env";
	import { page } from "$app/state";
	import { pageview } from "@vercel/analytics";
	import { providePreferences } from "$lib/client/preferences.svelte";
	import { isLocale } from "$lib/i18n";

	let { children } = $props();

	// Server-rendered pages pass their locale; the prerendered home starts in the default one.
	const initial = page.data.locale;
	const prefs = providePreferences(isLocale(initial) ? initial : undefined);

	// One page view per navigation, grouped by route (see +layout.ts).
	$effect(() => {
		if (!dev && page.route.id)
			pageview({ route: page.route.id, path: page.url.pathname });
	});

	onMount(() => {
		prefs.init();
		// iOS Safari only applies :active (the pressed feedback in app.css) when a touchstart listener exists.
		const noop = () => {};
		document.addEventListener("touchstart", noop, { passive: true });
		return () => document.removeEventListener("touchstart", noop);
	});
	$effect(() => prefs.apply());
</script>

<a
	href="#main"
	class="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-on-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
>
	{prefs.m.common.skip}
</a>

{@render children()}
