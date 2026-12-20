<div align="center">

<img src="public/finlio-logo.png" alt="" width="88">

# Finlio Website

**The first place people meet Finlio.**

</div>

<br>

## What it is

The public face of Finlio: what it does, what it costs, what's new, and the promises it makes. Every page is static and fast.

| Page | Address |
|---|---|
| Home | `/` |
| Pricing | `/pricing` |
| Changelog | `/changelog` |
| MCP: Finlio in ChatGPT, Claude, Gemini and Grok | `/mcp` |
| Join the team | `/join` |
| Log in, sign up | `/login`, `/signup`. Designs only: they send nothing |
| Privacy, terms, refunds | `/privacy`, `/terms`, `/refunds` |

<br>

## Run it

You need [Node.js](https://nodejs.org) 24 or newer.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

| Command | Does |
|---|---|
| `npm run dev` | Starts the site while you work |
| `npm run lint` | Checks the code |
| `npm run build` | Makes a production build |
| `npm run start` | Serves that build |

<br>

## How it's built

Next.js 16 and React 19, with Tailwind CSS 4, Motion and Lucide icons.

```text
src/app/(site)/        The pages, with their layout and styles
src/components/mk/     The landing page's sections
src/components/site/   Nav, footer, sign-in form, cookie bar, legal page
src/lib/               Prices, changelog, legal facts, store links and other settings
public/                Logo, app screenshots and AI logos
```

Content lives in `src/lib`, so most changes are a line in one file: prices in `plans.ts`, a new release at the top of `changelog.ts`.

<br>

## Settings

The site works as it is. These switch parts of it on.

| To | Edit | Until then |
|---|---|---|
| Link to the dashboard | `DASHBOARD_URL` in `src/lib/links.ts` | The dashboard card says "Coming soon", and the footer leaves it out |
| Link to the App Store and Google Play | `STORE_LINKS` in `src/lib/store-links.ts` | The store buttons say "Coming soon" |
| Finish the legal pages | `LEGAL` in `src/lib/legal.ts`: who runs Finlio, a contact email, the courts, the start date | Privacy, terms and refunds say they're drafts |
| Receive job applications | `HIRING_EMAIL` in `src/lib/team.ts` | The join form thanks people without sending anything |

<br>

## Licence

**Copyright © 2026 Gokulakrishnxn. All rights reserved.**

Finlio is proprietary software, not open source. You can read the code here, but you can't copy, run, change, share or sell it without written permission. See [LICENSE](LICENSE).
