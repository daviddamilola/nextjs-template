import { z } from "zod";

/**
 * Public, browser-visible configuration.
 *
 * Next.js inlines `process.env.NEXT_PUBLIC_*` at build time by textual
 * substitution, so each variable must be referenced explicitly below. Spreading
 * `process.env` would hand Zod an empty object in the browser.
 */
const schema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("Next.js Template"),
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
});

const parsed = schema.safeParse({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

if (!parsed.success) {
  throw new Error(
    `Invalid public environment variables:\n${z.prettifyError(parsed.error)}\n` +
      `Check .env.local against .env.example.`,
  );
}

export const clientEnv = parsed.data;
