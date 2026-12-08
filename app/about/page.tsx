import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";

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
      <div className="shell grid items-center gap-x-16 gap-y-10 py-[clamp(40px,7vw,72px)] min-[860px]:grid-cols-2">
        <div className="flex max-w-[56ch] flex-col gap-5">
          <h1 className="m-0 text-[clamp(48px,8vw,88px)] leading-none font-semibold tracking-[-0.02em]">About us</h1>
          <p className="m-0 text-lg">
            In 1961, Ernst Amrein opened his bakery on the village square, with a single oven and a Zopf recipe he kept
            in his head. His daughter Margrit later added the café, and today his granddaughter Lea still bakes his
            Zopf every Saturday night.
          </p>
          <p className="m-0 text-lg">
            We are six people: three in the bakery, three in the shop and café. We start at four in the morning so the
            first Gipfeli are on the counter when the doors open.
          </p>
        </div>
        <Photo
          alt="A baker dusting a fresh loaf with flour"
          src="/images/baker-flouring-loaf.jpg"
          className="aspect-[4/5] rounded-[24px] min-[860px]:aspect-[5/6]"
          sizes="(min-width: 860px) 50vw, 100vw"
          priority
        />
      </div>

      <section aria-labelledby="history-title" className="bg-sorrell">
        <div className="shell py-[clamp(56px,8vw,88px)]">
          <h2 id="history-title" className="m-0 text-[clamp(34px,4.4vw,52px)] leading-[1.05] font-semibold tracking-[-0.02em]">
            Sixty years on the Dorfplatz
          </h2>
          <ol className="m-0 mt-10 grid list-none grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-8 p-0">
            {MILESTONES.map((m) => (
              <li key={m.year} className="border-t border-karaka/30 pt-4">
                <p className="m-0 font-heading text-[44px] leading-none font-semibold">{m.year}</p>
                <p className="m-0 mt-3">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="apprentices-title" className="shell py-[clamp(56px,8vw,96px)]">
        <div className="flex max-w-[56ch] flex-col gap-4">
          <h2 id="apprentices-title" className="m-0 text-[clamp(30px,3.4vw,40px)] leading-tight font-semibold">
            Our apprentices
          </h2>
          <p className="m-0 text-lg">Mia and Luca are learning the trade with us: Mia in the bakery, Luca in the shop.</p>
        </div>
      </section>

      <section className="shell grid items-center gap-x-16 gap-y-8 py-[clamp(56px,8vw,96px)] min-[860px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Photo alt="A sliced Zopf on a wooden board" src="/images/zopf-sliced.jpg" position="50% 62%" className="aspect-[3/2] rounded-[24px]" sizes="(min-width: 860px) 58vw, 100vw" />
        <div className="flex flex-col gap-4">
          <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] leading-tight font-semibold">The Saturday Zopf</h2>
          <p className="m-0 text-lg">
            Every Saturday night Lea braids around two hundred Zöpfe for Sunday morning. If you want one for sure,
            order by Friday noon.
          </p>
          <Link href="/faq" className="arrow-link self-start text-copper">
            How to order
          </Link>
        </div>
      </section>
    </>
  );
}
