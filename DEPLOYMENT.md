# PROBAL Store — Production Deployment Guide (Vercel)

This project currently runs as an Express app on Node with SQLite (better-sqlite3).
That architecture is **not compatible with Vercel**: better-sqlite3 is a native
module and will not load in Vercel's serverless Node.js runtime, and SQLite
files do not persist on Vercel's filesystem.

The steps below describe the required migration to deploy on Vercel. They have
not been executed (no Vercel credentials are available in this environment).

## 0. Prerequisites

1. A Vercel account (free tier is enough).
2. A PostgreSQL database (e.g., Vercel Postgres, Neon, or Supabase).
3. Node.js 20+ and npm.
4. The `vercel` CLI (install with `npm install -g vercel`) or use the Vercel dashboard.

## 1. Database migration (SQLite → PostgreSQL)

Create the schema in PostgreSQL using the SQL below (adapted from `server/db.js`).

```sql
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin','editor','fulfillment')) DEFAULT 'admin',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  parent_id TEXT REFERENCES categories(id) ON DELETE RESTRICT,
  kind TEXT NOT NULL CHECK(kind IN ('group','subcategory')),
  name_ar TEXT NOT NULL,
  name_fr TEXT NOT NULL,
  name_en TEXT NOT NULL,
  image TEXT NOT NULL DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  key TEXT NOT NULL,
  name_ar TEXT NOT NULL DEFAULT '', name_fr TEXT NOT NULL DEFAULT '', name_en TEXT NOT NULL DEFAULT '',
  description_ar TEXT NOT NULL DEFAULT '', description_fr TEXT NOT NULL DEFAULT '', description_en TEXT NOT NULL DEFAULT '',
  category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  type_key TEXT NOT NULL DEFAULT '',
  price INTEGER NOT NULL CHECK(price >= 0),
  discount_price INTEGER CHECK(discount_price IS NULL OR (discount_price >= 0 AND discount_price <= price)),
  promo_start TEXT NOT NULL DEFAULT '', promo_end TEXT NOT NULL DEFAULT '', promo_enabled INTEGER NOT NULL DEFAULT 0,
  images_json TEXT NOT NULL DEFAULT '[]', sizes_json TEXT NOT NULL DEFAULT '[]', colors_json TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL CHECK(status IN ('active','inactive')) DEFAULT 'active',
  featured INTEGER NOT NULL DEFAULT 0, is_new INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS inventory (
  id TEXT PRIMARY KEY, product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size TEXT NOT NULL, color TEXT NOT NULL, on_hand INTEGER NOT NULL CHECK(on_hand >= 0),
  reserved INTEGER NOT NULL DEFAULT 0 CHECK(reserved >= 0), updated_at TEXT NOT NULL,
  UNIQUE(product_id, size, color)
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY, customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL DEFAULT '', city TEXT NOT NULL, address TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'ar', subtotal INTEGER NOT NULL, shipping_fee INTEGER NOT NULL,
  total INTEGER NOT NULL, status TEXT NOT NULL CHECK(status IN ('new','pending','confirmed','preparing','shipped','delivered','cancelled')) DEFAULT 'new',
  whatsapp_message TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT, order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE RESTRICT, product_name TEXT NOT NULL,
  size TEXT NOT NULL, color TEXT NOT NULL, unit_price INTEGER NOT NULL, quantity INTEGER NOT NULL CHECK(quantity > 0),
  line_total INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY CHECK(id=1), payload_json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS cms (id INTEGER PRIMARY KEY CHECK(id=1), payload_json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT, admin_id INTEGER REFERENCES admins(id) ON DELETE SET NULL,
  action TEXT NOT NULL, entity TEXT NOT NULL, entity_id TEXT NOT NULL DEFAULT '', details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  sid TEXT PRIMARY KEY, sess TEXT NOT NULL, expires INTEGER NOT NULL
);
```

Then replace the SQLite-specific `db.js` layer with a PostgreSQL adapter using the
`pg` package. All prepared statements in `server/index.js` and `server/db.js`
must be converted to parameterized queries (`?`/placeholders) or use a
query-builder. The row shapes used by the API (products, categories, orders,
inventory, settings, cms) must be preserved.

## 2. Persistent image storage

Uploaded product/category images are written to `assets/uploads` on disk.
On Vercel the filesystem is read-only (except `/tmp`, which is ephemeral).
Use one of:

- **Vercel Blob** (`@vercel/blob`): upload via an API route, store the
  public URL in `settings`/`products.images_json`/`categories.image`.
- **External storage (S3, Cloudinary, etc.)**: upload via the admin upload
  endpoint and store the URL.

The validation logic (JPEG/PNG/WebP, 5 MB, max 8 files) must be kept.

## 3. Session store

The SQLite session store must be replaced with a PostgreSQL-backed store or a
managed store (e.g., `connect-session-knex` with PostgreSQL, or Vercel's
`@vercel/postgres`-backed store). Set `PROBAL_SESSION_SECRET` in the Vercel
project environment.

## 4. Environment variables (Vercel project settings)

```
DATABASE_URL=postgres://user:password@host:5432/dbname
PROBAL_SESSION_SECRET=<random-long-secret>
PROBAL_ADMIN_USERNAME=admin
PROBAL_ADMIN_PASSWORD=<14+ char password>
```

Local development can use `.env.example` (copy to `.env`) or the current
`PROBAL_DATA_DIR`/`PROBAL_SESSION_SECRET`/`PORT` variables.

## 5. Vercel configuration

The repository already contains a `vercel.json` that rewrites static
assets/pages and `/api/*`, `/admin/*` to the serverless function in
`api/index.js`. After the database migration, `api/index.js` should export
the Express app:

```js
const app = require("../server/index.js");
module.exports = app;
```

(Currently `api/index.js` is a placeholder because the SQLite adapter does
not run on Vercel.)

## 6. Deploy

```bash
npm i -g vercel
vercel login
vercel --prod
```

Or use the Vercel dashboard: import the project, confirm the build, and
deploy.

## 7. Post-deployment verification checklist

- `GET /health` returns `{"ok":true}`.
- Public pages (/, /men.html, /women.html, /kids.html, /cart.html,
  /contact.html, /about.html) load.
- Admin login works (username/password, session cookie, CSRF token).
- Admin can list products, categories, inventory, orders, settings, activity.
- Customer journey: browse → add to cart → checkout → order created →
  WhatsApp confirmation URL generated.
- Stock is reserved on order creation and released on cancel/confirm.
- `/robots.txt` and `/sitemap.xml` return 200.
- Images uploaded through the admin upload endpoint are served (via Blob or
  external URLs).

## 8. Local regression check (before and after migration)

Run the integration test at any time:

```bash
node --test
```

All existing functionality must keep passing.