"use client";

import { useEffect } from "react";

/**
 * Route-level error boundary.
 *
 * Deliberately NOT named `Error`: that would shadow the global `Error`
 * constructor inside this module and break `error instanceof Error`.
 */
export default function ErrorBoundary({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Replace with your error reporter (Sentry, Axiom, etc.).
    console.error(error);
  }, [error]);

  const detail =
    process.env.NODE_ENV === "development" && error instanceof Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">{detail}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
      >
        Try again
      </button>
    </main>
  );
}
