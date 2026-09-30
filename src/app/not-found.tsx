import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-creator-dark text-white flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-6xl font-black text-creator-lime mb-2">404</h1>
      <h2 className="text-xl font-bold text-white mb-4">Page Not Found</h2>
      <p className="text-xs text-zinc-400 max-w-sm mb-6">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="rounded-full bg-creator-lime px-6 py-2.5 text-xs font-black text-black hover:bg-creator-limeHover transition"
      >
        Return to Home →
      </Link>
    </div>
  );
}
