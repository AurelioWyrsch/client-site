import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Menu",
  description: "Bread, pastries, cakes and coffee at Bäckerei Sonnenberg, with prices and allergens.",
};

type MenuItem = { name: string; description: string; price: string; allergens: string };

const MENU: { category: string; intro: string; items: MenuItem[] }[] = [
  {
    category: "Bread",
    intro: "Baked every morning from four. What is left at closing goes to the Sonnenberg food bank.",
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
    items: [
      { name: "Butter Gipfeli", description: "The Swiss croissant, made with butter", price: "1.80", allergens: "gluten, milk, egg" },
      { name: "Nussgipfel", description: "Pastry crescent filled with hazelnuts", price: "2.60", allergens: "gluten, milk, egg, nuts" },
      { name: "Schoggiweggli", description: "Soft milk roll with chocolate pieces", price: "2.20", allergens: "gluten, milk, egg, soy" },
      { name: "Apfeltasche", description: "Puff pastry turnover with apple", price: "3.20", allergens: "gluten, milk" },
    ],
  },
  {
    category: "Cakes",
    intro: "Whole cakes can be ordered two days ahead.",
    items: [
      { name: "Engadiner Nusstorte, slice", description: "Shortcrust filled with caramel and walnuts", price: "4.80", allergens: "gluten, milk, egg, nuts" },
      { name: "Engadiner Nusstorte, whole", description: "Serves eight to ten", price: "32.00", allergens: "gluten, milk, egg, nuts" },
      { name: "Rüeblitorte, slice", description: "Swiss carrot cake with almonds", price: "4.50", allergens: "gluten, egg, nuts" },
      { name: "Fruit tart of the season", description: "Ask at the counter what's in it today", price: "5.20", allergens: "gluten, milk, egg" },
    ],
  },
  {
    category: "Café",
    intro: "Served in the café until half an hour before closing.",
    items: [
      { name: "Café crème", description: "", price: "4.20", allergens: "milk" },
      { name: "Cappuccino", description: "", price: "4.80", allergens: "milk" },
      { name: "Ovomaltine", description: "Hot or cold", price: "4.50", allergens: "gluten, milk" },
      { name: "Dorfplatz breakfast", description: "Zopf, butter, jam, a Gipfeli and a coffee", price: "12.50", allergens: "gluten, milk, egg" },
    ],
  },
];

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,32px)] py-[clamp(40px,7vw,64px)]">
      <h1 className="m-0 font-display text-[clamp(44px,8vw,80px)] leading-[0.95] font-bold tracking-[-0.02em] uppercase">
        Menu
      </h1>
      <p className="m-0 mt-4 max-w-[60ch] text-lg">
        Everything is baked in our kitchen behind the shop. Prices in CHF. Allergens are listed under each item; ask us
        if you need more detail.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-6 min-[760px]:grid-cols-2">
        {MENU.map((section) => (
          <section key={section.category} className="rounded bg-paper p-[clamp(20px,4vw,32px)]">
            <h2 className="m-0 border-b-[3px] border-ink pb-1.5 font-display text-[28px] font-bold uppercase">
              {section.category}
            </h2>
            <p className="m-0 mt-3 text-[15px] text-ink-soft">{section.intro}</p>
            <ul className="m-0 mt-5 flex list-none flex-col gap-4 p-0">
              {section.items.map((item) => (
                <li key={item.name}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold">{item.name}</span>
                    <span aria-hidden="true" className="flex-1 border-b-2 border-dotted border-leader" />
                    <span className="font-bold tabular-nums">{item.price}</span>
                  </div>
                  {item.description && <p className="m-0 text-[15px]">{item.description}</p>}
                  <p className="m-0 text-sm text-ink-soft">Contains: {item.allergens}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="m-0 mt-8">
        Ordering a Zopf or a whole cake? See the <Link href="/faq">FAQ</Link> or <Link href="/contact">call us</Link>.
      </p>
    </div>
  );
}
