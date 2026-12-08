# Bäckerei Sonnenberg

Website of Bäckerei Sonnenberg, a fictional family bakery and café on the Dorfplatz in Sonnenberg. The business, people, address and phone number are invented; this site is the demo client site for the Change Agent school project.

## Run it

Requires Node 22 or newer.

```sh
npm ci
npm run build
npm run start              # http://localhost:3000
PORT=4001 npm run start    # any other port
npm run dev                # development server with hot reload
```

## Where things are

```
app/                 one folder per page: / (page.tsx), /menu, /about, /contact, /faq
components/          Header, Footer, NavLinks and Photo (photo or placeholder)
lib/                 contact details and the "open now" calculation
app/globals.css      colours and fonts (Tailwind theme)
app/fonts/           self-hosted Lora and Manrope
```

The home page renders on every request so that "Open now" reflects the current time in Zurich. All other pages are static.

Design decisions are recorded in `DESIGN.md`; product context is in `PRODUCT.md`.
