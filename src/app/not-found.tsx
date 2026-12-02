import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-24">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl text-terracotta sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-3xl text-ink sm:text-4xl">This page went on vacation</h1>
        <p className="mt-3 text-ink-soft">
          We couldn&apos;t find the page you were looking for. It may have moved, or the link might be mistyped.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-lagoon px-6 py-3 font-semibold text-shell transition hover:bg-lagoon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"
          >
            Back to home
          </Link>
          <Link
            href="/properties"
            className="rounded-full border border-line bg-shell px-6 py-3 font-semibold text-lagoon transition hover:bg-lagoon-tint"
          >
            Browse homes
          </Link>
        </div>
      </div>
    </main>
  );
}
