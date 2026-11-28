import Link from "next/link";
import { PHONE, PHONE_HREF } from "@/lib/contact";
import { NavLinks } from "./NavLinks";
import { Seal } from "./Seal";

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center gap-x-3 gap-y-1 border-b-2 min-[821px]:gap-x-8 border-dashed border-seam px-[clamp(16px,4vw,32px)] py-3">
      <Link href="/" className="mr-auto flex items-center gap-2.5 no-underline">
        <Seal className="h-10 w-10 min-[821px]:h-12 min-[821px]:w-12" />
        <span className="font-display text-[clamp(15px,4.2vw,22px)] font-bold uppercase tracking-[0.02em]">Bäckerei Sonnenberg</span>
      </Link>
      <nav aria-label="Main" className="order-last w-full min-[821px]:order-none min-[821px]:w-auto">
        <NavLinks />
      </nav>
      <a
        href={PHONE_HREF}
        className="inline-flex items-center gap-1.5 rounded-md border-2 border-ink px-2.5 py-1.5 font-display text-[15px] font-bold whitespace-nowrap tabular-nums no-underline hover:border-stamp min-[821px]:px-3.5 min-[821px]:py-2 min-[821px]:text-lg"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 min-[480px]:hidden" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
        <span className="min-[480px]:hidden">Call</span>
        <span className="sr-only min-[480px]:not-sr-only">{PHONE}</span>
      </a>
    </header>
  );
}
