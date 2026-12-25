# The Creator — Creative Agency Website

A responsive, multi-page frontend portfolio project for a fictional creative agency. It showcases a warm visual identity, reusable UI components, motion, and interactive page experiences. The site uses local mock data; email signup uses the separate app in `../backend`; everything else is mock data.

## Features

- Responsive landing page and agency information pages.
- Partner directory with platform filters and individual case studies.
- Workflow page with an interactive FAQ.
- Review directory with project filters and a locally-added review form.
- Charity and impact page.
- Admin dashboard UI populated with mock data.
- Email forms with client-side validation and confirmation states.
- Reusable components, imported SVG assets, and motion effects.
- English translations managed with `next-translate`.

## Tech Stack

- **Framework:** Next.js 16.5.3 App Router
- **Language:** TypeScript 7.1.2
- **UI:** React 19.3.1, Tailwind CSS 4.3.5, and custom CSS
- **Translations:** `next-translate` 3.2.0
- **Motion:** Motion 15.0.3
- **Package manager:** Yarn 4.19

## Quick Start

### Prerequisites

- Node.js 22 or later (Node.js 26 LTS is recommended)
- Yarn 4.19 (run `corepack enable`)

### Install and run

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000). Next.js prints the actual local URL if port 3000 is already in use.

### Validate and build

```bash
yarn check
yarn build
yarn start
```

`yarn check` runs the TypeScript compiler without emitting files. `yarn build` creates an optimized production build, and `yarn start` serves that build.

## Pages

| Route              | Description                                                                             |
| ------------------ | --------------------------------------------------------------------------------------- |
| `/`                | Agency landing page, partner showcase, process overview, testimonials, and email signup |
| `/partners`        | Partner directory and platform filters                                                  |
| `/partners/[slug]` | Individual partner case study                                                           |
| `/how-we-work`     | Workflow, team, timeline, and FAQ                                                       |
| `/reviews`         | Review directory, project filters, and local review form                                |
| `/charity`         | Causes and impact highlights                                                            |
| `/admin`           | Mock admin dashboard                                                                    |

## Project Structure

```text
.
├── locales/
│   └── en/common.json       # English translation messages
├── src/
│   ├── app/                 # App Router routes, root layout, and global styles
│   ├── components/          # Shared UI and page components
│   │   └── icons/           # SVG assets imported by the icon module
│   └── lib/
│       └── mock-data.ts     # Local partner, review, FAQ, and cause data
├── AGENTS.md                # Next.js-managed instructions for coding agents
├── DESIGN.md                # Visual direction, typography, and color tokens
├── i18n.json                # next-translate locale and namespace configuration
├── next.config.js           # Next.js and next-translate plugin configuration
├── package.json             # Dependencies and project scripts
├── postcss.config.mjs       # Tailwind CSS PostCSS plugin
├── style_sheet.html         # Standalone visual style reference
├── styles.d.ts              # Type declaration for CSS imports
├── tsconfig.json            # TypeScript configuration
└── yarn.lock                # Locked dependency versions
```

`AGENTS.md` is not required to run the website. Next.js 16.3 and later creates or updates its managed instructions when `next dev` detects an AI coding agent. To disable them, set `agentRules: false` in the Next.js config; `experimental.agentUpgrade: false` disables its separate upgrade-reminder block.

## Translations

The project uses `next-translate` with the App Router. English messages live in `locales/en/common.json`, and locale and namespace settings are in `i18n.json`. Components use `useTranslation` and translation keys from the `common` namespace.

English is the only configured locale at this time. To add another locale, add its message file and update `i18n.json`.

## Data and Forms

This is a frontend demo:

- Partner, review, FAQ, and charity data is local mock data.
- New reviews are stored in page state and disappear when the page reloads.
- Email signup forms send a confirmation email through the backend.
- The admin page is a visual demo and does not provide authentication or data management.
- Set `BACKEND_URL` (see `.env.example`). `/api` requests are forwarded to it.

## Design and Credits

The visual concept is based on the [Landing Page Collection (Community)](https://www.figma.com/design/5OQvS8uWN76afkdpLcXLpW/Landing-Page-Collection--Community-?node-id=2-2&p=f&t=nJqUT7DdReT7KJto-0) design from Figma Community. It is used here for frontend practice and portfolio presentation — the original design belongs to its author.
