# Ace Bear Security

Public website for **Ace Bear Security** — trading name of **Ace Bear Group (Pty) Ltd**,
a Black-owned South African VIP close protection company (with a K9 unit) based in Carletonville, Gauteng.

- CIPC registration: `2026 / 249509 / 07`
- PSIRA registration: `No. 3033383`
- Director: Nick Manyike

The site is a plain, fast, hand-built static website: semantic HTML, one CSS file and
one small JavaScript file. No framework, no build step, no database — so it can be
hosted anywhere static files can be served (GitHub Pages, Netlify, Cloudflare Pages,
or ordinary cPanel hosting) and edited by opening the files.

**Design note:** the palette and type are drawn from the logo — deep navy `#0f233c`,
warm paper, restrained brass, Cormorant Garamond display type with Libre Franklin text.
The intention is an editorial, consultancy feel rather than a template look.

---

## Before go-live — the owner's checklist

These items need confirmed details from the business. Each is marked with an
`OWNER:` comment in the code so it can be found with a quick search.

| # | Item | Where to change |
|---|------|-----------------|
| 1 | **Domain — confirmed: `absecurity.co.za` (GoDaddy)** | Canonical, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml`, the enquiry email and the `CNAME` file were all updated to `absecurity.co.za` on 22 Dec 2026. DNS steps for GoDaddy are under "Putting it live" below. |
| 2 | **Email address — still to create (TBC)** | The form is addressed to the placeholder `enquiries@absecurity.co.za`. Create that mailbox (or a forwarding rule to a mailbox you read) in GoDaddy under Email, then it works for real. The address appears in the Contact section & footer of `index.html`, **and** `CONTACT_EMAIL` at the top of `js/main.js` — keep both the same. |
| 3 | **Phone / WhatsApp number — not yet (owner confirmed)** | No number is published yet, by design. The site says "include your number in the form and we will call you back". Add the number in the Contact section of `index.html` (marked `OWNER:`) when the line is ready. |
| 4 | **Connect the enquiry form properly** | See "Enquiry form" below. Out of the box it opens the visitor's email app addressed to the business. |
| 5 | **Replace the duty photographs with your own** | The About gallery currently shows three personnel frames from news coverage of amaZulu royal ceremonies (see credits below) so visitors can *see* security personnel on duty — suited detail, palace entourage, amabutho guard of honour. They are placeholders showing the form of the work, **not** Ace Bear personnel or clients. Replace each file in `assets/img/` (same filenames) with Ace Bear's own assignment photographs — taken with the permission of the royal household / venue — as they become available. |
| 6 | **Check every factual claim** | Services (now centred on private VIP close protection at presidential-unit standard, plus K9 dog teams — kings/traditional leaders are one example clientele, not the only one), coverage area, hours and the "armed duties" wording are written conservatively. K9 scope was confirmed by the owner (22 Dec 2026): the dogs are a visible deterrent — Rottweilers and German Shepherds, handler-led. Edit anything that does not match how the business actually operates. |

### Privacy — deliberately not on the website

The company documents supplied contain personal information that a public website
must **not** carry: the director's ID number, tax number and home street address.
None of these appear anywhere in this repository's published files. Keep it that way —
publish only the company registration number, PSIRA number, trading name and town,
which is all a client needs to verify the business.

---

## Enquiry form

`js/main.js` contains two clearly marked settings at the top:

- `CONTACT_EMAIL` — where enquiries are addressed.
- `FORM_ENDPOINT` — optional. Leave it blank and submitting the form opens the
  visitor's email app with the enquiry pre-written (works on any host, nothing to
  maintain). To receive enquiries silently instead:

  1. Create a free form at [formspree.io](https://formspree.io) (or Netlify Forms /
     your host's equivalent) and give it the site's domain/email.
  2. Paste the endpoint URL into `FORM_ENDPOINT`.
  3. The form then POSTs to that endpoint and shows a thank-you message on the page.
     If the endpoint ever fails, the code falls back to the email-app method so an
     enquiry is never silently lost.

Nothing about the design changes when you switch — it is a one-line setting.

---

## Putting it live

### Option A — GitHub Pages + GoDaddy DNS (free) — the chosen route

The domain is **absecurity.co.za**, registered at GoDaddy. The site is hosted free
on GitHub Pages; GoDaddy only holds the domain and its DNS records. Do **not** buy
GoDaddy WordPress/hosting plans for this — the site is already built.

**Step 1 — GitHub (repo owner, ~1 minute):**
1. Repo **Settings → Pages → Build and deployment → Deploy from a branch**,
   choose `main` and `/ (root)`, Save.
2. In the same **Settings → Pages** screen, **Custom domain**: enter
   `absecurity.co.za`, Save. (A `CNAME` file containing the domain is already in
   this repo.) GitHub may show a DNS-check warning until Step 2 propagates — that
   is expected; re-check after DNS saves.

**Step 2 — GoDaddy DNS (domain control panel → `absecurity.co.za` → DNS / Manage DNS):**
1. **Delete every existing `A` record with Name `@`** (these are GoDaddy's parking /
   "Coming Soon" addresses — leaving any of them can keep the placeholder page alive).
2. **Add four `A` records**, Name `@`, TTL 1 hour:
   `185.199.108.153` · `185.199.109.153` · `185.199.110.153` · `185.199.111.153`
3. **`www` record:** edit the existing `CNAME` named `www` (or add one) → Value
   `6ixtyn9-sudo.github.io`, TTL 1 hour.
4. **Leave `MX` and `TXT` records alone** — they belong to email / verification.
   Optional but recommended, add four `AAAA` records Name `@`:
   `2606:50c0:8000::153` · `2606:50c0:8001::153` · `2606:50c0:8002::153` · `2606:50c0:8003::153`
5. Save. Propagation usually takes minutes, sometimes a few hours.

**Step 3 — HTTPS:** once GitHub's DNS check passes it provisions a certificate
automatically (minutes to a few hours). Then tick **Enforce HTTPS** in
Settings → Pages. `www.absecurity.co.za` redirects to the apex automatically.

Without Step 1 the site is live at `https://6ixtyn9-sudo.github.io/Ace-Bear-Security/`
once Pages is on; with both steps it answers at `https://absecurity.co.za/`.

### Option B — Any static host / cPanel

Upload the contents of this folder (everything except `.git/`) to the domain's
`public_html`. Nothing needs to be installed or compiled.

### After the domain is live

1. Confirm absecurity.co.za loads the site (not GoDaddy's Coming Soon page), then
   tick **Enforce HTTPS** once GitHub offers it.
2. Submit `https://absecurity.co.za/sitemap.xml` in Google Search Console and request
   indexing of the homepage.
3. Share the site with the short link, and check the preview when shared on
   WhatsApp/Facebook — it should show the navy bear banner (`assets/img/og-image.jpg`).

---

## Editing the site

| File | What it controls |
|------|------------------|
| `index.html` | All text, sections, services, FAQ, contact details, SEO/social tags |
| `css/styles.css` | Colours, type, layout. Brand colours are CSS variables at the top (`--navy`, `--paper`, `--gold`…) |
| `js/main.js` | Mobile menu, FAQ accordion, scroll reveal, enquiry form. Page also works with JS switched off |
| `assets/logo/` | Logo files in both colour versions, the bear mark, favicons. `ace-bear-original.jpg` (in `assets/brand/`) is the untouched uploaded artwork |
| `assets/img/` | `personnel-1-suited-detail.jpg`, `personnel-2-palace-detail.jpg`, `personnel-3-amabutho-escort.jpg` (About gallery — placeholder duty frames, see credits), `og-image.jpg` (social sharing image: bear emblem on navy) |
| `404.html` | The "page not found" page |
| `robots.txt`, `sitemap.xml`, `humans.txt` | Search-engine and housekeeping files |

To change the logo later: replace `assets/brand/ace-bear-original.jpg` with the new
artwork on white, re-run the transparency conversion (white → transparent, navy kept,
gold eye kept), and drop the results over the PNGs in `assets/logo/` using the same
filenames. Layout and colours in `css/styles.css` use the navy `#0f233c` sampled from
the current logo — update `--navy` there if the brand colour ever changes.

### Adding a service or a page section

Services are repeating blocks in `index.html` (search `class="service reveal"`) —
copy one block, change the number (`S.5`), title, description, bullet list and the
`data-enquire` text, and add a matching `<option>` in the form's service dropdown.
New sections follow the same pattern (`section-head` with an index number, then content).

---

## Local preview

No tooling required — any static server works, for example:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

---

## Photography credits & rights — read before publishing commercially

The three About-gallery frames are published news photographs of real amaZulu royal
ceremonies, used to show Ace Bear's intended form of duty (suited close-protection
detail, palace entourage security, amabutho guard of honour):

| File | Subject | Source |
|------|---------|--------|
| `personnel-1-suited-detail.jpg` | King Misuzulu kaZwelithini with President Cyril Ramaphosa, suited security officers on the flank | Daily Sun / SNL24, "King Misuzulu seeks urgent help after bodyguard reduction" (Feb 2025) — snl24.com |
| `personnel-2-palace-detail.jpg` | The King in feathered regalia with spear; suited security personnel close behind | IOL / African News Agency (ANA), photo Bongani Mbatha — "Security beefed up around Zulu royal family members" (Jan 2023) |
| `personnel-3-amabutho-escort.jpg` | The King centred, flanked by amabutho regiments with shields and spears, KwaKhangelamankengane Royal Palace, Nongoma | Associated Press (AP), Aug 2022 coronation coverage |

**Before commercial publication:** news photographs are copyrighted, and the people
pictured are real and identifiable. Commercial use needs the rights holder's licence
— and must never imply the King, the President, or any royal household is an Ace Bear
client or endorser unless that is true and permission has been given. The planned
end-state is Ace Bear's own assignment photography (with household/venue permission)
replacing these files under the same filenames.

---

*Ace Bear Security · Ace Bear Group (Pty) Ltd · CIPC 2026/249509/07 · PSIRA No. 3033383 · Carletonville, Gauteng*
