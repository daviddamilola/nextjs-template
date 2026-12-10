import { z } from "zod";

// A server secret reaching the browser bundle is the failure this guards
// against. Importing this module from a Client Component trips it immediately.
if (typeof window !== "undefined") {
  throw new Error(
    "env.server.ts was imported in the browser. Read it from a Server Component, " +
      "Route Handler or Server Action instead.",
  );
}

/**
 * Server-only configuration. Add real variables here as the app grows; each one
 * becomes a startup requirement rather than a runtime surprise.
 */
const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  // Examples — uncomment and the app will refuse to start without them:
  // DATABASE_URL: z.url(),
  // SESSION_SECRET: z.string().min(32),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid server environment variables:\n${z.prettifyError(parsed.error)}\n` +
      `Check your deployment's environment settings against .env.example.`,
  );
}

export const serverEnv = parsed.data;
