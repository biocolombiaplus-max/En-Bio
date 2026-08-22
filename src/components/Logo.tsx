import Link from "next/link";
import Image from "next/image";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
      <span className="transition-transform group-hover:scale-105">
        <Image src="/brand/mark.png" alt="En-Bio" width={49} height={36} className="object-contain" priority />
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
