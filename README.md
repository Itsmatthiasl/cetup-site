# Cetup

Marketing site for Cetup: done-for-you content and go-to-market. One 45-minute conversation every two weeks, run in-house.

The page is the approved hybrid-dark design (Attio-style product UI, Cetup’s dark palette, lime accent).

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

`output: "export"` writes a static site to `out/`. No environment variables. Deploy that folder on Vercel or any static host. This repo does not deploy itself.

```bash
npm run lint
```

## Swap the placeholders

Everything that still needs a real asset lives in [`src/config/site.ts`](src/config/site.ts), in `placeholders`:

| Field | What to paste |
| --- | --- |
| `vslUrl` | YouTube, Vimeo, or a direct `.mp4` / `.webm` URL. Empty keeps the designed poster. |
| `founderPhoto` | Path in `public/` (for example `/images/matthias.jpg`) or an absolute image URL. Empty shows a marked photo slot. |
| `bookingUrl` | Full Calendly or Cal.com URL (`https://…`). Empty keeps the on-page example scheduler, which does not book a real time. |

The portrait currently at `public/images/matthias.jpg` is the public photo from cetup.io. Replace the file, or point `founderPhoto` at a new one.

Hero faces live in `trust.avatars` in the same file. Only Daniel Farrell and Jacob Klug have public photos on cetup.io. Farhoon Asim and Benny Delemos are empty photo slots until a real portrait is added.

Press `B` to jump to the booking section (or open `bookingUrl` once it is set).

Product UI (inbox, booked calls, campaigns, content) is example data. The four client results are the published ones: Daniel Farrell, Jacob Klug, Farhoon Asim, Benny Delemos.
