import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory-100 px-6 text-center">
      <p className="eyebrow">Page Not Found</p>
      <h1 className="mt-4 font-display text-7xl font-light italic text-soft-black">404</h1>
      <p className="mt-4 max-w-md text-base font-light text-warm-gray">
        This corridor leads nowhere — but the ballroom is just down the hall.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-champagne-500 px-8 py-3.5 font-body text-sm font-medium uppercase tracking-caps text-ivory-50 shadow-gold transition-all hover:bg-champagne-600 hover:shadow-gold-lg"
      >
        Return to the Maison
      </Link>
    </div>
  );
}
