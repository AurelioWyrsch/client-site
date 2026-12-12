import Link from "next/link";
import { connection } from "next/server";
import { OPENING_HOURS } from "@/components/Footer";
import { Photo } from "@/components/Photo";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/contact";
import { openingToday } from "@/lib/opening";

const FRESH_TODAY = [
  { name: "Butter Gipfeli", price: "1.80" },
  { name: "Butterzopf, 500 g", price: "6.40" },
  { name: "Engadiner Nusstorte, slice", price: "4.80" },
];

const REVIEWS = [
  { name: "Anna M.", rating: 5, quote: "The best Butterzopf in the village, still warm on Sunday mornings." },
  { name: "Marco R.", rating: 4, quote: "Great coffee and friendly service, only the Saturday queue is long." },
  { name: "Lea K.", rating: 5, quote: "The Nusstorte tastes exactly like my grandmother's." },
];

const FROM_THE_COUNTER = [
  {
    title: "Bread",
    photo: "A basket of fresh bread and rolls",
    src: "/images/bread-basket.jpg",
    items: [
      { name: "Butterzopf, 500 g", note: "Braided butter bread, grandfather Ernst's recipe", price: "6.40" },
      { name: "Ruchbrot", note: "Dark farmhouse loaf", price: "4.90" },
      { name: "Birnbrot", note: "Dried-pear loaf in a thin bread crust", price: "7.50" },
    ],
  },
  {
    title: "Pastries and cakes",
    photo: "Pastries and a nut cake on the counter",
    src: "/images/pastry-counter-cake.jpg",
    position: "50% 75%",
    items: [
      { name: "Butter Gipfeli", note: "The Swiss croissant", price: "1.80" },
      { name: "Nussgipfel", note: "Hazelnut-filled pastry crescent", price: "2.60" },
      { name: "Engadiner Nusstorte, slice", note: "Caramel and walnut tart", price: "4.80" },
    ],
  },
  {
    title: "Café",
    photo: "A cappuccino on a wooden café table",
    src: "/images/cappuccino-wooden-table.jpg",
    items: [
      { name: "Café crème", note: "", price: "4.20" },
      { name: "Cappuccino", note: "", price: "4.80" },
      { name: "Dorfplatz breakfast", note: "Zopf, butter, jam and a coffee", price: "12.50" },
    ],
  },
];

function PriceRow({ name, price, note }: { name: string; price: string; note?: string }) {
  return (
    <div className="border-t border-karaka/10 py-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-semibold">{name}</span>
        <span className="font-semibold tabular-nums">{price}</span>
      </div>
      {note && <p className="m-0 text-[15px] text-karaka-soft">{note}</p>}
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
      <section aria-labelledby="home-title" className="relative isolate">
        <div className="absolute inset-x-0 top-0 -z-10 h-[clamp(460px,78vh,720px)] min-[1000px]:h-full">
          <Photo alt="Butter Gipfeli on a baking tray, out of the oven at 5:30" src="/images/butter-gipfeli-tray.jpg" className="h-full" priority />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-karaka/90 via-karaka/40 to-karaka/0" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-karaka/45 to-karaka/0 to-60%" />
        </div>
        <div className="shell grid gap-8 pb-10 min-[1000px]:min-h-[clamp(600px,82vh,780px)] min-[1000px]:grid-cols-[minmax(0,1fr)_400px] min-[1000px]:items-end min-[1000px]:gap-12 min-[1000px]:pb-14">
          <div className="flex min-h-[clamp(460px,78vh,720px)] flex-col justify-end pb-8 text-flour min-[1000px]:min-h-0 min-[1000px]:pb-2">
            <p className="eyebrow m-0 text-sorrell-300">Bakery and café on the Dorfplatz</p>
            <h1
              id="home-title"
              className="m-0 mt-3 text-[clamp(46px,8.4vw,92px)] leading-none font-semibold tracking-[-0.02em]"
            >
              Bäckerei Sonnenberg
            </h1>
            <p className="m-0 mt-5 max-w-[36ch] text-[clamp(17px,2.2vw,21px)] leading-normal text-sorrell-100">
              Family bakery and café on the Dorfplatz since 1961. Everything on the counter is baked here, starting at
              four every mornig.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/menu" className="btn btn-copper">
                See the whole menu
              </Link>
              <a href={PHONE_HREF} className="btn btn-outline text-flour">
                Call to order
              </a>
            </div>
          </div>

          <aside
            aria-label="Today"
            className="flex flex-col gap-5 rounded-[24px] bg-flour p-[clamp(22px,4vw,30px)] shadow-[0_24px_60px_-24px_rgb(31_22_11/0.55)]"
          >
            <div className="flex items-center justify-between gap-3">
              {isOpen ? (
                <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-copper px-3 py-1.5 text-sorrell-100">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sorrell-300 motion-safe:animate-pulse" />
                  Open now
                </span>
              ) : (
                <span className="eyebrow inline-flex rounded-full border border-karaka/30 px-3 py-1.5">Closed</span>
              )}
              <span className="font-medium text-karaka-soft">{dayName}</span>
            </div>
            <div>
              <p className="m-0 font-heading text-[clamp(38px,10vw,46px)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap">
                {today ? today.hours : "Closed today"}
              </p>
              <p className="m-0 mt-2 flex flex-wrap gap-x-4 text-[15px] text-karaka-soft tabular-nums">
                {otherDays.map((row) => (
                  <span key={row.days} className="whitespace-nowrap">
                    {row.days} {row.hours}
                  </span>
                ))}
              </p>
            </div>
            <div>
              <div className="mb-1 flex items-baseline justify-between gap-3">
                <h2 className="m-0 text-xl font-semibold">Fresh today</h2>
                <p className="m-0 text-sm text-karaka-soft">Prices in CHF</p>
              </div>
              <ul className="m-0 list-none p-0">
                {FRESH_TODAY.map((item) => (
                  <li key={item.name}>
                    <PriceRow name={item.name} price={item.price} />
                  </li>
                ))}
              </ul>
            </div>
            <p className="m-0 border-t border-karaka/10 pt-4 text-[15px] text-karaka-soft">
              Dorfplatz 3, 6099 Sonnenberg · <Link href="/contact" className="font-semibold text-copper">Directions</Link>
            </p>
          </aside>
        </div>
      </section>

      <section aria-labelledby="reviews-title" className="bg-sorrell">
        <div className="shell py-[clamp(56px,8vw,96px)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="reviews-title" className="m-0 text-[clamp(36px,4.6vw,56px)] leading-[1.05] font-semibold tracking-[-0.02em]">
              What our guests say
            </h2>
            <p className="eyebrow m-0">Google reviews</p>
          </div>
          <ul className="m-0 mt-[clamp(28px,4vw,44px)] grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6 p-0">
            {REVIEWS.map((review) => (
              <li key={review.name} className="flex flex-col gap-4 rounded-[24px] bg-flour p-6">
                <blockquote className="m-0 text-lg">{review.quote}</blockquote>
                <p className="m-0 mt-auto flex items-baseline justify-between gap-4">
                  <span className="font-semibold">{review.name}</span>
                  <span className="font-semibold tabular-nums">{review.rating}/5</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="counter-title" className="shell py-[clamp(56px,8vw,96px)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="counter-title" className="m-0 text-[clamp(36px,4.6vw,56px)] leading-[1.05] font-semibold tracking-[-0.02em]">
            From the counter
          </h2>
          <Link href="/menu" className="arrow-link text-copper">
            Full menu and allergens
          </Link>
        </div>
        <div className="mt-[clamp(28px,4vw,44px)] grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-8 gap-y-12">
          {FROM_THE_COUNTER.map((group) => (
            <div key={group.title}>
              <Photo alt={group.photo} src={group.src} position={group.position} className="aspect-[4/3] rounded-[24px]" sizes="(min-width: 1000px) 33vw, 100vw" />
              <h3 className="m-0 mt-6 mb-3 text-[26px] leading-tight font-semibold">{group.title}</h3>
              <ul className="m-0 list-none p-0">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <PriceRow name={item.name} price={item.price} note={item.note} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="family-title" className="bg-sorrell">
        <div className="shell grid items-center gap-x-16 gap-y-10 py-[clamp(56px,8vw,96px)] min-[860px]:grid-cols-2">
          <div className="flex max-w-[56ch] flex-col gap-5">
            <p className="eyebrow m-0">Since 1961</p>
            <h2 id="family-title" className="m-0 text-[clamp(36px,4.6vw,56px)] leading-[1.05] font-semibold tracking-[-0.02em]">
              Three generations at the same oven
            </h2>
            <p className="m-0 text-lg">
              Ernst Amrein opened the bakery on the Dorfplatz in 1961, with one oven and a recipe for Zopf he never
              wrote down. His daughter Margrit added the café. Today his granddaughter Lea bakes the same Zopf every
              Saturday night, and the Nusstorte still follows his handwritten card.
            </p>
            <Link href="/about" className="arrow-link self-start">
              More about the family
            </Link>
          </div>
          <Photo
            alt="Fresh loaves in a paper bag"
            src="/images/loaves-paper-bag.jpg"
            className="aspect-[4/3] rounded-[24px]"
            sizes="(min-width: 860px) 50vw, 100vw"
          />
        </div>
      </section>

      <section aria-labelledby="visit-title" className="shell py-[clamp(56px,8vw,96px)]">
        <div className="grid grid-cols-1 gap-10 rounded-[28px] bg-karaka p-[clamp(24px,5vw,48px)] text-sorrell-100 min-[860px]:grid-cols-3">
          <h2 id="visit-title" className="col-span-full m-0 text-[clamp(32px,4vw,44px)] leading-none font-semibold text-sorrell">
            Visit us
          </h2>
          <div>
            <h3 className="eyebrow m-0 mb-3 text-sorrell">Find us</h3>
            <p className="m-0">
              Dorfplatz 3
              <br />
              6099 Sonnenberg LU
            </p>
            <p className="m-0 mt-2">Bus 47 to Sonnenberg Dorf. Parking behind the church.</p>
          </div>
          <div>
            <h3 className="eyebrow m-0 mb-3 text-sorrell">Opening hours</h3>
            <table className="w-full border-collapse tabular-nums">
              <tbody>
                {OPENING_HOURS.map((row) => (
                  <tr key={row.days} className={row === today ? "font-bold text-flour" : undefined}>
                    <td className="py-0.5 pr-4">{row.days}</td>
                    <td className="py-0.5">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="eyebrow m-0 mb-3 text-sorrell">Order ahead</h3>
            <p className="m-0">Zopf and cakes for Sunday: call by Friday noon.</p>
            <p className="m-0 mt-3 font-heading text-2xl font-semibold whitespace-nowrap">
              <a href={PHONE_HREF} className="text-sorrell no-underline hover:underline">
                {PHONE}
              </a>
            </p>
            <p className="m-0 mt-1 text-[15px] [overflow-wrap:anywhere]">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
