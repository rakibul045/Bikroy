
# Bikrey Demo (Static)

A static demo of Bikrey — a Daraz-style multi-vendor e-commerce front with:
- Home with categories (Fashion, Electronics, Grocery)
- Product grid (seeded from `products.json`)
- Cart (localStorage)
- Login (mock), Vendor submit (mock), Admin overview (mock)

## Run locally
Just open `index.html` in a browser. For fetch to work locally, use a simple server:
- Python: `python3 -m http.server 8080`
- Node: `npx serve`

Then visit http://localhost:8080

## Deploy to Vercel (no framework needed)
1. Create a new Vercel Project
2. Drag & drop the entire folder contents
3. Build & Output settings: leave defaults (static)
4. Deploy — you’ll get a URL like https://bikrey-demo.vercel.app

## Pages
- `/index.html`
- `/login.html`
- `/vendor.html`
- `/admin.html`
- `/cart.html`

## Notes
This is a static demo. The full version will include:
- Real auth (User/Vendor/Admin)
- Vendor product approvals
- Cart + order + payment gateway (SSLCommerz/bKash)
- Databases (MongoDB) and APIs (Node/Express)
