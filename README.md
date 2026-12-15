# Olanrewaju Oluwasewamipe Queen — portfolio

Built with [Astro](https://astro.build). Every page is a plain HTML-like file you can edit.

## Where things live

| What | File |
|---|---|
| Page text and sections | `src/pages/<page>.astro` (e.g. `about.astro`, `shelleys.astro`) |
| Homepage | `src/pages/index.astro` |
| Header and menu (all pages) | `src/components/Header.astro` |
| Page titles, descriptions, fonts, favicon, social preview | `src/layouts/Base.astro` + the `title` / `description` at the top of each page |
| Images | `public/` (use them as `/file-name.jpg`) |
| Site address (for the sitemap) | `astro.config.mjs` → `site` |

Each page file has three parts: its styles (`<style is:global>`), its content, and its animations (`<script is:inline>`).
To change wording, edit the text between the tags in the content part.

Note: in page content, a literal `{` or `}` must be written as `&#123;` / `&#125;` (Astro reads braces as code).

## Run it locally

```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the finished site to dist/
```

## Deploy

Push to GitHub, then import the repository in Vercel. Vercel detects Astro automatically; no settings needed.
After connecting a domain, update `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt`.

## Still to do

- Replace the `#book` placeholder on every "Book a call" button with the GoHighLevel calendar link.
