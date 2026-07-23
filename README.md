# Abdulla Chukhray — Portfolio

A bilingual portfolio for a full-stack developer, focused on selected work,
technical case studies, professional experience, and direct contact.

The site is built with the Next.js App Router API and runs through
[vinext](https://github.com/cloudflare/vinext) and Vite.

## Highlights

- English and Russian interfaces with a saved language preference
- Light and dark themes with system-theme detection
- Responsive navigation and layouts for desktop and mobile
- Project archive with category and technology filters
- Individual case-study pages for every featured project
- Accessible navigation, reduced-motion support, and semantic page structure
- Server-rendered metadata, canonical URLs, and social preview images

## Routes

| Route | Description |
| --- | --- |
| `/` | Introduction, skills, selected work, process, and FAQ |
| `/about` | Profile, approach, and working principles |
| `/projects` | Filterable archive of portfolio projects |
| `/projects/[slug]` | Detailed project case study |
| `/resume` | Skills, experience, and languages |
| `/contact` | Contact details and suitable project types |

## Tech Stack

- Next.js App Router
- React 19
- TypeScript
- Vite and vinext
- Tailwind CSS tooling and custom CSS
- Cloudflare Vite runtime
- Drizzle ORM with an optional D1 scaffold

## Getting Started

### Requirements

- Node.js `22.13.0` or newer
- npm

### Installation

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal. The default address is
`http://localhost:3000`; Vite automatically chooses another port when it is
already occupied.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run start` | Run the production build locally |
| `npm run lint` | Check the source with ESLint |
| `npm test` | Build the site and test its server-rendered HTML |
| `npm run db:generate` | Generate Drizzle migrations after schema changes |

## Project Structure

```text
app/
├── components/          Shared page and interface components
├── projects/[slug]/     Dynamic project case-study route
├── content.ts           Localized project content and project metadata
├── globals.css          Global styles, themes, and responsive rules
└── layout.tsx           Shared layout and site metadata
db/
├── index.ts             Optional D1 database client
└── schema.ts            Drizzle schema
public/                  Static images, favicon, and social preview
tests/                   Server-rendered HTML tests
vite.config.ts           Vinext, Vite, and Cloudflare runtime configuration
```

## Updating the Portfolio

- Edit project case studies, technologies, and metrics in `app/content.ts`.
- Edit page-specific text in the corresponding file under `app/components/`.
- Update global styles and design tokens in `app/globals.css`.
- Replace contact and social links in `SiteProvider.tsx` and
  `ContactPage.tsx`.
- Replace `public/og.png` and the metadata in `app/layout.tsx` when the public
  identity or domain changes.

The current portfolio content is static and does not require a database.
The `db/`, `drizzle/`, and `examples/d1/` directories are optional foundations
for future data-backed features.

## Verification

Before publishing changes, run:

```bash
npm run lint
npm test
```

`npm test` creates a fresh production build and verifies that the home and
projects pages render successfully.
