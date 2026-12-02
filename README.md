# Jambo Ordering System — two separate web apps

## Apps
- Customer app: `customer/index.html`
- Admin panel: `admin/index.html`
- Shared styling: `assets/style.css`
- Jambo logo: `assets/jambo-logo.png` (if supplied)

## Important current build status
This package is a polished **front-end starter/prototype**, not yet a live multi-user ordering system.
The current customer and admin pages use browser `localStorage` for a same-browser demonstration. They do NOT send orders between different phones/computers. The demo admin login is `admin` / `admin123` and is NOT secure. Do not publish this demo login for real company use.

For real cross-device orders, receipt delivery, customer notifications and secure admin access:
1. Create a Supabase project.
2. Run `supabase-schema.sql` in Supabase SQL Editor.
3. Configure Supabase Auth for customers and admin.
4. Add secure Row Level Security policies for customer-owned records and an admin role.
5. Connect both apps to the same Supabase project. Put only the Supabase anon/public key in frontend config; never expose the service_role key.
6. Implement the Supabase client calls and realtime subscriptions before production.

## GitHub Pages
You can host the static front-end on GitHub Pages, but GitHub Pages is only hosting. It does not provide a database, secure admin authentication, or cross-device messaging. Supabase (or another backend) is required.

## Run locally
Open `customer/index.html` and `admin/index.html` in a browser. For a local web server, use VS Code Live Server or Python's simple HTTP server.

## Product catalogue
The customer catalogue has been refreshed against Jambo Group public product pages and catalogue. Published pack sizes are shown only where the company states them. Prices, carton quantities, current stock and some variants are not published and must be confirmed by Jambo sales/admin before being offered as final. Do not treat placeholder listings as an official catalogue.
