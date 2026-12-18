import { defineEnvVars } from "@sveltejs/kit/env";

/** Every variable is optional: unset or empty reads as undefined. */
const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	KV_REST_API_URL: { schema: optional },
	KV_REST_API_TOKEN: { schema: optional },
	UPSTASH_REDIS_REST_URL: { schema: optional },
	UPSTASH_REDIS_REST_TOKEN: { schema: optional },
	RATE_LIMIT_SALT: { schema: optional },
	CRON_SECRET: { schema: optional },
	GITHUB_ISSUES_REPO: { schema: optional },
	GITHUB_ISSUES_TOKEN: { schema: optional },
	GITHUB_ISSUES_LABEL: { schema: optional },
	VERCEL_PROJECT_PRODUCTION_URL: { schema: optional },
	VERCEL_ENV: { schema: optional },
	PUBLIC_SITE_URL: { public: true, schema: optional },
	PUBLIC_OWNER_NAME: { public: true, schema: optional },
	PUBLIC_OWNER_EMAIL: { public: true, schema: optional },
});
