# Piel De Kimora — Skincare Site Mockup

A front-end mockup for **Piel De Kimora**, a clean botanical skincare
line. Built with Next.js (App Router) and Tailwind CSS. This is a
**sample/demo site**: there is no database, no real cart, no payments,
and no backend — all product data lives in `lib/products.js`, and all
imagery is rendered as styled placeholder blocks (via
`components/PlaceholderImage.js`) so the whole site works out of the
box without any real photography.

## Pages

- `/` — Home: hero, bestsellers, brand story teaser, ingredient
  highlights, testimonials, Instagram-style gallery, newsletter
- `/shop` — Full product grid with category filtering and sorting
- `/shop/[slug]` — Product detail page (gallery, description, key
  ingredients, related products)
- `/about` — Brand story, values, timeline
- `/ingredients` — Key actives explained
- `/contact` — Contact form (static/demo) + FAQ

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Replacing Placeholders

- **Product data**: edit `lib/products.js`
- **Images**: swap out `<PlaceholderImage />` usages for real
  `next/image` components once you have photography
- **Copy**: all page copy lives directly in each `app/**/page.js` file

## Deploying on Vercel

This project has no environment variables or database dependencies —
push to a Git repo and import it into [Vercel](https://vercel.com/new)
for a zero-config deploy.
