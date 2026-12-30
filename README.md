# PROBAL store

PROBAL is a multilingual clothing storefront and database-backed admin dashboard. It supports Arabic, French, and English, with automatic RTL/LTR layout.

## Run locally

Requires Node.js 20 or newer.

```powershell
npm install
$env:PROBAL_ADMIN_USERNAME = "admin"
$env:PROBAL_ADMIN_PASSWORD = "choose-a-unique-password-of-14-characters-or-more"
npm run create-admin
Remove-Item Env:PROBAL_ADMIN_USERNAME
Remove-Item Env:PROBAL_ADMIN_PASSWORD
npm start
```

Open the storefront at `http://127.0.0.1:8765/` and the sign-in page at `http://127.0.0.1:8765/admin/login`. The store owner can then manage products, categories, prices, stock, orders, WhatsApp templates, translations, content, contact details, shipping and store availability in the dashboard.

The SQLite database is stored in `server/data/store.sqlite`. Set `PROBAL_DATA_DIR` to move it. Admin passwords are hashed; never put passwords in the project files or publish them.

## Store behavior

The first run seeds example products and stock so every dashboard section can be explored. Replace the sample catalogue and review all prices, sizes, colours, images, shipping rules and business contact details before accepting real orders. Uploads are stored in `assets/uploads`.

Customers submit orders from the cart. The server records the order, reserves the requested stock and, when a WhatsApp number is configured, opens a prefilled WhatsApp message. Admins confirm or cancel orders in the dashboard. This project does not process online payments.

## Share a temporary public link

With `cloudflared` installed and the local server running, run:

```powershell
cloudflared tunnel --url http://127.0.0.1:8765
```

Share the `https://…trycloudflare.com` address printed by the command. It is public while the server and tunnel are running; the temporary address changes when the tunnel restarts.

## Verify

```powershell
npm test
```

The integration test uses a temporary database and checks authentication, permissions, CRUD, prices and promotions, uploads, multilingual content, inventory, order transitions, stock reservations and storefront API data.
