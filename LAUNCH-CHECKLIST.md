# FloreMarie — Launch Checklist (Tailor Brands → Namecheap → Netlify)

Work top to bottom. The order matters — it's arranged so your **email never goes down**.

> ⚠️ **Your email is hosted on floremarie.com through Tailor Brands.** Moving the domain or its DNS can break email if the mail records aren't carried over. STEP 0 protects you. Do not skip it.

---

## STEP 0 — Back up your current DNS records (do this FIRST, 10 min)

Before changing anything, record what Tailor Brands currently has, especially the email records.

1. In Tailor Brands, find your **domain / DNS settings** (often: Domains → Manage → DNS / Advanced DNS).
2. **Screenshot or copy every record.** The ones that matter most for email:
   - **MX** records (mail servers) — there are usually 1–5 of these, each with a "priority" number.
   - **TXT** records — especially one starting with `v=spf1` (SPF) and anything mentioning DKIM or DMARC.
   - **CNAME** records related to mail (e.g. `autodiscover`, `webmail`, `mail`, `dkim`).
3. Paste all of that to me (see STEP 2). I'll translate them into the exact records to re-create at Namecheap so email keeps working.

---

## STEP 1 — Get the site LIVE on Netlify now (you're not blocked by the domain)

The site works immediately on a free `*.netlify.app` URL — and so do the AEO/GEO files. Do this first; attach the custom domain later.

**Path A — from your GitHub repo (recommended, auto-deploys on every change):**
1. Netlify → **Add new site → Import an existing project → GitHub** → authorize → pick your `floremarie-website` repo.
2. Build settings: **leave build command empty**, **publish directory = `/`** (root). Click **Deploy**.

**Path B — drag and drop (no GitHub):**
1. Netlify → **Add new site → Deploy manually** → drag the **contents** of the `static-site` folder onto the drop zone.

**Then test the live `*.netlify.app` URL — confirm these all load:**
- `/` (home), `/services.html`, `/speaking.html`, `/work.html`, `/contact.html`
- `/llms.txt`
- `/sitemap.xml`
- `/robots.txt`

If those load, your AEO/GEO foundation is working. ✅

---

## STEP 2 — Send me what I need

Reply with:
1. The **email DNS records** you copied in STEP 0 (MX, SPF/TXT, any mail CNAMEs).
2. Your **live netlify.app URL** (so I can confirm everything renders).
3. (Optional) A **Formspree form ID** if you want the contact form to actually deliver email — see STEP 6.

I'll send back the exact record list to enter at Namecheap (email + website pointing), so you copy-paste instead of guessing.

---

## STEP 3 — Transfer the domain Tailor Brands → Namecheap

Requirements: domain must be **older than 60 days** and not transferred in the last 60 days.

**In Tailor Brands:**
1. **Unlock** the domain (turn off "domain lock" / "transfer lock").
2. Turn **WHOIS/privacy protection OFF** temporarily (some transfers stall otherwise).
3. Request the **EPP code** (a.k.a. Authorization code / transfer key). They email it or show it.
4. Make sure the domain's admin email is one you can access.

**In Namecheap:**
5. Go to **Transfers** → enter `floremarie.com` → **Transfer**.
6. Paste the **EPP code** → pay (≈ $12–15; this adds 1 year to your registration, not an extra fee).
7. Watch your inbox for a **transfer-approval email** and approve it. (You can often hit "accept/approve transfer" in Tailor Brands to speed it up.)

⏳ Transfers take **up to ~5–7 days**. Your site (on Netlify) and email keep running the whole time, as long as you don't wipe the DNS records.

---

## STEP 4 — At Namecheap: point the domain at Netlify + keep email alive

Once the domain shows up in your Namecheap dashboard:

1. Open the domain → **Advanced DNS**. Keep DNS managed **here at Namecheap** (do NOT switch to Netlify nameservers — keeping DNS at Namecheap makes preserving email simple).
2. **Re-add your email records** from STEP 0 (MX, SPF/TXT, mail CNAMEs) — I'll give you the exact list.
3. **Point the website at Netlify** by adding the records Netlify shows you under **Site → Domain management → Add a domain → floremarie.com**. Typically:
   - **A record** — Host `@` → Netlify's apex IP (use the exact value Netlify displays).
   - **CNAME record** — Host `www` → `your-site-name.netlify.app`.
4. Back in Netlify, add `floremarie.com` as the **primary domain** and enable the free **HTTPS / SSL** (one click, automatic).

DNS changes propagate in minutes to a few hours.

---

## STEP 5 — Verify your GitHub repo is correct

Open your repo at `github.com/YOUR_USERNAME/floremarie-website` and confirm:

- ✅ `index.html` is at the **repo root** — NOT inside a `static-site/` subfolder. (If it's nested, Netlify won't serve it at `/`.)
- ✅ These files are all present at the root:
  `index.html · services.html · speaking.html · work.html · contact.html · styles.css · site.js · llms.txt · sitemap.xml · robots.txt`
- ✅ Clicking `index.html` shows the HTML you expect.

If `index.html` is nested in a folder, either move the files to the root, or in Netlify set **publish directory** to that folder name.

---

## STEP 6 — Make the contact form actually deliver (optional but recommended)

The form currently uses `mailto:info@floremarie.com` (opens the visitor's email app — clunky). To get real submissions:
1. Sign up free at **formspree.io**, create a form, copy its **form ID** (looks like `xyzabcd`).
2. Send me the ID and I'll wire `contact.html` to it. Submissions then land in your inbox with spam filtering.

---

## STEP 7 — Finish the AEO/GEO setup (after the domain is live)

1. **Google Search Console** (search.google.com/search-console) → add `floremarie.com` → submit `https://floremarie.com/sitemap.xml`.
2. **Bing Webmaster Tools** → add site → submit the same sitemap.
3. **Rich Results Test** (search.google.com/test/rich-results) → paste your homepage → confirm the Organization / Person / FAQ structured data validates with no errors.
4. Confirm `https://floremarie.com/llms.txt`, `/sitemap.xml`, `/robots.txt` all load on the real domain.

---

## STEP 8 — Move Google Workspace billing to Google (later, optional)

Your mailboxes are Google Workspace, currently **billed through Tailor Brands / GoDaddy (reseller)**. Transferring the domain does NOT touch this — email keeps working and you keep paying Tailor Brands until you choose to move it. When you're ready to stop paying Tailor Brands entirely:

1. Sign in at **admin.google.com → Billing → Subscriptions** and confirm it shows a reseller (e.g. "GoDaddy").
2. Ask to move to **direct billing with Google** — Google has a "transfer to direct" / transfer token process. (You request a **transfer token** from the current reseller, then redeem it in the Google Admin console, or contact Google Workspace support to initiate.)
3. Add your own payment method in the Google Admin console.
4. **This does NOT interrupt email** — same mailboxes, same messages, same `MX` records. Only the invoice changes.

> Do this only after the domain transfer and DNS are settled, so you change one thing at a time. Nothing here requires a DNS change.

---

## Quick reference — who does what

| Thing | Where it lives | Job |
|---|---|---|
| `floremarie.com` (the name) | **Namecheap** (after transfer) | Registrar — owns the domain, holds the DNS records |
| Website files | **Netlify** | Host — serves the pages |
| Email mailboxes | **Google Workspace** | Mail — keeps working *if* `MX` records are preserved in DNS |
| Email *billing* (for now) | **Tailor Brands / GoDaddy** (reseller) | Invoice only — move to direct Google billing later (Step 8) |
| Source code | **GitHub** | Version control — pushes auto-deploy to Netlify |
