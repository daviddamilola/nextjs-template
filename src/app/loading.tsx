export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-16" role="status" aria-busy="true">
      <div className="h-8 w-1/2 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      <div className="mt-4 h-4 w-full animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
