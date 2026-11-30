import Link from "next/link";
import { connection } from "next/server";
import { OPENING_HOURS } from "@/components/Footer";
import { CounterScene } from "@/components/illustrations/CounterScene";
import { NusstorteIllustration } from "@/components/illustrations/NusstorteIllustration";
import { ZopfIllustration } from "@/components/illustrations/ZopfIllustration";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/contact";
import { openingToday } from "@/lib/opening";

const FRESH_TODAY = [
  { name: "Butter Gipfeli", price: "1.80" },
  { name: "Butterzopf, 500 g", price: "6.40" },
  { name: "Engadiner Nusstorte, slice", price: "4.80" },
];

const FROM_THE_COUNTER = [
  {
    title: "Bread",
    items: [
      { name: "Butterzopf, 500 g", note: "Braided butter bread, grandfather Ernst's recipe", price: "6.40" },
      { name: "Ruchbrot", note: "Dark farmhouse loaf", price: "4.90" },
      { name: "Birnbrot", note: "Dried-pear loaf in a thin bread crust", price: "7.50" },
    ],
  },
  {
    title: "Pastries and cakes",
    items: [
      { name: "Butter Gipfeli", note: "The Swiss croissant", price: "1.80" },
      { name: "Nussgipfel", note: "Hazelnut-filled pastry crescent", price: "2.60" },
      { name: "Engadiner Nusstorte, slice", note: "Caramel and walnut tart", price: "4.80" },
    ],
  },
  {
    title: "Café",
    items: [
      { name: "Café crème", note: "", price: "4.20" },
      { name: "Cappuccino", note: "", price: "4.80" },
      { name: "Dorfplatz breakfast", note: "Zopf, butter, jam and a coffee", price: "12.50" },
    ],
  },
];

function PriceRow({ name, price, bold = false }: { name: string; price: string; bold?: boolean }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className={bold ? "font-bold" : undefined}>{name}</span>
      <span aria-hidden="true" className="flex-1 border-b-2 border-dotted border-leader" />
      <span className="font-bold tabular-nums">{price}</span>
    </div>
  );
}

export default async function Home() {
  // "Open now" depends on the current time, so this page renders per request.
  await connection();
  const { today, dayName, isOpen } = openingToday(OPENING_HOURS);
  const otherDays = OPENING_HOURS.filter((row) => row !== today);

  return (
    <>
      <div className="bg-[#843713] text-[#FAB23C]">
      <section className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-x-12 gap-y-6 px-[clamp(16px,4vw,32px)] pt-[clamp(24px,6vw,56px)] pb-[clamp(48px,7vw,72px)] [grid-template-areas:'title'_'receipt'_'window'] min-[821px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[821px]:gap-y-8 min-[821px]:[grid-template-areas:'title_receipt'_'window_receipt']">
        <div className="flex min-w-0 flex-col gap-4 min-[821px]:gap-5 [grid-area:title]">
          <h1 className="m-0 font-display text-[clamp(40px,10.5vw,96px)] text-[#FAAE34] leading-[0.92] font-bold tracking-[-0.02em] uppercase">
            Bäckerei
            <br />
            Sonnenberg
          </h1>
          <p className="m-0 max-w-[34ch] text-[clamp(18px,2.4vw,21px)] leading-[1.45]">
            Family bakery and café on the Dorfplatz since 1961. Everything on the counter is baked here, starting at
            four every mornig.
          </p>
        </div>

        <figure className="relative m-0 mb-[18px] min-w-0 [grid-area:window]">
          <div className="rounded-[22px] border-[3px] border-ink bg-kraft-deep p-2.5">
            <div className="aspect-[16/10] overflow-hidden rounded-[14px] bg-[#bfe2f2]">
              <CounterScene className="block h-full w-full" />
            </div>
          </div>
          <figcaption className="absolute bottom-[-18px] left-7 -rotate-2 rounded-md border-2 border-ink bg-paper px-3 py-1.5 font-display text-base font-semibold">
            Butter Gipfeli, out of the oven at 5:30
          </figcaption>
        </figure>

        <aside
          aria-label="Today"
          className="flex min-w-0 flex-col gap-4 rounded bg-[#6B2215] text-[#FAB23C] min-[821px]:gap-5 p-[clamp(20px,5vw,32px)] shadow-[0_18px_40px_-18px_rgba(43,29,20,0.55)] [grid-area:receipt]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {isOpen ? (
              <span className="inline-block -rotate-[4deg] rounded-md border-[3px] border-[#FAAE34] px-3 py-1 font-display text-[26px] font-bold tracking-[0.06em] text-[#FAAE34] uppercase">
                Open now
              </span>
            ) : (
              <span className="inline-block -rotate-[4deg] rounded-md border-[3px] border-[#FAAE34] px-3 py-1 font-display text-[26px] font-bold tracking-[0.06em] text-[#FAAE34] uppercase">
                Closed
              </span>
            )}
            <span className="font-medium text-[#FAB23C]">{dayName}</span>
          </div>
          <div>
            <p className="m-0 font-display text-[clamp(40px,11vw,58px)] leading-none font-bold tracking-[-0.02em] tabular-nums">
              {today ? today.hours : "Closed today"}
            </p>
            <p className="m-0 mt-1.5 flex flex-wrap gap-x-3 text-[#FAB23C] tabular-nums">
              {otherDays.map((row) => (
                <span key={row.days} className="whitespace-nowrap">
                  {row.days} {row.hours}
                </span>
              ))}
            </p>
          </div>
          <div className="border-t-2 border-dashed border-[#FAAE34]/50 pt-[18px]">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="m-0 font-display text-xl font-bold tracking-[0.04em] text-[#FAAE34] uppercase">Fresh today</h2>
              <p className="m-0 text-sm text-[#FAB23C]">Prices in CHF</p>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {FRESH_TODAY.map((item) => (
                <li key={item.name}>
                  <PriceRow name={item.name} price={item.price} />
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="flex-[1_1_180px] rounded-md bg-[#FAAE34] px-[18px] py-3.5 text-center font-bold text-[#561C0F] no-underline hover:bg-[#FAB23C] hover:text-[#561C0F]"
            >
              See the whole menu
            </Link>
            <a
              href={PHONE_HREF}
              className="flex-[1_1_160px] rounded-md border-2 border-[#FAAE34] px-4 py-3 text-center font-bold text-[#FAAE34] no-underline hover:border-[#FAB23C]"
            >
              Call to order
            </a>
          </div>
          <p className="m-0 text-[15px] text-[#FAB23C]">
            Dorfplatz 3, 6099 Sonnenberg · <Link href="/contact" className="text-[#FAAE34]">Directions</Link>
          </p>
        </aside>
      </section>
      </div>

      <section aria-labelledby="counter-title" className="bg-paper">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-[clamp(28px,4vw,40px)] px-[clamp(16px,4vw,32px)] py-[clamp(48px,8vw,72px)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="counter-title"
              className="m-0 font-display text-[clamp(36px,4vw,56px)] leading-none font-bold tracking-[-0.02em] uppercase"
            >
              From the counter
            </h2>
            <Link href="/menu" className="font-bold">
              Full menu and allergens
            </Link>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="h-44 min-w-0 flex-[2_1_420px] overflow-hidden min-[700px]:h-60 rounded-[14px] border-[3px] border-ink bg-[#f4c95d]">
              <ZopfIllustration className="block h-full w-full" />
            </div>
            <div className="h-60 min-w-0 flex-[1_1_260px] overflow-hidden rounded-[14px] border-[3px] border-ink bg-[#2a3fc7]">
              <NusstorteIllustration className="block h-full w-full" />
            </div>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-10">
            {FROM_THE_COUNTER.map((group) => (
              <div key={group.title}>
                <h3 className="m-0 mb-3.5 border-b-[3px] border-ink pb-1.5 font-display text-2xl font-bold uppercase">
                  {group.title}
                </h3>
                <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <PriceRow name={item.name} price={item.price} bold />
                      {item.note && <span className="text-[15px] text-ink-soft">{item.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="family-title"
        className="mx-auto flex max-w-[1240px] flex-wrap items-start gap-x-16 gap-y-8 px-[clamp(16px,4vw,32px)] py-[clamp(56px,8vw,80px)]"
      >
        <h2
          id="family-title"
          className="m-0 flex-[1_1_360px] font-display text-[clamp(36px,4vw,56px)] leading-none font-bold tracking-[-0.02em] uppercase"
        >
          Three generations at the same oven
        </h2>
        <div className="flex max-w-[62ch] flex-[1_1_440px] flex-col gap-4">
          <p className="m-0">
            Ernst Amrein opened the bakery on the Dorfplatz in 1961, with one oven and a recipe for Zopf he never wrote
            down. His daughter Margrit added the café. Today his granddaughter Lea bakes the same Zopf every Saturday
            night, and the Nusstorte still follows his handwritten card.
          </p>
          <Link href="/about" className="font-bold">
            More about the family
          </Link>
        </div>
      </section>

      <section aria-labelledby="visit-title" className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,32px)] pb-[clamp(56px,8vw,80px)]">
        <div className="grid grid-cols-1 gap-10 rounded-[18px] min-[821px]:grid-cols-3 border-[3px] border-ink bg-paper p-[clamp(20px,5vw,40px)]">
          <h2 id="visit-title" className="col-span-full m-0 font-display text-[28px] font-bold uppercase">
            Visit us
          </h2>
          <div>
            <h3 className="m-0 mb-2 font-display text-xl font-bold uppercase">Find us</h3>
            <p className="m-0">
              Dorfplatz 3
              <br />
              6099 Sonnenberg LU
            </p>
            <p className="m-0 mt-2">Bus 47 to Sonnenberg Dorf. Parking behind the church.</p>
          </div>
          <div>
            <h3 className="m-0 mb-2 font-display text-xl font-bold uppercase">Opening hours</h3>
            <table className="w-full border-collapse tabular-nums">
              <tbody>
                {OPENING_HOURS.map((row) => (
                  <tr key={row.days} className={row === today ? "font-bold text-stamp" : undefined}>
                    <td className="py-0.5 pr-4">{row.days}</td>
                    <td className="py-0.5">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="m-0 mb-2 font-display text-xl font-bold uppercase">Order ahead</h3>
            <p className="m-0">Zopf and cakes for Sunday: call by Friday noon.</p>
            <p className="m-0 mt-2 font-bold tabular-nums">
              <a href={PHONE_HREF}>{PHONE}</a>
            </p>
            <p className="m-0 mt-1 text-[15px] whitespace-nowrap">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
