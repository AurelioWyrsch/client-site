import type { Metadata } from "next";
import Link from "next/link";
import { ZopfIllustration } from "@/components/illustrations/ZopfIllustration";

export const metadata: Metadata = {
  title: "About us",
  description: "Three generations of the Amrein family have baked on the Dorfplatz in Sonnenberg since 1961.",
};

const MILESTONES = [
  { year: "1961", text: "Ernst Amrein takes over the empty shop on the Dorfplatz and installs a wood-fired oven." },
  { year: "1984", text: "His daughter Margrit opens the café next door, with six tables and a coffee machine from Italy." },
  { year: "2009", text: "The wood-fired oven is replaced, but Ernst's recipe card for the Nusstorte stays pinned above it." },
  { year: "2019", text: "Lea Amrein, Ernst's granddaughter, becomes head baker after her apprenticeship in Lucerne." },
];

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-start gap-x-16 gap-y-8 px-[clamp(16px,4vw,32px)] py-[clamp(40px,7vw,64px)]">
        <h1 className="m-0 flex-[1_1_360px] font-display text-[clamp(44px,8vw,80px)] leading-[0.95] font-bold tracking-[-0.02em] uppercase">
          About us
        </h1>
        <div className="flex max-w-[62ch] flex-[1_1_440px] flex-col gap-4 text-lg">
          <p className="m-0">
            In 1961, Ernst Amrein opened his bakery on the village square, with a single oven and a Zopf recipe he kept
            in his head. His daughter Margrit later added the café, and today his granddaughter Lea still bakes his
            Zopf every Saturday night.
          </p>
          <p className="m-0">
            We are six people: three in the bakery, three in the shop and café. We start at four in the morning so the
            first Gipfeli are on the counter when the doors open.
          </p>
        </div>
      </div>

      <section aria-labelledby="history-title" className="bg-paper">
        <div className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,32px)] py-[clamp(48px,8vw,72px)]">
          <h2
            id="history-title"
            className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-none font-bold tracking-[-0.02em] uppercase"
          >
            Sixty years on the Dorfplatz
          </h2>
          <ol className="m-0 mt-8 grid list-none grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-8 p-0">
            {MILESTONES.map((m) => (
              <li key={m.year} className="border-t-[3px] border-ink pt-3">
                <p className="m-0 font-display text-4xl font-bold tabular-nums">{m.year}</p>
                <p className="m-0 mt-2">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-8 px-[clamp(16px,4vw,32px)] py-[clamp(48px,8vw,72px)]">
        <div className="h-44 min-w-0 flex-[2_1_420px] overflow-hidden min-[700px]:h-60 rounded-[14px] border-[3px] border-ink bg-[#f4c95d]">
          <ZopfIllustration className="block h-full w-full" />
        </div>
        <div className="flex flex-[1_1_300px] flex-col gap-3">
          <h2 className="m-0 font-display text-[28px] font-bold uppercase">The Saturday Zopf</h2>
          <p className="m-0">
            Every Saturday night Lea braids around two hundred Zöpfe for Sunday morning. If you want one for sure,
            order by Friday noon.
          </p>
          <Link href="/faq" className="font-bold">
            How to order
          </Link>
        </div>
      </section>
    </>
  );
}
