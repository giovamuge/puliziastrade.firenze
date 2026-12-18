import adapter from "@sveltejs/adapter-vercel";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig } from "vitest/config";

/** CSP hash of the inline preferences script in app.html, so it can run before first paint. */
const prefsScript =
	/<script id="prefs-init">([\s\S]*?)<\/script>/.exec(
		readFileSync("src/app.html", "utf8")
	)?.[1] ?? "";
const prefsHash =
	`sha256-${createHash("sha256").update(prefsScript).digest("base64")}` as const;

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			preprocess: vitePreprocess(),
			// SvelteKit 3 replaces $lib with #lib subpath imports (explicit extensions): keep $lib until that migration.
			alias: { $lib: "src/lib" },
			adapter: adapter({ runtime: "nodejs22.x", regions: ["fra1"] }),
			csp: {
				// Hashes, not nonces: SSR pages are cached on the CDN, where a nonce would be shared by every visitor.
				mode: "hash",
				directives: {
					"default-src": ["self"],
					"script-src": ["self", prefsHash],
					"style-src": ["self", "unsafe-inline"],
					"img-src": [
						"self",
						"data:",
						"blob:",
						"https://tiles.openfreemap.org",
					],
					"font-src": ["self", "https://tiles.openfreemap.org"],
					"connect-src": ["self", "https://tiles.openfreemap.org"],
					"worker-src": ["self", "blob:"],
					"child-src": ["blob:"],
					"frame-ancestors": ["none"],
					"base-uri": ["self"],
					"form-action": ["self"],
				},
			},
		}),
	],
	// MapLibre's worker is an ES module importing a shared chunk.
	worker: { format: "es" },
	// MapLibre GL (~1.05 MB minified, ~280 kB gzip) is one chunk, loaded lazily by the map only:
	// the limit sits just above it, so any other oversized chunk still warns.
	build: { chunkSizeWarningLimit: 1100 },
	test: {
		include: ["src/**/*.test.ts"],
		environment: "node",
	},
});
