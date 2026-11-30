import type { Metadata } from "next";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Opening hours, address and phone number of Bäckerei Sonnenberg on the Dorfplatz in Sonnenberg.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,32px)] py-[clamp(40px,7vw,64px)]">
      <h1 className="m-0 font-display text-[clamp(44px,8vw,80px)] leading-[0.95] font-bold tracking-[-0.02em] uppercase">
        Contact
      </h1>
      <p className="m-0 mt-4 max-w-[60ch] text-lg">
        Come by the shop, call us, or send an email. For orders, calling is fastest.
      </p>

      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        <section aria-labelledby="hours-title" className="rounded bg-paper p-[clamp(20px,4vw,32px)]">
          <h2 id="hours-title" className="m-0 border-b-[3px] border-ink pb-1.5 font-display text-[28px] font-bold uppercase">
            Opening hours
          </h2>
          <table className="mt-4 w-full border-collapse text-lg tabular-nums">
            <tbody>
              <tr>
                <th scope="row" className="py-1 pr-4 text-left font-normal">Monday to Friday</th>
                <td className="py-1 font-bold">06:30–18:30</td>
              </tr>
              <tr>
                <th scope="row" className="py-1 pr-4 text-left font-normal">Saturday</th>
                <td className="py-1 font-bold">07:15–16:00</td>
              </tr>
              <tr>
                <th scope="row" className="py-1 pr-4 text-left font-normal">Sunday</th>
                <td className="py-1 font-bold">07:30–12:00</td>
              </tr>
            </tbody>
          </table>
          <p className="m-0 mt-4 text-[15px] text-ink-soft">
            The café closes half an hour before the shop. Closed on 25 and 26 December and on 1 January.
          </p>
        </section>

        <section aria-labelledby="reach-title" className="rounded bg-paper p-[clamp(20px,4vw,32px)]">
          <h2 id="reach-title" className="m-0 border-b-[3px] border-ink pb-1.5 font-display text-[28px] font-bold uppercase">
            Call or write
          </h2>
          <p className="m-0 mt-4 font-display text-[clamp(32px,7vw,44px)] leading-none font-bold tabular-nums">
            <a href={PHONE_HREF} className="no-underline hover:underline">
              {PHONE}
            </a>
          </p>
          <p className="m-0 mt-3 text-[15px] whitespace-nowrap">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p className="m-0 mt-4">
            Orders for Zopf and whole cakes: call by Friday noon for the weekend, otherwise two days ahead.
          </p>
        </section>

        <section aria-labelledby="find-title" className="rounded bg-paper p-[clamp(20px,4vw,32px)]">
          <h2 id="find-title" className="m-0 border-b-[3px] border-ink pb-1.5 font-display text-[28px] font-bold uppercase">
            Find us
          </h2>
          <p className="m-0 mt-4 text-lg">
            Bäckerei Sonnenberg
            <br />
            Dorfplatz 3
            <br />
            6099 Sonnenberg LU
          </p>
          <p className="m-0 mt-4">
            Bus 47 from Seeblick station to Sonnenberg Dorf, then two minutes on foot. Parking behind the church.
          </p>
        </section>
      </div>
    </div>
  );
}
