import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
      <div className="text-6xl">🚧</div>
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Page Not Found</h1>
        <p className="text-text-secondary mt-2 text-sm">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-muted border border-accent/30 rounded-xl text-accent text-sm font-medium hover:bg-accent/20 transition-all duration-200"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}
