import Link from "next/link";
import { PHONE, PHONE_HREF } from "@/lib/contact";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-karaka/10 bg-flour/95 backdrop-blur">
      <div className="shell grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 pt-3 min-[900px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] min-[900px]:py-3">
        <nav aria-label="Main" className="order-last col-span-full min-[900px]:order-none min-[900px]:col-span-1">
          <NavLinks />
        </nav>
        <Link
          href="/"
          className="font-heading text-[clamp(22px,5.6vw,32px)] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap no-underline min-[900px]:justify-self-center"
        >
          Bäckerei Sonnenberg
        </Link>
        <a href={PHONE_HREF} className="btn btn-copper justify-self-end px-4 text-[15px] tabular-nums min-[480px]:px-5">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          <span className="min-[480px]:hidden">Call</span>
          <span className="sr-only min-[480px]:not-sr-only">{PHONE}</span>
        </a>
      </div>
    </header>
  );
}
