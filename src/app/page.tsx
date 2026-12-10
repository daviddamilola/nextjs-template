import Link from "next/link";
import { clientEnv } from "@/lib/env.client";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Ready to build</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        {clientEnv.NEXT_PUBLIC_APP_NAME} — App Router, validated environment variables, security
        headers, a health endpoint and a test suite, already wired up.
      </p>

      <ul className="mt-6 list-inside list-disc space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
        <li>
          Server-only config goes in <code className="font-mono">src/lib/env.server.ts</code>;
          public config in <code className="font-mono">env.client.ts</code>.
        </li>
        <li>
          Error, loading and 404 boundaries live beside this page in{" "}
          <code className="font-mono">src/app</code>.
        </li>
        <li>
          <Link href="/api/health" className="text-blue-600 hover:underline dark:text-blue-400">
            /api/health
          </Link>{" "}
          is the readiness probe used by the Railway and Render configs.
        </li>
      </ul>
    </main>
  );
}
