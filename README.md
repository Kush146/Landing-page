# The Trainers Locker

A responsive landing page for a horse racing supplements brand, converted from a Figma design. Built with **Next.js 14** (App Router), **TypeScript**, and **Tailwind CSS**. Includes animations, transitions, and optional Jest + React Testing Library tests.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)
![Jest](https://img.shields.io/badge/Jest-30-C21325?logo=jest)

---

## Table of Contents

- [Requirements & Tech Stack](#requirements--tech-stack)
- [Quick Start](#quick-start)
- [Scripts](#scripts)
- [Deploy on Vercel](#deploy-on-vercel)
- [Project Structure](#project-structure)
- [Component Structure & Logic](#component-structure--logic)
- [Design System](#design-system)
- [Responsive Design](#responsive-design)
- [Animations & Transitions](#animations--transitions)
- [Testing](#testing)
- [Code Quality & Best Practices](#code-quality--best-practices)
- [Evaluation Criteria](#evaluation-criteria)
- [Extras Added](#extras-added)

---

## Requirements & Tech Stack

| Requirement | Implementation |
|------------|----------------|
| **Framework** | Next.js 14 (App Router) |
| **Styling** | Tailwind CSS 3.4, custom CSS in `globals.css` |
| **Responsive Design** | Tailwind breakpoints (`sm`, `md`, `lg`), fluid layouts, responsive images |
| **Functionality** | Figma-aligned layout, colors, typography; animations/transitions on buttons, cards, hovers |
| **Code Quality** | TypeScript, modular components, JSDoc, barrel exports, typed props |
| **Testing** | Jest + React Testing Library; component rendering tests |

---

## Quick Start

### Prerequisites

- **Node.js** 18+
- **npm** or **yarn**

### Installation

```bash
git clone <repository-url>
cd Uii

npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

### Tests

```bash
npm test
npm run test:watch   # watch mode
```

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run Jest tests |
| `npm run test:watch` | Run Jest in watch mode |

---

## Deploy on Vercel

The project is set up for **Vercel** deployment (Next.js, Node ≥18, `vercel.json`, `.vercelignore`).

### Option 1: Deploy from GitHub

1. Push the repo to **GitHub**.
2. Go to [vercel.com](https://vercel.com) → **Add New Project**.
3. Import the repository. Vercel detects Next.js and uses:
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (Next.js default)
   - **Install Command:** `npm install`
4. (Optional) Set **Root Directory** to the project folder if the app lives in a subfolder (e.g. `Uii`).
5. Click **Deploy**. Preview and production URLs will be created.

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts (link to existing project or create new one, env vars if any). Use `vercel --prod` for production.

### Vercel-specific files

| File | Purpose |
|------|--------|
| `vercel.json` | `framework: nextjs`, `buildCommand`, `installCommand` |
| `.vercelignore` | Excludes `__tests__`, `*.test.*`, Jest config, `coverage`, `.env*.local` from deploy |

### Environment variables

None required for this app. Use **Vercel → Project → Settings → Environment Variables** if you add any later.

### Node version

`package.json` specifies `"engines": { "node": ">=18" }`. Vercel uses Node 18.x by default.

---

## Project Structure

```
Uii/
├── public/
│   ├── icons/          # SVG icons (flash, search, bag, user)
│   └── images/         # Static images (hero, logo, products, etc.)
├── src/
│   ├── app/
│   │   ├── globals.css    # Tailwind + custom utilities (glass-nav, hero-gradient, transitions)
│   │   ├── layout.tsx     # Root layout, fonts (Inter, Montserrat), metadata, skip-link
│   │   ├── page.tsx       # Home page; composes all sections; main#main
│   │   ├── not-found.tsx  # Custom 404
│   │   ├── robots.ts      # robots.txt (SEO)
│   │   └── sitemap.ts     # sitemap.xml (SEO)
│   ├── components/
│   │   ├── index.ts       # Barrel exports
│   │   ├── hero/          # Hero section + USP row
│   │   │   ├── Hero.tsx
│   │   │   ├── HeroLabel.tsx
│   │   │   ├── HeroTitle.tsx
│   │   │   ├── HeroSubtitle.tsx
│   │   │   ├── HeroUSPRow.tsx
│   │   │   └── USPItem.tsx
│   │   ├── icons/
│   │   │   └── NavIcons.tsx   # Search, Bag, User, Hamburger SVGs
│   │   ├── TopNoticeBar.tsx
│   │   ├── Navbar.tsx
│   │   ├── SectionSplitImageText.tsx   # 1st intro, 2nd intro sections
│   │   ├── ProductsGrid.tsx            # Core products (1st–4th images)
│   │   ├── AnatomySection.tsx          # Support Your Horse + poster (9) + UN-LOCK+ card
│   │   ├── Testimonials.tsx            # Trusted by trainers (5–7 images)
│   │   ├── CTAFullWidth.tsx            # Race-ready CTA (8.jpg bg)
│   │   ├── Subscription.tsx            # Benefits bar + Subscribe & Save (9 + 91)
│   │   ├── GallerySignup.tsx           # Stay Ahead gallery (11, 133–137) + NewsletterForm
│   │   ├── NewsletterForm.tsx          # Client: signup form + success state
│   │   ├── Footer.tsx                  # Drug-free badge (100), Quick Links, Contact
│   │   ├── ThemeToggle.tsx             # Dark/light toggle
│   │   └── ScrollToTop.tsx             # Client: scroll-to-top button
│   └── __tests__/
│       └── components/     # Jest + RTL tests
├── jest.config.mjs
├── jest.setup.js
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## Component Structure & Logic

### Page composition (`src/app/page.tsx`)

The home page renders sections in order:

1. **TopNoticeBar** – Promo banner (flash icon, “UNLOCK THE PRE-RACE PASTE”, CTA text).
2. **Navbar** – Logo, centered nav links, Search/Bag/User icons; hero-style background; hamburger on mobile.
3. **Hero** – Full-height hero with background image, label, title, subtitle, “Discover” CTA (scrolls to `#uniquely-formulated-for-horse-trainers`).
4. **HeroUSPRow** – Four USP pills (Never Returned, Fast Delivery, 24/7 Support, Certified) centered, straddling hero and next section.
5. **SectionSplitImageText** – Two alternating image/text blocks (“Uniquely formulated…”, “Natural Bleeder Remedy”) using `1st intro.png` and `second intro.jpg`.
6. **ProductsGrid** – “Our Core Products” 4-column grid; products use `1st.png`–`4.png`; first and fourth use zoom/crop; “Shop Now” and carousel arrows.
7. **AnatomySection** – “Support Your Horse”; UN-LOCK+ card (`1st.png`) + poster (`poster.jpg`); left-aligned header.
8. **Testimonials** – “Trusted by trainers”; three cards with `5.jpg`, `6.jpg`, `7.jpg`; profile blocks bottom-aligned.
9. **CTAFullWidth** – Full-width CTA with `8.jpg` background; “Get Started Today!” button.
10. **Subscription** – Benefits bar (Returns, Delivery, Support) + “Subscribe & Save” (9.jpg container, 91.png overlay); no white card.
11. **GallerySignup** – 3×2 square image gallery (11, 133–137), “Stay Ahead of the Pack” form, social links.
12. **Footer** – Drug-free badge (100.png), “Trust in Every Scoop”, Quick Links, Contact us, copyright, Terms, Privacy.
13. **ThemeToggle** – Fixed dark/light toggle.

### Design-driven details

- **Hero**: Label, title, subtitle use Figma typography (Montserrat, Lufga for title); content aligned with navbar logo via `pl-[80px]` and shared `max-w-[1600px]` container.
- **ProductsGrid**: Product images `1st`–`4th`; `imageZoom` for 1st and 4th uses `object-cover` + scale for a larger, cropped look.
- **AnatomySection**: Poster and UN-LOCK+ card height-aligned via `items-stretch`; poster `aspectRatio` 690/518, `rounded-[36px]`.
- **Footer**: Two-column layout (Trust + badge | Quick Links + Contact us); Trust line uses Lufga, 600, 18px; 100.png at 268×232; `object-top` for badge.

### Data and assets

- **Products**: Defined inline in `ProductsGrid` (name, description, price, image path, tags, `imageZoom`).
- **Testimonials**: Inline in `Testimonials` (image, quote, name, title, avatar).
- **Images**: Served from `public/images` and `public/icons`; used via `next/image` with `sizes` for responsiveness.

---

## Design System

### Colors (Tailwind + globals)

| Token | Hex | Usage |
|-------|-----|--------|
| `primary` | `#E31E24` | CTAs, highlights, links |
| `background-light` | `#FFFFFF` | Light mode page background |
| `background-dark` | `#0A0A0A` | Dark mode page background |
| `surface-light` | `#F9FAFB` | Light cards/surfaces |
| `surface-dark` | `#171717` | Dark cards/surfaces |

### Typography

- **Display / headings**: Montserrat (weights 400–900), via `next/font`.
- **Body**: Inter, via `next/font`.
- **Accent**: Lufga (CDN) for hero title and footer “Trust in Every Scoop”.
- Custom utility classes: `.glass-nav`, `.hero-gradient`, `.text-glow`, `.transition-interactive` (see `globals.css`).

### Borders & layout

- Border radius: `0.5rem` default; sections use `rounded-2xl` / `rounded-3xl` / `rounded-[36px]` where specified.
- Containers: `max-w-7xl` or `max-w-[1600px]`, `mx-auto`, responsive padding `px-4 sm:px-6 lg:px-8` (or `lg:px-10` for hero/nav).

---

## Responsive Design

- **Breakpoints**: `sm` 640px, `md` 768px, `lg` 1024px.
- **Patterns**:
  - Grids collapse to single column on mobile (`grid-cols-1 lg:grid-cols-2`, etc.).
  - Nav links hidden on small screens; hamburger and icon group shown.
  - Hero padding and USP row padding adapt by breakpoint.
  - Products grid: 1 col → 2 → 4 across breakpoints.
  - Footer: stacked on mobile; two-column (Trust | Quick Links + Contact) on `lg`.
- **Images**: `next/image` with `sizes` for layout-specific optimization; `object-cover` / `object-contain` as needed.

---

## Animations & Transitions

- **Buttons**: `transition-all duration-200` or `duration-300`; hover `scale-[1.02]`, `hover:bg-primary/90` where applicable; active `scale-[0.98]` on main CTAs.
- **Cards**: Product cards, testimonial cards, gallery tiles use `transition-all duration-300`, `hover:shadow-xl` or `hover:shadow-2xl`, and optional `hover:scale-[1.02]` or `hover:border-*`.
- **Product images**: Zoomed products scale on hover (`group-hover:scale-[1.2]` or `scale-110`); `duration-500` for smooth zoom.
- **SectionSplitImageText**: Image wrappers `rotate-3` / `-rotate-3` with `hover:rotate-0` and `transition-transform duration-500`; CTA arrows `group-hover:translate-x-0.5` with `duration-300`.
- **Gallery**: Tiles `hover:scale-[1.02]`; images `group-hover:scale-105` with `duration-500`.
- **Footer / Gallery links**: `transition-colors duration-200` on hover.
- **ThemeToggle**: `hover:scale-110`, `transition-transform`.
- **Scroll**: `scroll-behavior: smooth` on `html` for in-page anchors (e.g. Hero CTA → Anatomy section).

---

## Testing

- **Setup**: Jest + React Testing Library; `jest.config.mjs` uses `next/jest`; `jest.setup.js` imports `@testing-library/jest-dom`.
- **Run**: `npm test` or `npm run test:watch`.

### Coverage

- **`TopNoticeBar`**: Renders promo text and flash icon; basic structure.
- **`Footer`**: Renders “Trust in Every Scoop”, Quick Links (Shop, About, Bundles, Contact), Contact us (email, address), copyright, Terms, Privacy.
- **`Hero`**: Renders heading, “MICROSECONDS MATTER”, subtitle, Discover CTA linking to `#uniquely-formulated-for-horse-trainers`; uses `<header>`.

`next/image` is mocked by `next/jest`. Tests avoid implementation details and focus on visible content and links.

---

## Code Quality & Best Practices

- **TypeScript**: Strict mode; interfaces for props and data structures.
- **Components**: Functional components; composition over configuration; shared layout and spacing via Tailwind.
- **Barrel exports**: `components/index.ts` re-exports public components for clean imports.
- **Imports**: `@/` path alias for `src/`.
- **Images**: `next/image` with `fill` or `width`/`height`, plus `sizes`, for performance.
- **Accessibility**: Semantic HTML (`header`, `footer`, `nav`, `section`); `aria-label` on icon-only buttons; focus styles via `.transition-interactive:focus-visible`.
- **Documentation**: JSDoc on components; README for setup, structure, and logic.

---

## Evaluation Criteria

| Criterion | How it’s addressed |
|----------|---------------------|
| **Design accuracy** | Layout, spacing, and typography follow the Figma design. Colors use the design system; sections use the specified images (1st intro, 2nd intro, 1–4, 5–7, 8, 9/91, 11/133–137, 100, etc.). |
| **Code quality** | TypeScript, modular components, clear structure, barrel exports, and JSDoc. Consistent patterns for data, layout, and styling. |
| **Responsiveness** | Tailwind breakpoints and responsive utilities; flexible grids and stacking; responsive images and padding. |
| **Creativity** | Consistent transitions and hover states (buttons, cards, gallery, CTAs, links); subtle scale and shadow on interaction; rotated images with hover reset; smooth scroll for anchor links. |

---

## Extras Added

Beyond the assignment requirements, the following were added to improve UX, accessibility, SEO, and deployment:

| Extra | Description |
|-------|-------------|
| **Skip to main content** | Hidden link (visible on focus) at top of page; scrolls to `#main`. Improves keyboard/screen-reader access. |
| **Custom 404** | Branded “Page not found” page (`app/not-found.tsx`) with “Back to home” CTA. |
| **Scroll-to-top button** | Floating button appears after ~400px scroll; smooth scroll to top on click. Positioned above theme toggle. |
| **Newsletter form feedback** | “Stay Ahead” signup prevents default submit, shows “Thanks for subscribing!” plus short confirmation message instead of reload. |
| **Mobile menu** | Hamburger opens a slide-out drawer with nav links and Search/Cart/Account icons. Overlay + close button; `aria-modal`, `aria-expanded`. |
| **Sitemap & robots** | `app/sitemap.ts` and `app/robots.ts` for SEO. Base URL from `NEXT_PUBLIC_SITE_URL` or Vercel deployment URL. |
| **Open Graph & Twitter** | `layout` metadata extended with `openGraph` and `twitter` for better link previews. |
| **Vercel-friendly setup** | `vercel.json`, `.vercelignore`, `engines.node`, README “Deploy on Vercel” section. |

---

## License

This project is for demonstration purposes (e.g. MERN Stack Developer Assignment).

---

Built with **Next.js**, **TypeScript**, and **Tailwind CSS**.
