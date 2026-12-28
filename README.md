# Rojan Man Sthapit — CV & Portfolio (`rojansthapit.com.np`)

A fast, zero-build, Bento-grid personal CV and portfolio website designed for **GitHub** + **Cloudflare Pages**.

## Features
- Responsive Bento-grid layout (4-col desktop, 2-col tablet, 1-col mobile)
- Light / Dark mode toggle (remembers preference)
- Print / Save as PDF friendly (`@media print` layout)
- Live Kathmandu (`Asia/Kathmandu`) local time + OpenStreetMap pin
- One-click Copy for email & phone with toast notification
- SEO meta tags, Open Graph tags, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`
- Cloudflare Pages security & cache headers (`_headers`)

## Quick Deploy: GitHub → Cloudflare Pages

### 1. Push to GitHub
Create a new repository on GitHub under your account (`https://github.com/RojanSthapit`), e.g. `rojansthapit-cv`.

Then run from this folder:
```powershell
git init
git add .
git commit -m "Initial Bento-grid CV website"
git branch -M main
git remote add origin https://github.com/RojanSthapit/rojansthapit-cv.git
git push -u origin main
```

### 2. Deploy on Cloudflare Pages
1. Go to the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `RojanSthapit/rojansthapit-cv`.
3. Build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Click **Save and Deploy**. You'll get a `*.pages.dev` preview URL immediately.

### 3. Connect `rojansthapit.com.np`
1. In your Cloudflare Pages project, open **Custom domains** → **Set up a custom domain**.
2. Enter `rojansthapit.com.np` (and optionally `www.rojansthapit.com.np`).
3. If `rojansthapit.com.np` is already managed on Cloudflare DNS, Cloudflare adds the records automatically.
   - If it is still pointing elsewhere, add `rojansthapit.com.np` to Cloudflare as a site, copy the two Cloudflare nameservers, and update them in your `.com.np` portal (`register.com.np`).
4. Every future `git push` to `main` automatically redeploys your site.

## Local Preview
Open `index.html` directly in your browser, or run:
```powershell
npx serve .
```

## Customization
- Edit text, bio, skills, certifications, and project highlights directly in `index.html`.
- To use a profile photo instead of the `RS` monogram, replace `<div class="avatar">RS</div>` with an `<img class="avatar" src="avatar.jpg" alt="Rojan Man Sthapit" style="object-fit: cover;" />`.
