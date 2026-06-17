# DNS records to recreate at Namecheap

Use this at **STEP 4** of the launch checklist — after `floremarie.com` is in your Namecheap account.

When a domain lands at Namecheap it usually switches to **Namecheap BasicDNS with an empty zone**, which would break email and your site. So as soon as the domain appears in Namecheap: open **Domain → Advanced DNS** and add every record below *before* (or immediately as) the nameservers flip. Then your email keeps working and the site points to Netlify.

> Source: your `floremarie.com DNS.txt` export (2026-06-17). Email = Google Workspace (primary) + a Mailgun/CRM sending subdomain.

---

## A. WEBSITE → Netlify  (these REPLACE your old A records)

Your old A records (`15.197.225.128`, `3.33.251.168`) pointed at Tailor Brands. Delete those and use the exact records Netlify shows in **Site → Domain management → Add a domain**. They're normally:

| Type | Host | Value | TTL |
|---|---|---|---|
| A | `@` | `75.2.60.5` *(confirm in Netlify — this is Netlify's apex IP)* | Automatic |
| CNAME | `www` | `your-site-name.netlify.app.` *(your real Netlify subdomain)* | Automatic |

*(If Netlify shows different values, use theirs — they occasionally change.)*

---

## B. EMAIL — Google Workspace (your info@ mailbox)

In Namecheap, set **Mail Settings = Custom MX**, then:

| Type | Host | Value | Priority | TTL |
|---|---|---|---|---|
| MX | `@` | `smtp.google.com.` | 0 | Automatic |
| TXT | `@` | `v=spf1 include:_spf.google.com ~all` | — | Automatic |
| TXT | `@` | `google-site-verification=EkB6tj2Wd7wrD8ui-4BISLxMSEaPJ1jZJKhGknGpmq4` | — | Automatic |

**Google DKIM:** your export has a DKIM key published on the root (`@`). The cleanest fix after the move is to re-authenticate DKIM from the **Google Admin console → Apps → Google Workspace → Gmail → Authenticate email** (it gives you the correct `google._domainkey` record). If you'd rather just copy what works today, add this exactly:

| Type | Host | Value | TTL |
|---|---|---|---|
| TXT | `@` | `v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAo+f6LQfQLh2/pZMYpWypl5CdZY2aA6yUFQxw8yVmB04+WbgY2+OmZlVM7YPIw2c/E//Eye6rGkaWrRxrsx4cvISZZWrUqpXIkE7Q2mZNnKmiQn2XybpQqCv5EpTMA2/adbQzj0sfkyYUJCjSGVcqjjEa82hyrjshNaBMeEN7WHyB8Xqkyt6e8Fhzq75CzJdMSL0JqcmLPRU9jtSV389k3FAh29IkThTSoaJcdIZM1uCaB2x44jQpG2Xzg4cTeEZ5a9/ifyWzE/tS2+4SZIIkExi0mjEov9WBnks9K/IoMnAiEXtQW56UrLdD/EQNwsCLUrnvsnVC0YW+KVxj70oiHwIDAQAB` | Automatic |

*(That key is one continuous string — paste it with no spaces or line breaks.)*

---

## C. EMAIL — sending subdomain `mail.floremarie.com` (Mailgun + CRM)

| Type | Host | Value | Priority | TTL |
|---|---|---|---|---|
| MX | `mail` | `mxa.mailgun.org.` | 0 | Automatic |
| MX | `mail` | `mxb.mailgun.org.` | 0 | Automatic |
| TXT | `mail` | `v=spf1 include:spf.leadconnectorhq.com include:mailgun.org ~all` | — | Automatic |
| TXT | `mx._domainkey.mail` | `k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDc3WlQKOx+rClEJy53x0WjT76zTKFbMgdSRLFESqzhlGZH0XRcTeRSugOo+JOe5Emk/6GCUTx4MZ9A+WT7U3AKD7QJErz8Hr48GwHK/Q3sXYlDsvZKF0Ud5ph6Vo/8R7X2nsleQdPGlWzLiR2BgX2PpYFos8LJr7hCTBzb5oTBYwIDAQAB` | — | Automatic |
| CNAME | `email.mail` | `mailgun.org.` | — | Automatic |

---

## D. DMARC — fix a small problem while you're here

Your export has **two `_dmarc` records**, which conflict (mail providers ignore DMARC when there are duplicates). Add **only one**. Safe choice during migration:

| Type | Host | Value | TTL |
|---|---|---|---|
| TXT | `_dmarc` | `v=DMARC1; p=none;` | Automatic |

*(You can tighten to `p=quarantine` later once everything is confirmed working. The old `rua=...@onsecureserver.net` was GoDaddy's reporting address and isn't needed.)*

---

## E. Do NOT recreate these

- `_domainconnect` CNAME — that's a GoDaddy-only helper; skip it.
- `NS` and `SOA` records — Namecheap manages these automatically.

---

## Final check after records are in (allow up to a few hours to propagate)

- Send yourself a test email to `info@floremarie.com` and send one out — confirm both work.
- Visit `https://floremarie.com` — should load the Netlify site with a valid padlock (SSL).
- Confirm `https://floremarie.com/llms.txt`, `/sitemap.xml`, `/robots.txt` load.
