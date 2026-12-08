import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "Menu",
  description: "Bread, pastries, cakes and coffee at Bäckerei Sonnenberg, with prices and allergens.",
};

type MenuItem = { name: string; description: string; price: string; allergens: string };

const MENU: { category: string; intro: string; photo: string; src?: string; position?: string; items: MenuItem[] }[] = [
  {
    category: "Bread",
    intro: "Baked every morning from four. What is left at closing goes to the Sonnenberg food bank.",
    photo: "Fresh loaves and rolls in a paper bag",
    src: "/images/loaves-paper-bag.jpg",
    items: [
      { name: "Butterzopf, 500 g", description: "Braided butter bread, the Sunday classic", price: "6.40", allergens: "gluten, milk, egg" },
      { name: "Butterzopf, 1 kg", description: "For big Sunday breakfasts", price: "11.80", allergens: "gluten, milk, egg" },
      { name: "Ruchbrot", description: "Dark farmhouse loaf with a thick crust", price: "4.90", allergens: "gluten" },
      { name: "Sonnenberg sourdough", description: "Spelt and rye, fermented for 24 hours", price: "6.80", allergens: "gluten" },
      { name: "Birnbrot", description: "Dried pears, figs and nuts in a thin bread crust", price: "7.50", allergens: "gluten, nuts" },
      { name: "Bürli", description: "Crusty Swiss bread roll", price: "1.20", allergens: "gluten" },
    ],
  },
  {
    category: "Pastries",
    intro: "Gipfeli and Nussgipfel are out of the oven by 5:30.",
    photo: "A tray of Butter Gipfeli, fresh out of the oven",
    src: "/images/butter-gipfeli-tray.jpg",
    items: [
      { name: "Butter Gipfeli", description: "The Swiss croisant, made with butter", price: "1.80", allergens: "gluten, milk, egg" },
      { name: "Nussgipfel", description: "Pastry crescent filled with hazelnuts", price: "2.60", allergens: "gluten, milk, egg, nuts" },
      { name: "Schoggiweggli", description: "Soft milk roll with chocolate pieces", price: "2.20", allergens: "gluten, milk, egg, soy" },
      { name: "Apfeltasche", description: "Puff pastry turnover with apple", price: "3.20", allergens: "gluten, milk" },
    ],
  },
  {
    category: "Cakes",
    intro: "Whole cakes can be ordered two days ahead.",
    photo: "A nut cake and pastries on the counter",
    src: "/images/pastry-counter-cake.jpg",
    position: "60% 78%",
    items: [
      { name: "Engadiner Nusstorte, slice", description: "Shortcrust filled with caramel and walnuts", price: "4.80", allergens: "gluten, milk, egg, nuts" },
      { name: "Engadiner Nusstorte, whole", description: "Serves eight to ten", price: "32.00", allergens: "gluten, milk, egg, nuts" },
      { name: "Rüeblitorte, slice", description: "Swiss carrot cake with almonds", price: "4.50", allergens: "gluten, egg, nuts" },
      { name: "Linzertorte, slice", description: "Spiced almond tart with raspberry jam", price: "4.90", allergens: "gluten, egg, nuts" },
      { name: "Fruit tart of the season", description: "Ask at the counter what's in it today", price: "5.20", allergens: "gluten, milk, egg" },
    ],
  },
  {
    category: "Café",
    intro: "Served in the café until half an hour before closing.",
    photo: "Cappuccinos on a café table",
    src: "/images/cappuccinos-cafe-table.jpg",
    position: "50% 72%",
    items: [
      { name: "Café crème", description: "", price: "4.20", allergens: "milk" },
      { name: "Cappuccino", description: "", price: "4.80", allergens: "milk" },
      { name: "Ovomaltine", description: "Hot or cold", price: "4.50", allergens: "gluten, milk" },
      { name: "Dorfplatz breakfast", description: "Zopf, butter, jam, a Gipfeli and a coffee", price: "12.50", allergens: "gluten, milk, egg" },
    ],
  },
];

/** "Café" → "cafe", for the section's anchor. */
function anchor(category: string) {
  return category.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export default function MenuPage() {
  return (
    <div className="shell py-[clamp(40px,7vw,72px)]">
      <h1 className="m-0 text-[clamp(48px,8vw,88px)] leading-none font-semibold tracking-[-0.02em]">Menu</h1>
      <p className="m-0 mt-5 max-w-[60ch] text-lg">
        Everything is baked in our kitchen behind the shop. Prices in CHF. Allergens are listed under each item; ask us
        if you need more detail.
      </p>
      <nav aria-label="Menu sections" className="mt-8 border-b border-karaka/15 pb-3">
        <ul className="m-0 flex list-none flex-wrap gap-x-[clamp(20px,3vw,40px)] gap-y-1 p-0">
          {MENU.map((section) => (
            <li key={section.category}>
              <a
                href={`#${anchor(section.category)}`}
                className="font-heading text-[clamp(24px,3.2vw,36px)] text-karaka-soft no-underline hover:text-karaka"
              >
                {section.category}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {MENU.map((section) => (
        <section
          key={section.category}
          id={anchor(section.category)}
          aria-labelledby={`${anchor(section.category)}-title`}
          className="grid scroll-mt-32 gap-x-12 gap-y-8 border-b border-karaka/15 py-[clamp(36px,5vw,56px)] min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        >
          <div className="min-[900px]:sticky min-[900px]:top-28 min-[900px]:self-start">
            <h2 id={`${anchor(section.category)}-title`} className="m-0 text-[clamp(30px,3.4vw,40px)] leading-tight font-semibold">
              {section.category}
            </h2>
            <p className="m-0 mt-2 max-w-[44ch] text-karaka-soft">{section.intro}</p>
            <Photo alt={section.photo} src={section.src} position={section.position} className="mt-6 aspect-[3/2] rounded-[24px]" sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] content-start gap-x-8 p-0">
            {section.items.map((item) => (
              <li key={item.name} className="border-t border-karaka/10 py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-lg font-semibold">{item.name}</span>
                  <span className="font-semibold tabular-nums">{item.price}</span>
                </div>
                {item.description && <p className="m-0 mt-0.5 text-[15px]">{item.description}</p>}
                <p className="m-0 mt-1 text-sm text-karaka-soft">Contains: {item.allergens}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="m-0 mt-10 text-lg">
        Ordering a Zopf or a whole cake? See the <Link href="/faq">FAQ</Link> or <Link href="/contact">call us</Link>.
      </p>
    </div>
  );
}
