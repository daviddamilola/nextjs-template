import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
      <p className="text-sm font-medium text-neutral-500">404</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">Page not found</h1>
      <Link href="/" className="mt-6 inline-block text-blue-600 hover:underline dark:text-blue-400">
        Back home
      </Link>
    </main>
  );
}
