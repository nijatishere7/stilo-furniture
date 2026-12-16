# Stilo

Responsive furniture store landing page with popular products, customer testimonials and a blog section.

## Project Overview

**Stilo** is a front-end website for a modern furniture brand. Visitors move from a hero banner through service highlights, a product grid with favorites, a testimonial slider and recent blog posts to a newsletter sign-up.

This project was designed and developed end-to-end, including the page layout, reusable React components, the content data file and the responsive styling.

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS v3
- Swiper
- Lucide React

### Hosting
- Vercel

## How It Works

1. All content (features, products, blog posts, footer links) lives in `src/constant/data.js` and is rendered by small components.
2. The header switches to a solid background once the page is scrolled.
3. Product cards keep their own favorite state, and testimonials run in a Swiper slider.

## Platform Features

### Store Sections
- Hero banner
- "Why Choose Us" highlights: fast shipping, easy shopping, 24/7 support, hassle-free returns
- Popular products grid (sofas, tables, chairs, lamps) with a favorite toggle
- Testimonials slider
- Recent blog posts and newsletter form

### Layout
- Sticky header that changes on scroll, with a mobile menu
- Reusable `Button`, `Link`, `ProductCard` and `BlogCard` components
- Responsive grid from mobile to desktop

## Main Pages

### Home (single page)
- Header → Hero → Why Choose Us → Popular Products → Testimonials → Blog → Newsletter → Footer

## Quick Start

Requires **Node.js 20+**.

```powershell
npm install
npm run dev              # http://localhost:5173
```

## Author

**Nijat Allahverdiyev** — Full Stack Developer
