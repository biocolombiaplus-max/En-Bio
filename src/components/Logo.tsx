import Link from "next/link";

function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="enbio-mark-grad" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#e766d4" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#enbio-mark-grad)" />
      <path
        d="M9.5 21.2 15 26.7 20.5 21.2"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.35"
      />
      <path
        d="M11.5 20 16 24.5 29 11.5"
        stroke="white"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
      <span className="transition-transform group-hover:scale-105">
        <Mark />
      </span>
      {!compact && (
        <span className="text-[1.35rem] font-extrabold tracking-tight leading-none">
          <span className="text-foreground">En-</span>
          <span className="brand-gradient-text">Bio</span>
        </span>
      )}
    </Link>
  );
}
