# Deploying the FloreMarie static site

This folder is a complete, self-contained website. Every page is plain HTML/CSS/JS — it works on any static host. Below: the honest situation with Tailor Brands, then the recommended way to deploy so your AEO/GEO files actually work.

---

## Important: Tailor Brands can't host this as-is

Tailor Brands is a **closed template builder**, not a file host. You cannot upload `index.html`, `services.html`, `styles.css`, etc. as your real pages, and — critically — you cannot place `robots.txt`, `sitemap.xml`, or `llms.txt` at your domain root. Those root files are exactly what AI answer engines and search crawlers look for, so hosting on Tailor Brands defeats the purpose of this build.

**Two realistic choices:**

- **Best (recommended): host the static files on a free static host and point your domain at it.** Full control of URLs and the AEO/GEO root files. Steps below (Option A / B).
- **Partial: stay on Tailor Brands and paste the JSON-LD schema into an HTML/Code widget.** You keep your current site but lose the multi-page structure and the `llms.txt` / `sitemap.xml` advantages. Steps in Option C.

---

## Option A — Netlify (easiest, free, ~5 minutes)

1. Go to **app.netlify.com** and sign up (free).
2. On the dashboard, find **"Add new site" → "Deploy manually"** (or just drag the folder onto the dotted "Sites" drop zone).
3. **Drag this entire `static-site` folder** onto the drop zone. Netlify uploads it and gives you a live URL like `your-site-name.netlify.app` within seconds.
4. Check the live URL — all 5 pages, `/llms.txt`, `/sitemap.xml`, `/robots.txt` will resolve.
5. **Connect your domain:** Site configuration → Domain management → Add a domain → enter `floremarie.com`. Netlify shows you the DNS records to set. You set those records wherever your domain is registered (this may be Tailor Brands if you bought the domain through them — see "Pointing your domain" below). SSL is automatic and free.

To update later: drag the folder again (or set up the Netlify "Drop" page). Done.

---

## Option B — Cloudflare Pages (free, also great)

1. Go to **dash.cloudflare.com** → Workers & Pages → Create → Pages → **"Upload assets."**
2. Upload the contents of this `static-site` folder.
3. Cloudflare gives you a `*.pages.dev` URL. Add your custom domain under the project's **Custom domains** tab.

(Vercel works the same way via "Add New → Project → deploy a static folder.")

---

## Option C — Stay on Tailor Brands (partial AEO/GEO only)

You keep your Tailor Brands site and just inject the structured data so AI engines understand your pages better. You will NOT get `llms.txt` or a clean sitemap this way.

1. Switch to the **Advanced Website Builder** (the Automated builder has fewer code options).
2. Add an **HTML/Code widget** to your homepage (and ideally each page).
3. Open `index.html` from this folder in a text editor, copy the entire `<script type="application/ld+json">…</script>` block from the `<head>`, and paste it into the HTML/Code widget. Do the same with the matching schema block from `work.html` (the FAQ schema) on your Work/Contact page.
4. Save and publish.
5. In your Tailor Brands page settings, set each page's **SEO title and meta description** to match the `<title>` and `<meta name="description">` values in the corresponding file here.

This helps, but Option A/B is strongly preferred for the goal you described.

---

## Pointing your domain (floremarie.com)

Find out where your domain's DNS is managed (often the same company you bought it from — could be Tailor Brands, GoDaddy, Namecheap, etc.):

- If you host on Netlify/Cloudflare/Vercel, that platform gives you either **nameservers** or **A / CNAME records**.
- Log in to your domain registrar's DNS settings and enter those records.
- Propagation usually takes minutes to a few hours. SSL (the padlock) is issued automatically by all three hosts.

If your domain is locked inside Tailor Brands and they won't let you point it elsewhere, you can either transfer the domain to a standard registrar (e.g. Namecheap) or buy/point a fresh domain at your static host.

---

## After you go live (do these for AEO/GEO)

1. **Google Search Console** (search.google.com/search-console): add your property, then submit `https://floremarie.com/sitemap.xml`.
2. **Bing Webmaster Tools**: same — add site, submit sitemap.
3. **Rich Results Test** (search.google.com/test/rich-results): paste your homepage URL and confirm the Organization / Person / FAQ structured data validates with no errors.
4. Confirm these all load in a browser:
   - `https://floremarie.com/llms.txt`
   - `https://floremarie.com/sitemap.xml`
   - `https://floremarie.com/robots.txt`

---

## The contact form

The form on `contact.html` currently uses `mailto:info@floremarie.com` — it opens the visitor's email app. That works with no backend but is clunky and unreliable.

**Recommended upgrade (free):** create a form endpoint at **formspree.io**, then in `contact.html` change:

```html
<form action="mailto:info@floremarie.com" method="post" enctype="text/plain">
```

to:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

Submissions then arrive in your inbox reliably, with spam filtering. (Tell me your Formspree ID and I'll wire it in.)

---

## File reference

| File | What it is |
|------|-----------|
| `index.html` | Home |
| `services.html` | All 10 services in full |
| `speaking.html` | Talks, formats, engagements, audiences |
| `work.html` | Three engagement tiers + FAQ |
| `contact.html` | Contact details + form |
| `styles.css` | All styling (brand system) |
| `site.js` | Scroll fade-in (optional enhancement) |
| `llms.txt` | AI-engine summary — must sit at domain root |
| `sitemap.xml` | Crawl map — must sit at domain root |
| `robots.txt` | Crawler rules — must sit at domain root |
