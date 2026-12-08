import Link from "next/link";
import { PHONE, PHONE_HREF } from "@/lib/contact";
import type { OpeningRow } from "@/lib/opening";

export const OPENING_HOURS: OpeningRow[] = [
  { days: "Mon–Fri", weekdays: [1, 2, 3, 4, 5], hours: "06:00–18:30" },
  { days: "Saturday", weekdays: [6], hours: "07:00–16:00" },
  { days: "Sunday", weekdays: [0], hours: "07:30–12:00" },
];

export function Footer() {
  return (
    <footer className="bg-sorrell text-karaka">
      <div className="shell grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-x-12 gap-y-8 pt-[clamp(40px,6vw,64px)] pb-8">
        <p className="m-0 font-heading text-[28px] leading-tight font-semibold">Bäckerei Sonnenberg</p>
        <div className="tabular-nums">
          <p className="eyebrow m-0 mb-2">Opening hours</p>
          <ul className="m-0 list-none p-0">
            {OPENING_HOURS.map((row) => (
              <li key={row.days}>
                {row.days} {row.hours}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow m-0 mb-2">Contact</p>
          <p className="m-0">
            Dorfplatz 3, 6099 Sonnenberg LU
            <br />
            <a href={PHONE_HREF} className="tabular-nums">
              {PHONE}
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start">
          <Link href="/menu" className="py-1 no-underline hover:underline">Menu</Link>
          <Link href="/about" className="py-1 no-underline hover:underline">About us</Link>
          <Link href="/faq" className="py-1 no-underline hover:underline">FAQ</Link>
          <Link href="/contact" className="py-1 no-underline hover:underline">Contact</Link>
        </nav>
        <p className="col-span-full m-0 mt-2 border-t border-karaka/20 pt-5 text-sm">
          A fictional bakery: demo client site for the Change Agent school project. Names, address and phone number are
          invented.
        </p>
      </div>
    </footer>
  );
}
