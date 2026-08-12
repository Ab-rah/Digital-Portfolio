import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">
        That page doesn&rsquo;t exist.
      </h1>
      <p className="mt-4 text-ink-2">
        The link may be out of date, or the page may have moved. Everything on
        this site lives on the home page.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-sm border border-ink bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:border-signal hover:bg-signal"
      >
        Back to the portfolio
      </Link>
    </main>
  );
}
