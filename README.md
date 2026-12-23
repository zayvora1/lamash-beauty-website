# LaMash Beauty & Aesthetics — Premium Demo Website

Deploy-ready static site for Cloudflare Pages.

## Facts used
- Pretoria: 296 Francis Bars Street, PRIME Towers, Office 608
- WhatsApp: +27 65 802 9149
- Services: Acrylic Nail Set, Gel Overlay, Cluster Lashes
- Public rating: 4.5/5
- Booking policy: R100 booking fee (from public booking page)
- Prices: sample-labelled until client confirms real prices

## Deploy (Cloudflare Pages)
1. Push this folder to GitHub repo `lamash-beauty-website` (owner: zayvora1).
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → select repo.
3. Framework preset: None. Build command: (empty). Output directory: `/`
4. Deploy. Public link will be `https://lamash-beauty-website.pages.dev` (or similar).

## Neon database
Run `db/schema.sql` in the Neon SQL editor of a new Neon project named `lamash-beauty`.
Then in Cloudflare Pages → Settings → Variables and Secrets, add encrypted secret:
- `DATABASE_URL` = Neon pooled connection string (never commit it to GitHub)

`functions/api/bookings.js` reads `DATABASE_URL` from Cloudflare secrets and inserts
booking requests into Neon over its HTTP SQL endpoint. Without the secret it returns
503 and the site keeps using WhatsApp booking, so the demo never breaks.
