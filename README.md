# 28 Studios

A German-language React and Vite website for 28 Studios, with separate Home, About, Projects, Pricing, and Contact routes.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to validate and build the site.

## Contact form

The Contact page submits JSON with `name`, `email`, `projectType`, and `message` to:

```text
POST https://service.28-studios.com/api/contact
Content-Type: application/json
```

Override the endpoint at build time with `VITE_CONTACT_API_URL` if the Spring server uses a different URL. The Spring service must implement this POST contract and allow credentialed cross-origin requests from `https://28-studios.de`, including the `Content-Type` header and any required cookies.

## Pricing data

Plan names, features, one-time prices, and optional monthly maintenance fees are stored in `src/data/plans.json`. Pricing is served from this local JSON file; the app does not request pricing from the Spring backend.

## Hosting

Vite builds for the domain root, and the site uses hash routes (`/#/about`, `/#/projects`, `/#/pricing`, and `/#/contact`). Deploy the contents of `dist` to GitHub Pages, configure `28-studios.de` as the Pages custom domain, and point its DNS to GitHub Pages.

## Search and fonts

Page titles, descriptions, and keywords are updated per route. The site author and social-sharing defaults are in `index.html`. The page uses Fontdiner Swanky, Kavoon, and Moon Dance from Google Fonts.

The sitemap in `public/sitemap.xml` is copied into the build. After deploying, submit `https://28-studios.de/sitemap.xml` in Google Search Console. It lists the homepage only: the site's hash routes are not separate crawlable URLs for Google. Indexing the other pages separately requires real URLs and hosting that serves them successfully.
