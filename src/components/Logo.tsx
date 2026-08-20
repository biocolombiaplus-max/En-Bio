import Link from "next/link";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0 group">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-accent text-lg shadow-[0_6px_18px_-6px_rgba(147,51,234,0.7)] group-hover:scale-105 transition-transform">
        🏍️
      </span>
      {!compact && (
        <span className="text-xl font-extrabold tracking-tight">
          <span className="text-foreground">En-</span>
          <span className="brand-gradient-text">Bio</span>
        </span>
      )}
    </Link>
  );
}
