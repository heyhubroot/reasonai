# Reason

Marketing site for **Reason**, a concept AI outbound intelligence product: find the prospects worth pursuing, see why they fit, and turn that into relevant outreach. The page is a product tour. Every section shows the product working, and all the product UI is built in React and CSS (no screenshots).

Next.js 15 (App Router), React 19, TypeScript, plain CSS, framer-motion.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static production build
npm start          # serve the production build
npm run typecheck
npm run icons      # regenerate integration icons from simple-icons
```

Requires Node 18.18+ (Node 22 recommended).

## Layout

- `src/app/layout.tsx`: fonts, nav, footer, motion provider
- `src/app/page.tsx`: the section order
- `src/components/outbound/`: page sections
- `src/components/outbound/product/`: the product UI (app shell, views, scripted hero demo, tour)
- `src/styles/outbound.css`: all page styles, on top of `tokens.css` and `base.css`

Metrics on the page come from one illustrative sample campaign, not customer results. The site is set to `noindex` while it is a concept.

## Deploy

Connect the repo to Netlify or Vercel. Both detect Next.js. `netlify.toml` is included.
