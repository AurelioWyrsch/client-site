"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="m-0 flex list-none gap-x-6 overflow-x-auto p-0 min-[900px]:gap-x-7">
      {LINKS.map((link) => {
        const current = pathname === link.href;
        return (
          <li key={link.href} className="shrink-0">
            <Link
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={`eyebrow inline-block py-2.5 no-underline decoration-copper decoration-2 underline-offset-[6px] hover:underline ${current ? "underline" : ""}`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
