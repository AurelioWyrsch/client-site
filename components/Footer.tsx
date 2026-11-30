import Link from "next/link";
import { PHONE, PHONE_HREF } from "@/lib/contact";
import type { OpeningRow } from "@/lib/opening";
import { Seal } from "./Seal";

export const OPENING_HOURS: OpeningRow[] = [
  { days: "Mon–Fri", weekdays: [1, 2, 3, 4, 5], hours: "06:30–18:30" },
  { days: "Saturday", weekdays: [6], hours: "07:15–16:00" },
  { days: "Sunday", weekdays: [0], hours: "07:30–12:00" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-start gap-x-16 gap-y-8 px-[clamp(16px,4vw,32px)] pt-[clamp(36px,6vw,48px)] pb-8">
        <div className="flex flex-[1_1_260px] items-center gap-4">
          <Seal className="h-16 w-16" />
          <p className="m-0 font-display text-xl font-bold uppercase">Bäckerei Sonnenberg</p>
        </div>
        <div className="flex-[1_1_200px] tabular-nums">
          <p className="m-0 mb-1.5 font-bold">Opening hours</p>
          <ul className="m-0 list-none p-0">
            {OPENING_HOURS.map((row) => (
              <li key={row.days}>
                {row.days} {row.hours}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-[1_1_250px]">
          <p className="m-0 mb-1.5 font-bold">Contact</p>
          <p className="m-0">
            Dorfplatz 3, 6099 Sonnenberg LU
            <br />
            <a href={PHONE_HREF} className="hover:text-cream">
              {PHONE}
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-[1_1_140px] flex-col">
          <Link href="/menu" className="py-1.5 hover:text-cream">Menu</Link>
          <Link href="/about" className="py-1.5 hover:text-cream">About us</Link>
          <Link href="/faq" className="py-1.5 hover:text-cream">FAQ</Link>
          <Link href="/contact" className="py-1.5 hover:text-cream">Contact</Link>
        </nav>
        <p className="m-0 mt-4 flex-[1_1_100%] border-t border-ink-soft pt-5 text-sm text-cream-soft">
          A fictional bakery: demo client site for the Change Agent school project. Names, address and phone number are
          invented.
        </p>
      </div>
    </footer>
  );
}
