# Cetup

Marketing site for Cetup: founder-led content and outbound, built and run by an in-house GTM team.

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
| `vslUrl` | Kept for later. The video section is not on the page. A YouTube, Vimeo, or `.mp4` / `.webm` URL. |
| `founderPhoto` | Path in `public/` (for example `/images/matthias.jpg`) or an absolute image URL. Empty shows a marked photo slot. |
| `bookingUrl` | Full Calendly or Cal.com URL (`https://…`). Empty keeps the on-page example scheduler, which does not book a real time. |

The portrait currently at `public/images/matthias.jpg` is the public photo from cetup.io. Replace the file, or point `founderPhoto` at a new one.

Hero faces live in `trust.avatars` in the same file. Jacob Klug, Farhoon Asim, and Benny Delemos use the headshots in `public/images/clients/`.

Press `B` to jump to the booking section (or open `bookingUrl` once it is set).

Product UI (inbox, booked calls, campaigns, content) is example data. The four client results are the published ones: Daniel Farrell, Jacob Klug, Farhoon Asim, Benny Delemos.

## Partner media kit

`/partners` is the sponsor kit for Matt Laroche’s X and LinkedIn. Every number and line of copy lives in [`src/config/partners.ts`](src/config/partners.ts): the `asOf` date, and a date range on each platform. The footnote is built from `asOfLabel`.

To update the kit:

1. Edit `src/config/partners.ts`. Proof stats are `proof.results`. Top posts are `proof.posts`. Replace that list when the posts change. Do not add placeholder slots or testimonial placeholders.
2. Regenerate the PDF and commit it:

```bash
npm run pdf
```

The script starts the dev server, prints `/partners` to A4 with Playwright (Chromium), and writes `public/matt-laroche-media-kit.pdf`. The page links to that file as Download PDF. Links in the PDF stay clickable. The first run installs Chromium if it is missing.

3. Run `npm run build` when you want the static export. `public/` is copied into `out/`, including the PDF.

The portrait on the page is `founderPhoto` in `src/config/site.ts`. An empty value hides the photo.
