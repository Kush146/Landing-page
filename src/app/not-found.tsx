import Link from "next/link";

/**
 * Custom 404 – branded, link back home
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background-light px-4 dark:bg-background-dark">
      <h1 className="font-display text-6xl font-black text-primary md:text-8xl">
        404
      </h1>
      <p className="mt-4 text-center text-lg text-slate-600 dark:text-slate-400">
        Page not found. The link may be broken or the page has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-bold text-white transition-all duration-200 hover:bg-primary/90 hover:scale-[1.02]"
      >
        Back to home
        <span className="material-icons-outlined">arrow_forward</span>
      </Link>
    </div>
  );
}
