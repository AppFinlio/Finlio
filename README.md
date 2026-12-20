<div align="center">

<img src="public/finlio-logo.png" alt="" width="96">

# Finlio website

**Talk to your money.** The landing website for Finlio, the personal finance app for iPhone and Android.

</div>

## Pages

| Page | Address |
|---|---|
| Home | `/` |
| Pricing | `/pricing` |
| Changelog | `/changelog` |
| MCP: Finlio in ChatGPT, Claude, Gemini and Grok | `/mcp` |
| Join the team | `/join` |
| Log in, sign up | `/login`, `/signup` (designs only: they send nothing) |
| Privacy, terms, refunds | `/privacy`, `/terms`, `/refunds` |

## Run it

You need [Node.js](https://nodejs.org) 24 or newer.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

| Command | Does |
|---|---|
| `npm run dev` | Starts the site while you work (Turbopack) |
| `npm run lint` | Checks the code |
| `npm run build` | Makes a production build |
| `npm run start` | Serves that build |

## Things to fill in

The site works as it is, and these switch parts of it on:

| To | Edit | Until then |
|---|---|---|
| Link to the dashboard | `DASHBOARD_URL` in `src/lib/links.ts` | The dashboard card says "Coming soon", and the footer leaves it out |
| Link to the App Store and Google Play | `STORE_LINKS` in `src/lib/store-links.ts` | The store buttons say "Coming soon" |
| Finish the legal pages | `LEGAL` in `src/lib/legal.ts`: who runs Finlio, a contact email, the courts, the start date | Privacy, terms and refunds say they're drafts |
| Receive job applications | `HIRING_EMAIL` in `src/lib/team.ts` | The join form thanks people without sending anything |

Change prices in `src/lib/plans.ts`, and add changelog entries at the top of `src/lib/changelog.ts`.

## Built with

Next.js 16, React 19, Tailwind CSS 4, Motion and Lucide icons.

## Licence

**Copyright © 2026 Gokulakrishnxn. All rights reserved.**

Finlio is proprietary software, not open source. You can read the code here, but you can't copy, run, change, share or sell it without written permission. See [LICENSE](LICENSE).
