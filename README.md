# Caleb & Linah — Wedding Invitation (static site)

## Edit details
Open `config.js` — names, date, venues, times, map links, WhatsApp RSVP number. Nothing else needs touching.

## Deploy on Vercel
**Drag & drop:** vercel.com → Add New → Project → upload this folder.
**Or CLI:** `npm i -g vercel` then `vercel --prod` inside this folder.
Framework preset: **Other**. No build command. Output directory: leave blank.

## After deploying
1. In `index.html`, replace `YOUR-DOMAIN.vercel.app` in the `og:image` tag with your real domain (so WhatsApp shows the preview photo), then redeploy.
2. When the church/reception are confirmed, fill them in `config.js` and redeploy.
