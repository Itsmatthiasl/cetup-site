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

## Client proposals

Unlisted proposal pages live at `/proposal/<name>`. To make one from a sales call, open this repo in Claude Code and run `/client-proposal`. The steps are in [`.claude/skills/client-proposal/SKILL.md`](.claude/skills/client-proposal/SKILL.md).
