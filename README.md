# Raghu Works — Portfolio

**Websites & web apps for startups and SaaS founders.**

This is the portfolio site for **Avinash Reddy**, the designer and developer behind **Raghu Works**. It presents services, live projects, pricing and a project enquiry form.

Live site: [raghu-works.vercel.app](https://raghu-works.vercel.app/)

## What's inside

- Editorial, responsive single-page portfolio
- SaaS-focused positioning and service pages
- Live project showcase with real screenshots
- Pricing packages and FAQ
- Working enquiry form (Formspree) with spam honeypot
- Accessible mobile navigation, skip link and reduced-motion support
- SEO basics: meta tags, Open Graph, Twitter card, canonical, sitemap, robots.txt, JSON-LD
- Custom 404 page and brand favicon

## Structure

```text
raghu-works/
├── index.html            Main portfolio page
├── style.css             All site styles
├── script.js             Navigation, reveals, FAQ, form handling
├── 404.html              Custom not-found page
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── favicon.svg
│   ├── og-image.png      Social share image (1200×630)
│   ├── og-source.html    Source used to generate the share image
│   ├── brew-and-bloom.jpg
│   └── aurea-interiors.jpg
└── README.md
```

## Run locally

No build step is required.

1. Clone the repository.
2. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deployment

The site is deployed on **Vercel** from the `main` branch. Pushing to `main` triggers a production deploy.

To use a custom domain, add it in Vercel and update every absolute URL in `index.html` (canonical, Open Graph, JSON-LD), `robots.txt` and `sitemap.xml`.

## Content to review before launch

- **Pricing** — the packages in `index.html` are starting points; adjust the numbers to match your rates.
- **Domain** — `raghu.works` is referenced in the copy and appears available. Update absolute URLs if the domain changes.
- **Email / calendar** — add a direct email address and a booking link to the contact section when available.
- **LinkedIn** — add the profile URL to the About section and JSON-LD `sameAs` array.
- **Testimonials** — add real client quotes once available. Do not publish placeholder testimonials.

## Tech

- HTML5
- CSS3 (custom properties, grid, responsive)
- Vanilla JavaScript
- Google Fonts (DM Sans, Playfair Display)
- Formspree (contact form)
- Vercel (hosting)

## Author

**Avinash Reddy** — Raghu Works

[github.com/avinash-reddy-2005](https://github.com/avinash-reddy-2005)
