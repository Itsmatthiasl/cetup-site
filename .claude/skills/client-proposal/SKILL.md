---
name: client-proposal
description: Turn a Fathom sales call into a tailored, unlisted proposal page on cetup.io/proposal/<name>, then publish it. Use when someone says "create a proposal", "make a proposal like Agassi's", "draft a proposal for <lead>", "/client-proposal", or wants to edit or publish an existing proposal page.
---

# Client proposal page

Input: a sales call in Fathom. Output: a live, unlisted page at `cetup.io/proposal/<slug>`, tailored to one lead.

Reference page: https://cetup.io/proposal/agassi. New pages use the same layout. You write the copy, the scripts do the setup and checks.

## Rules that always apply

- **This repo is public.** Everything you commit can be read by anyone, including comments and pull request text. Never commit call links, transcripts, emails, phone numbers, or private notes about the lead. Write only what you'd be happy for the lead to read.
- **Never invent facts.** Lead details come from the call or their public website. Client results must match `src/config/site.ts` and `src/config/presale.ts`. If the call and the notes disagree, ask.
- **Goals, not promises.** Say "Our goal is results within the first month". Never promise when calls will come. Forecasts are labelled as estimates.
- **Ask before publishing.** Show the preview, then wait for a clear yes from the person you're working with. A yes covers that version only.
- **Never message the lead.** Give the person the link and let them send it.

## Step 0: check access

Check all three before you start. If one is missing, say which one and stop.

- [ ] **Fathom**: the connector works and you can open the lead's recording. It must be recorded by, or shared with, the person you're working with.
- [ ] **Notion**: the connector works and you can open "Tone of Voice: How Matt Talks".
- [ ] **GitHub**: `gh auth status` passes, and `gh repo view Itsmatthiasl/cetup-site --json viewerPermission` returns `WRITE`, `MAINTAIN` or `ADMIN`.

## Step 1: read the call

1. Find the recording in Fathom by the lead's name. If several match, ask which one.
2. Read the summary, then the full transcript. Take numbers and quotes from the transcript, because summaries get them wrong.
3. Open the lead's website to check what they sell and any dates they mentioned.
4. Read the Tone of Voice page in Notion.
5. Collect these, and keep them in the chat, not in the repo:

| Need | Used in |
| --- | --- |
| What they sell, to whom, and the problem it solves | Section 1, the plan |
| Goal, as a number (for example demos a month) | Section 1, scaling |
| Audience size and share that fits their ICP | Section 1, the plan |
| Solo, or a team with LinkedIn profiles that could send | Scaling, timeline |
| Smallest or average deal value | Forecast |
| What worries them, and who else decides | Section 1, next steps |
| Prices we quoted | Price |
| Next call: date and purpose | Scaling, next steps |

Ask about anything missing, in one message. Don't guess a number.

## Step 2: create the page

From the root of the repo:

```bash
git status --short
git fetch origin
git switch --no-track -c claude/proposal-<slug> origin/main
npm install
node .claude/skills/client-proposal/scripts/new-proposal.mjs <slug> "<Full Name>" "<Company>"
```

If `git status` shows someone's unfinished changes, ask before switching branch. Use a short lowercase slug, normally the first name. The script never overwrites a page that exists.

It creates:
- `src/config/proposals/<slug>.ts`: all the copy. This is the file you edit.
- `src/app/proposal/<slug>/page.tsx`: the page. Leave it alone.

## Step 3: write the copy

Replace every `TODO` in the config. Text without a `TODO` is our standard offer: keep it unless the call says otherwise.

| Section | What makes it good |
| --- | --- |
| 1. What I heard | Three points: what they do, the goal with its number, what they already have. Use their words. |
| 2. The plan | Existing audience first, outbound with Traxy alongside it, content underneath. |
| 3. How we find buyers | One example of a buyer showing intent, a fit check, and the message we'd send. The example is made up, so keep the "Example" label. |
| 4. How we scale | Set `dealValue` and the sender lanes. The maths is done for you. |
| 5. First month | Day 1, days 1 to 5, weeks 1 to 2, week 2 onwards. |
| 6. Price | Must match what was quoted on the call. |
| 7. Results | Shared with the Agassi page, so one fix updates both. Don't rewrite the numbers. |
| 8. Next steps | Real date of the next call. Check the weekday. |

**Solo founder:** use one sender lane, write "you" instead of "your team", and remove the co-founder and team lines from the timeline, price and next steps.

**Team, but no co-founder:** search the config for "co-founder" and name the real decision maker instead. The standard copy assumes there is one.

**The example message** should offer something useful and end with an easy question. For example: "Saw you're looking for that onboarding workflow. We have a free Claude skill that lets you map that onto your CRM automatically. Can I send it?" If it mentions a free resource, tell the person it needs to exist or be built.

**Style:** short sentences, plain words, first person from Matt. No em or en dashes. Prefer a visual to a paragraph.

**Forecast, per sender per month:** 500 connection requests, 50% accepted, 30% of those reply (75 conversations), 10% of replies book (7.5 demos), 40% close (3 deals). The 40% is our assumption and the page says so. If the call used other rates, change them in both the maths and the text.

**A different layout:** only if the person asks. Copy `agassi-view.tsx` to `<slug>-view.tsx` and edit the copy. Changing `agassi-view.tsx` or `agassi.css` changes every page that uses it, including live ones. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code.

## Step 4: check it

```bash
npm run lint
npm run build
node .claude/skills/client-proposal/scripts/check-proposal.mjs <slug>
```

All three must pass. Then serve `out/` and look at the page:

```bash
python3 -m http.server 4873 --bind 127.0.0.1 --directory out
```

Open `http://127.0.0.1:4873/proposal/<slug>.html` at desktop width and at 390px. Read every line once as the lead. Check that nothing is cut off or scrolls sideways.

Show the person the preview and list:
- every number, and where it came from
- anything you assumed
- anything still missing, such as a Loom link

Make their edits and repeat this step. Then ask: "Publish it?"

## Step 5: publish, after a clear yes

```bash
git add src/config/proposals/<slug>.ts src/app/proposal/<slug>
git diff --cached
git commit -m "Add unlisted proposal for <slug>"
git push -u origin claude/proposal-<slug>
gh pr create --base main --title "Add unlisted proposal for <slug>" --body "Adds an unlisted, noindex proposal page. Lint, build and proposal checks pass."
```

Add any new images to `git add` too. Read the diff for private details before you commit.

Wait for the Vercel check to pass, then merge the pull request with `gh pr merge --merge`. Never push straight to `main`. Merging puts the page live in about a minute. If the Vercel check asks for authorisation, Matt has to approve it.

```bash
node .claude/skills/client-proposal/scripts/check-proposal.mjs <slug> --live
```

This waits for the page. Don't rely on a 200 status, because the site can return 200 before the new page is there.

## Step 6: hand over

Give the person:
- the link: `https://cetup.io/proposal/<slug>`
- anything they still need to do, such as record the Loom or check the next call's invite

Say that the page is unlisted, not private: anyone with the link can open it.

## Editing a live proposal

Start a new branch from `origin/main`, change `src/config/proposals/<slug>.ts`, then repeat steps 4 and 5. The link stays the same.
