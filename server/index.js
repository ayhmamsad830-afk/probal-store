const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const bcrypt = require("bcryptjs");
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const multer = require("multer");
const { rateLimit } = require("express-rate-limit");
const { db, rootDir, dataDir, now, parseJson, readSettings, readCms, readCategories, readProducts, effectivePrice, audit } = require("./db");

const app = express();
const port = Number(process.env.PORT || 8765);
const assetsDir = path.join(rootDir, "assets");
const uploadsDir = path.join(assetsDir, "uploads");
const viewsDir = path.join(__dirname, "views");
fs.mkdirSync(uploadsDir, { recursive: true });
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet({
  contentSecurityPolicy: { directives: {
    defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", "data:", "blob:"], connectSrc: ["'self'"], objectSrc: ["'none'"],
    baseUri: ["'self'"], frameAncestors: ["'none'"], formAction: ["'self'"]
  } }, crossOriginEmbedderPolicy: false
}));
app.use(express.json({ limit: "300kb", strict: true }));

class SQLiteSessionStore extends session.Store {
  constructor() {
    super();
    this.getStmt = db.prepare("SELECT sess,expires FROM sessions WHERE sid=?");
    this.setStmt = db.prepare("INSERT INTO sessions(sid,sess,expires) VALUES(?,?,?) ON CONFLICT(sid) DO UPDATE SET sess=excluded.sess,expires=excluded.expires");
    this.deleteStmt = db.prepare("DELETE FROM sessions WHERE sid=?");
    this.touchStmt = db.prepare("UPDATE sessions SET expires=? WHERE sid=?");
  }
  get(sid, callback) {
    try {
      const row = this.getStmt.get(sid);
      if (!row) return callback(null, null);
      if (row.expires <= Date.now()) { this.deleteStmt.run(sid); return callback(null, null); }
      callback(null, JSON.parse(row.sess));
    } catch (error) { callback(error); }
  }
  set(sid, sess, callback = () => {}) {
    try {
      const expiry = sess.cookie?.expires ? Date.parse(sess.cookie.expires) : Date.now() + Number(sess.cookie?.originalMaxAge || 28_800_000);
      this.setStmt.run(sid, JSON.stringify(sess), expiry);
      callback(null);
    } catch (error) { callback(error); }
  }
  destroy(sid, callback = () => {}) {
    try { this.deleteStmt.run(sid); callback(null); } catch (error) { callback(error); }
  }
  touch(sid, sess, callback = () => {}) {
    try {
      const expiry = sess.cookie?.expires ? Date.parse(sess.cookie.expires) : Date.now() + Number(sess.cookie?.originalMaxAge || 28_800_000);
      this.touchStmt.run(expiry, sid); callback(null);
    } catch (error) { callback(error); }
  }
}
app.use(session({
  name: "probal.sid", secret: process.env.PROBAL_SESSION_SECRET || crypto.randomBytes(48).toString("hex"),
  store: new SQLiteSessionStore(), resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, secure: "auto", sameSite: "lax", maxAge: 8 * 60 * 60 * 1000, path: "/" }
}));
const pruneSessions = setInterval(() => db.prepare("DELETE FROM sessions WHERE expires < ?").run(Date.now()), 15 * 60 * 1000);
pruneSessions.unref();

class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
const validLang = value => ["ar", "fr", "en"].includes(value) ? value : "ar";
const cleanText = (value, max = 500) => String(value ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max);
const parseList = (value, max = 32) => {
  const items = Array.isArray(value) ? value : String(value ?? "").split(/[\n,]/);
  return [...new Set(items.map(item => cleanText(item, 80)).filter(Boolean))].slice(0, max);
};
const parseBool = value => value === true || value === 1 || value === "1" || value === "true";
const safeId = value => /^[a-z0-9][a-z0-9-]{1,59}$/.test(String(value || ""));
const langColumns = { ar: "ar", fr: "fr", en: "en" };
function csrfFor(req) { req.session.csrfToken ||= crypto.randomBytes(32).toString("base64url"); return req.session.csrfToken; }
function verifyCsrf(req, res, next) {
  const expected = req.session.csrfToken;
  const supplied = req.get("x-csrf-token") || "";
  const a = Buffer.from(String(expected || ""));
  const b = Buffer.from(String(supplied));
  if (!expected || a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(403).json({ error: "Security token expired. Refresh the page and try again." });
  next();
}
function sameOrigin(req, res, next) {
  const origin = req.get("origin");
  if (!origin) return next();
  const expected = `${req.protocol}://${req.get("host")}`;
  if (origin !== expected) return res.status(403).json({ error: "Request origin is not allowed." });
  next();
}
function requireAuth(req, res, next) {
  if (!req.session.admin) return res.status(401).json({ error: "Sign in to continue." });
  next();
}
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.session.admin) return res.status(401).json({ error: "Sign in to continue." });
    if (!roles.includes(req.session.admin.role)) return res.status(403).json({ error: "Your account cannot perform this action." });
    next();
  };
}
const canEditStore = requireRole("admin", "editor");
const canHandleOrders = requireRole("admin", "fulfillment");
function asAdminWrite(req, res, next) { sameOrigin(req, res, () => verifyCsrf(req, res, next)); }
function ensureAdminPage(req, res, next) {
  if (!req.session.admin) return res.redirect(302, "/admin/login");
  next();
}
function sendError(res, error) {
  if (error instanceof HttpError) return res.status(error.status).json({ error: error.message });
  if (error?.code === "SQLITE_CONSTRAINT_FOREIGNKEY" || error?.code === "SQLITE_CONSTRAINT_UNIQUE") return res.status(409).json({ error: "This change conflicts with related store data." });
  if (error instanceof multer.MulterError) return res.status(400).json({ error: error.code === "LIMIT_FILE_SIZE" ? "Each image must be 5 MB or smaller." : "The image upload is too large or has too many files." });
  console.error(error);
  return res.status(500).json({ error: "The request could not be completed." });
}
function route(handler) {
  return async (req, res) => { try { await handler(req, res); } catch (error) { sendError(res, error); } };
}
function pickLangObject(input, required = false, max = 2000) {
  const source = input && typeof input === "object" && !Array.isArray(input) ? input : {};
  const result = { ar: cleanText(source.ar, max), fr: cleanText(source.fr, max), en: cleanText(source.en, max) };
  if (required && Object.values(result).some(value => !value)) throw new HttpError(400, "Arabic, French, and English text is required.");
  return result;
}
function productDisplayName(product, language) {
  const column = `name_${langColumns[validLang(language)]}`;
  return product[column] || product.key;
}
function templateMessage(template, order, itemLines) {
  return String(template || "").replace(/\{(orderId|name|phone|address|items|total)\}/g, (_, key) => ({
    orderId: order.id, name: order.customer_name, phone: order.customer_phone,
    address: `${order.city}, ${order.address}`, items: itemLines.join("; "), total: String(order.total)
  })[key]);
}
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-8", legacyHeaders: false, message: { error: "Too many login attempts. Try again later." } });
const orderLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 12, standardHeaders: "draft-8", legacyHeaders: false, message: { error: "Too many order attempts. Please wait a few minutes." } });
const dummyPasswordHash = bcrypt.hashSync("not-a-valid-account-password", 12);

app.get("/api/auth/csrf", (req, res) => res.json({ csrfToken: csrfFor(req) }));
app.post("/api/auth/login", sameOrigin, loginLimiter, route(async (req, res) => {
  const username = cleanText(req.body?.username, 100).toLowerCase();
  const password = String(req.body?.password || "");
  const user = db.prepare("SELECT id,username,password_hash,role FROM admins WHERE username=?").get(username);
  const valid = bcrypt.compareSync(password || "invalid", user ? user.password_hash : dummyPasswordHash);
  if (!user || !valid) return res.status(401).json({ error: "Invalid username or password." });
  await new Promise((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
  req.session.admin = { id: user.id, username: user.username, role: user.role };
  req.session.csrfToken = crypto.randomBytes(32).toString("base64url");
  await new Promise((resolve, reject) => req.session.save(error => error ? reject(error) : resolve()));
  audit(user.id, "login", "admin", String(user.id));
  res.json({ user: req.session.admin, csrfToken: req.session.csrfToken });
}));
app.post("/api/auth/logout", requireAuth, asAdminWrite, route(async (req, res) => {
  audit(req.session.admin.id, "logout", "admin", String(req.session.admin.id));
  await new Promise((resolve, reject) => req.session.destroy(error => error ? reject(error) : resolve()));
  res.clearCookie("probal.sid", { httpOnly: true, secure: "auto", sameSite: "lax", path: "/" });
  res.json({ ok: true });
}));

app.get("/api/public/store", route(async (req, res) => {
  const settings = readSettings();
  res.set("Cache-Control", "no-store");
  res.json({
    products: readProducts({ activeOnly: true }),
    categories: readCategories({ includeInactive: false }).filter(category => category.kind === "group"),
    settings: { storeName: settings.storeName, whatsappNumber: settings.whatsappNumber, phone: settings.phone, email: settings.email, currency: "MAD", shippingFee: settings.shippingFee, freeShippingThreshold: settings.freeShippingThreshold, availability: settings.availability, instagram: settings.instagram, facebook: settings.facebook, tiktok: settings.tiktok, logoUrl: settings.logoUrl },
    cms: readCms()
  });
}));

 app.post("/api/public/orders", sameOrigin, orderLimiter, route(async (req, res) => {
  const body = req.body || {};
  const customer = {
    name: cleanText(body.name, 90), phone: cleanText(body.phone, 24).replace(/[^\d+]/g, ""),
    email: cleanText(body.email, 120), city: cleanText(body.city, 60), address: cleanText(body.address, 180)
  };
  if (!customer.name || !customer.city || !customer.address || customer.phone.replace(/\D/g, "").length < 8 || customer.phone.replace(/\D/g, "").length > 15) throw new HttpError(400, "Enter your name, a valid phone number, city, and address.");
  if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) throw new HttpError(400, "Enter a valid email address.");
  const language = validLang(body.language);
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) throw new HttpError(400, "Your order must contain between 1 and 30 product options.");
  const quantities = new Map();
  for (const raw of body.items) {
    const productId = cleanText(raw?.productId, 60), size = cleanText(raw?.size, 80), color = cleanText(raw?.color, 80);
    const quantity = Number(raw?.quantity);
    if (!safeId(productId) || !size || !color || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) throw new HttpError(400, "One of the product options or quantities is invalid.");
    const key = `${productId}\u0000${size}\u0000${color}`;
    quantities.set(key, (quantities.get(key) || 0) + quantity);
    if (quantities.get(key) > 99) throw new HttpError(400, "Each product option is limited to 99 items per order.");
  }
  const settings = readSettings();
  if (settings.availability === "closed") throw new HttpError(409, "The store is closed and is not accepting new orders.");
  const createOrder = db.transaction(() => {
    const orderId = `PB-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const nowValue = now();
    const lines = [];
    let subtotal = 0;
    for (const [key, quantity] of quantities) {
      const [productId, size, color] = key.split("\u0000");
      const product = db.prepare("SELECT * FROM products WHERE id=? AND status='active'").get(productId);
      if (!product) throw new HttpError(409, "A product in your cart is no longer available.");
      const variant = db.prepare("SELECT * FROM inventory WHERE product_id=? AND size=? AND color=?").get(productId, size, color);
      if (!variant || variant.on_hand - variant.reserved < quantity) throw new HttpError(409, `There is not enough stock for ${productDisplayName(product, language)} (${size}).`);
      const unitPrice = effectivePrice(product);
      const lineTotal = unitPrice * quantity;
      subtotal += lineTotal;
      db.prepare("UPDATE inventory SET reserved=reserved+?,updated_at=? WHERE id=?").run(quantity, nowValue, variant.id);
      lines.push({ productId, productName: productDisplayName(product, language), size, color, unitPrice, quantity, lineTotal });
    }
    const shippingFee = Number(settings.freeShippingThreshold) > 0 && subtotal >= Number(settings.freeShippingThreshold) ? 0 : Number(settings.shippingFee) || 0;
    const total = subtotal + shippingFee;
    db.prepare(`INSERT INTO orders(id,customer_name,customer_phone,customer_email,city,address,language,subtotal,shipping_fee,total,status,created_at,updated_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,'new',?,?)`).run(orderId, customer.name, customer.phone, customer.email, customer.city, customer.address, language, subtotal, shippingFee, total, nowValue, nowValue);
    const addItem = db.prepare("INSERT INTO order_items(order_id,product_id,product_name,size,color,unit_price,quantity,line_total) VALUES(?,?,?,?,?,?,?,?)");
    for (const line of lines) addItem.run(orderId, line.productId, line.productName, line.size, line.color, line.unitPrice, line.quantity, line.lineTotal);
    const items = lines.map(line => `${line.productName} × ${line.quantity} (${line.size}, ${line.color})`);
    const message = templateMessage(settings.whatsappTemplates?.[language], { id: orderId, customer_name: customer.name, customer_phone: customer.phone, city: customer.city, address: customer.address, total }, items);
    db.prepare("UPDATE orders SET whatsapp_message=? WHERE id=?").run(message, orderId);
    audit(null, "created_public", "order", orderId, { itemCount: lines.length, total });
    const whatsappDigits = String(settings.whatsappNumber || "").replace(/\D/g, "");
    const whatsappUrl = whatsappDigits.length >= 8 && whatsappDigits.length <= 15 ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}` : "";
    return { orderId, total, subtotal, shippingFee, whatsappUrl };
  });
  res.status(201).json(createOrder());
}));

app.get("/api/admin/me", requireAuth, (req, res) => res.json({ user: req.session.admin, csrfToken: csrfFor(req) }));
app.get("/api/admin/overview", requireRole("admin", "fulfillment"), route(async (req, res) => {
  const productCount = db.prepare("SELECT COUNT(*) AS value FROM products").get().value;
  const stock = db.prepare("SELECT COUNT(*) AS variants,SUM(on_hand) AS units,SUM(CASE WHEN on_hand-reserved<=3 THEN 1 ELSE 0 END) AS low FROM inventory").get();
  const orderCounts = db.prepare("SELECT status,COUNT(*) AS count FROM orders GROUP BY status").all();
  const orderMap = Object.fromEntries(orderCounts.map(row => [row.status, row.count]));
  const totalOrders = db.prepare("SELECT COUNT(*) AS value FROM orders").get().value;
  const sales = db.prepare("SELECT COALESCE(SUM(total),0) AS value FROM orders WHERE status='delivered'").get().value;
  const salesTrend = db.prepare("SELECT date(created_at) AS date,SUM(total) AS total FROM orders WHERE status='delivered' AND created_at>=date('now','-6 day') GROUP BY date(created_at) ORDER BY date(created_at)").all();
  const latestOrders = db.prepare("SELECT id,customer_name AS customerName,total,status,created_at AS createdAt FROM orders ORDER BY created_at DESC LIMIT 8").all();
  const latestActivity = db.prepare("SELECT a.id,a.action,a.entity,a.entity_id AS entityId,a.details_json AS details,a.created_at AS createdAt,u.username FROM audit_log a LEFT JOIN admins u ON u.id=a.admin_id ORDER BY a.id DESC LIMIT 10").all().map(row => ({ ...row, details: parseJson(row.details, {}) }));
  res.json({ products: productCount, orders: totalOrders, pending: (orderMap.new || 0) + (orderMap.pending || 0), confirmed: orderMap.confirmed || 0, completed: orderMap.delivered || 0, sales, lowStock: stock.low || 0, stockUnits: stock.units || 0, orderCounts: orderMap, salesTrend, latestOrders, latestActivity });
}));

function productPayload(body, existing = null) {
  const names = pickLangObject(body.names, true, 140);
  const descriptions = pickLangObject(body.descriptions, true, 3000);
  const categoryId = cleanText(body.categoryId, 60);
  const category = db.prepare("SELECT id,kind,parent_id FROM categories WHERE id=? AND active=1").get(categoryId);
  if (!category) throw new HttpError(400, "Choose an active store category.");
  const price = Number(body.price);
  const discountPrice = body.discountPrice === "" || body.discountPrice === null || body.discountPrice === undefined ? null : Number(body.discountPrice);
  if (!Number.isInteger(price) || price < 0 || price > 1_000_000) throw new HttpError(400, "Enter a valid price in MAD.");
  if (discountPrice !== null && (!Number.isInteger(discountPrice) || discountPrice < 0 || discountPrice >= price)) throw new HttpError(400, "The promotional price must be lower than the regular price.");
  const sizes = parseList(body.sizes, 20), colors = parseList(body.colors, 20);
  if (!sizes.length || !colors.length) throw new HttpError(400, "Add at least one size and one color.");
  const images = parseList(body.images, 8);
  if (!images.length || images.some(src => !/^\/?assets\//.test(src))) throw new HttpError(400, "Add at least one uploaded or local product image.");
  const id = existing?.id || cleanText(body.id, 60).toLowerCase();
  if (!safeId(id)) throw new HttpError(400, "Use a product ID with lowercase letters, numbers, and hyphens.");
  const initialStock = Number(body.initialStock ?? 0);
  if (!Number.isInteger(initialStock) || initialStock < 0 || initialStock > 100_000) throw new HttpError(400, "Enter a valid initial stock quantity.");
  const start = cleanText(body.promoStart, 40), end = cleanText(body.promoEnd, 40);
  if (start && Number.isNaN(Date.parse(start))) throw new HttpError(400, "The promotion start date is invalid.");
  if (end && Number.isNaN(Date.parse(end))) throw new HttpError(400, "The promotion end date is invalid.");
  if (start && end && Date.parse(start) > Date.parse(end)) throw new HttpError(400, "Promotion end date must come after its start date.");
  return {
    id, key: existing?.key || id, names, descriptions, categoryId,
    type: cleanText(body.type, 60) || (category.kind === "subcategory" ? category.id : category.id),
    price, discountPrice, promoStart: start, promoEnd: end, promoEnabled: parseBool(body.promoEnabled),
    images, sizes, colors, status: body.status === "inactive" ? "inactive" : "active",
    featured: parseBool(body.featured), isNew: parseBool(body.isNew), initialStock
  };
}
function saveProduct(payload, existing = false) {
  const stamp = now();
  const common = {
    id: payload.id, key: payload.key,
    name_ar: payload.names.ar, name_fr: payload.names.fr, name_en: payload.names.en,
    description_ar: payload.descriptions.ar, description_fr: payload.descriptions.fr, description_en: payload.descriptions.en,
    category_id: payload.categoryId, type_key: payload.type, price: payload.price, discount_price: payload.discountPrice,
    promo_start: payload.promoStart, promo_end: payload.promoEnd, promo_enabled: Number(payload.promoEnabled),
    images_json: JSON.stringify(payload.images), sizes_json: JSON.stringify(payload.sizes), colors_json: JSON.stringify(payload.colors),
    status: payload.status, featured: Number(payload.featured), is_new: Number(payload.isNew), updated_at: stamp
  };
  const transaction = db.transaction(() => {
    if (existing) {
      db.prepare(`UPDATE products SET key=@key,name_ar=@name_ar,name_fr=@name_fr,name_en=@name_en,description_ar=@description_ar,description_fr=@description_fr,description_en=@description_en,
        category_id=@category_id,type_key=@type_key,price=@price,discount_price=@discount_price,promo_start=@promo_start,promo_end=@promo_end,promo_enabled=@promo_enabled,
        images_json=@images_json,sizes_json=@sizes_json,colors_json=@colors_json,status=@status,featured=@featured,is_new=@is_new,updated_at=@updated_at WHERE id=@id`).run(common);
    } else {
      db.prepare(`INSERT INTO products(id,key,name_ar,name_fr,name_en,description_ar,description_fr,description_en,category_id,type_key,price,discount_price,promo_start,promo_end,promo_enabled,images_json,sizes_json,colors_json,status,featured,is_new,created_at,updated_at)
        VALUES(@id,@key,@name_ar,@name_fr,@name_en,@description_ar,@description_fr,@description_en,@category_id,@type_key,@price,@discount_price,@promo_start,@promo_end,@promo_enabled,@images_json,@sizes_json,@colors_json,@status,@featured,@is_new,@updated_at,@updated_at)`).run(common);
    }
    const current = db.prepare("SELECT * FROM inventory WHERE product_id=?").all(payload.id);
    for (const variant of current) {
      if (!payload.sizes.includes(variant.size) || !payload.colors.includes(variant.color)) {
        if (variant.reserved > 0 || variant.on_hand > 0) throw new HttpError(409, "Adjust stock to zero and clear reservations before removing a size or color.");
        db.prepare("DELETE FROM inventory WHERE id=?").run(variant.id);
      }
    }
    const present = new Set(current.map(item => `${item.size}\u0000${item.color}`));
    const add = db.prepare("INSERT INTO inventory(id,product_id,size,color,on_hand,reserved,updated_at) VALUES(?,?,?,?,?,0,?)");
    for (const size of payload.sizes) for (const color of payload.colors) if (!present.has(`${size}\u0000${color}`)) add.run(`${payload.id}-${crypto.randomBytes(4).toString("hex")}`, payload.id, size, color, existing ? 0 : payload.initialStock, stamp);
  });
  transaction();
}
app.get("/api/admin/products", requireAuth, route(async (req, res) => res.json({ products: readProducts() })));
app.post("/api/admin/products", canEditStore, asAdminWrite, route(async (req, res) => {
  const payload = productPayload(req.body);
  if (db.prepare("SELECT 1 FROM products WHERE id=?").get(payload.id)) throw new HttpError(409, "A product with this ID already exists.");
  saveProduct(payload);
  audit(req.session.admin.id, "created", "product", payload.id, { price: payload.price });
  res.status(201).json({ product: readProducts().find(product => product.id === payload.id) });
}));
app.put("/api/admin/products/:id", canEditStore, asAdminWrite, route(async (req, res) => {
  const current = db.prepare("SELECT * FROM products WHERE id=?").get(req.params.id);
  if (!current) throw new HttpError(404, "Product not found.");
  const payload = productPayload(req.body, current);
  saveProduct(payload, true);
  audit(req.session.admin.id, "updated", "product", payload.id, { price: payload.price, status: payload.status });
  res.json({ product: readProducts().find(product => product.id === payload.id) });
}));
app.patch("/api/admin/products/:id/pricing", canEditStore, asAdminWrite, route(async (req, res) => {
  const product = db.prepare("SELECT * FROM products WHERE id=?").get(req.params.id);
  if (!product) throw new HttpError(404, "Product not found.");
  const price = Number(req.body.price);
  const discount = req.body.discountPrice === "" || req.body.discountPrice === null ? null : Number(req.body.discountPrice);
  if (!Number.isInteger(price) || price < 0 || price > 1_000_000 || (discount !== null && (!Number.isInteger(discount) || discount < 0 || discount >= price || discount > 1_000_000))) throw new HttpError(400, "Enter valid regular and discounted prices.");
  const start = cleanText(req.body.promoStart, 40), end = cleanText(req.body.promoEnd, 40);
  if ((start && Number.isNaN(Date.parse(start))) || (end && Number.isNaN(Date.parse(end))) || (start && end && Date.parse(start) > Date.parse(end))) throw new HttpError(400, "Promotion dates are invalid.");
  db.prepare("UPDATE products SET price=?,discount_price=?,promo_start=?,promo_end=?,promo_enabled=?,updated_at=? WHERE id=?").run(price, discount, start, end, Number(parseBool(req.body.promoEnabled)), now(), product.id);
  audit(req.session.admin.id, "price_changed", "product", product.id, { price, discountPrice: discount });
  res.json({ product: readProducts().find(item => item.id === product.id) });
}));
app.patch("/api/admin/products/:id/status", canEditStore, asAdminWrite, route(async (req, res) => {
  const status = req.body.status === "active" ? "active" : req.body.status === "inactive" ? "inactive" : "";
  if (!status) throw new HttpError(400, "Choose active or inactive status.");
  const result = db.prepare("UPDATE products SET status=?,updated_at=? WHERE id=?").run(status, now(), req.params.id);
  if (!result.changes) throw new HttpError(404, "Product not found.");
  audit(req.session.admin.id, "updated", "product", req.params.id, { status });
  res.json({ product: readProducts().find(product => product.id === req.params.id) });
}));
app.delete("/api/admin/products/:id", canEditStore, asAdminWrite, route(async (req, res) => {
  const product = db.prepare("SELECT id FROM products WHERE id=?").get(req.params.id);
  if (!product) throw new HttpError(404, "Product not found.");
  if (db.prepare("SELECT 1 FROM order_items WHERE product_id=? LIMIT 1").get(product.id)) throw new HttpError(409, "This product has order history. Deactivate it instead of deleting it.");
  db.prepare("DELETE FROM products WHERE id=?").run(product.id);
  audit(req.session.admin.id, "deleted", "product", product.id);
  res.json({ ok: true });
}));

app.get("/api/admin/categories", requireAuth, (req, res) => res.json({ categories: readCategories() }));
function categoryPayload(body, existing = null) {
  const names = pickLangObject(body.names, true, 100);
  const id = existing?.id || cleanText(body.id, 60).toLowerCase();
  if (!safeId(id)) throw new HttpError(400, "Use a category ID with lowercase letters, numbers, and hyphens.");
  const kind = existing?.kind || (body.kind === "group" ? "group" : "subcategory");
  const parentId = kind === "group" ? null : cleanText(body.parentId, 60);
  if (parentId && !db.prepare("SELECT 1 FROM categories WHERE id=? AND kind='group'").get(parentId)) throw new HttpError(400, "Choose a valid parent category.");
  const image = cleanText(body.image, 240);
  if (image && !/^\/?assets\//.test(image)) throw new HttpError(400, "Category images must be uploaded to the store.");
  return { id, parentId, kind, names, image, active: body.active === undefined ? true : parseBool(body.active) };
}
app.post("/api/admin/categories", canEditStore, asAdminWrite, route(async (req, res) => {
  const category = categoryPayload(req.body);
  db.prepare("INSERT INTO categories(id,parent_id,kind,name_ar,name_fr,name_en,image,active,created_at) VALUES(?,?,?,?,?,?,?,?,?)").run(category.id, category.parentId, category.kind, category.names.ar, category.names.fr, category.names.en, category.image, Number(category.active), now());
  audit(req.session.admin.id, "created", "category", category.id);
  res.status(201).json({ categories: readCategories() });
}));
app.put("/api/admin/categories/:id", canEditStore, asAdminWrite, route(async (req, res) => {
  const existing = db.prepare("SELECT id,kind,parent_id FROM categories WHERE id=?").get(req.params.id);
  if (!existing) throw new HttpError(404, "Category not found.");
  const category = categoryPayload(req.body, existing);
  db.prepare("UPDATE categories SET name_ar=?,name_fr=?,name_en=?,image=?,active=? WHERE id=?").run(category.names.ar, category.names.fr, category.names.en, category.image, Number(category.active), category.id);
  audit(req.session.admin.id, "updated", "category", category.id);
  res.json({ categories: readCategories() });
}));
app.delete("/api/admin/categories/:id", canEditStore, asAdminWrite, route(async (req, res) => {
  const row = db.prepare("SELECT id,kind FROM categories WHERE id=?").get(req.params.id);
  if (!row) throw new HttpError(404, "Category not found.");
  if (db.prepare("SELECT 1 FROM categories WHERE parent_id=? LIMIT 1").get(row.id) || db.prepare("SELECT 1 FROM products WHERE category_id=? LIMIT 1").get(row.id)) throw new HttpError(409, "This category is in use. Move its products or subcategories first.");
  db.prepare("DELETE FROM categories WHERE id=?").run(row.id);
  audit(req.session.admin.id, "deleted", "category", row.id);
  res.json({ categories: readCategories() });
}));

app.get("/api/admin/inventory", requireAuth, route(async (req, res) => {
  const products = readProducts();
  const byId = new Map(products.map(product => [product.id, product]));
  const variants = db.prepare("SELECT * FROM inventory ORDER BY product_id,size,color").all().map(item => {
    const product = byId.get(item.product_id);
    return { id: item.id, productId: item.product_id, productName: product?.names, image: product?.image, size: item.size, color: item.color, onHand: item.on_hand, reserved: item.reserved, available: Math.max(0, item.on_hand - item.reserved), low: item.on_hand - item.reserved <= 3 };
  });
  res.json({ variants });
}));
app.post("/api/admin/inventory/:id/adjust", canEditStore, asAdminWrite, route(async (req, res) => {
  const delta = Number(req.body.delta);
  const reason = cleanText(req.body.reason, 180);
  if (!Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 100_000 || !reason) throw new HttpError(400, "Enter a non-zero whole-number adjustment and a reason.");
  const adjust = db.transaction(() => {
    const variant = db.prepare("SELECT * FROM inventory WHERE id=?").get(req.params.id);
    if (!variant) throw new HttpError(404, "Stock option not found.");
    const next = variant.on_hand + delta;
    if (next < variant.reserved) throw new HttpError(409, "Stock cannot be reduced below the quantity reserved for open orders.");
    db.prepare("UPDATE inventory SET on_hand=?,updated_at=? WHERE id=?").run(next, now(), variant.id);
    return { ...variant, on_hand: next };
  });
  const variant = adjust();
  audit(req.session.admin.id, "stock_adjusted", "inventory", variant.id, { delta, reason });
  res.json({ ok: true, onHand: variant.on_hand, available: variant.on_hand - variant.reserved });
}));

const statusNext = {
  new: ["pending", "confirmed", "cancelled"], pending: ["confirmed", "cancelled"],
  confirmed: ["preparing", "cancelled"], preparing: ["shipped", "cancelled"], shipped: ["delivered"], delivered: [], cancelled: []
};
function getOrder(orderId) {
  const order = db.prepare("SELECT * FROM orders WHERE id=?").get(orderId);
  if (!order) return null;
  const items = db.prepare("SELECT id,product_id AS productId,product_name AS productName,size,color,unit_price AS unitPrice,quantity,line_total AS lineTotal FROM order_items WHERE order_id=? ORDER BY id").all(orderId);
  return { ...order, customerName: order.customer_name, customerPhone: order.customer_phone, customerEmail: order.customer_email, shippingFee: order.shipping_fee, createdAt: order.created_at, updatedAt: order.updated_at, whatsappMessage: order.whatsapp_message, items };
}
app.get("/api/admin/orders", requireRole("admin", "fulfillment"), route(async (req, res) => {
  const status = cleanText(req.query.status, 20), search = cleanText(req.query.search, 100).toLowerCase();
  const from = cleanText(req.query.from, 10), to = cleanText(req.query.to, 10);
  let rows = db.prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 500").all();
  if (status) rows = rows.filter(row => row.status === status);
  if (search) rows = rows.filter(row => `${row.id} ${row.customer_name} ${row.customer_phone} ${row.customer_email}`.toLowerCase().includes(search));
  if (from) rows = rows.filter(row => row.created_at.slice(0, 10) >= from);
  if (to) rows = rows.filter(row => row.created_at.slice(0, 10) <= to);
  res.json({ orders: rows.map(row => getOrder(row.id)) });
}));
app.get("/api/admin/orders/:id", requireRole("admin", "fulfillment"), (req, res) => {
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found." });
  res.json({ order });
});
app.patch("/api/admin/orders/:id/status", canHandleOrders, asAdminWrite, route(async (req, res) => {
  const next = cleanText(req.body.status, 20);
  const update = db.transaction(() => {
    const order = db.prepare("SELECT * FROM orders WHERE id=?").get(req.params.id);
    if (!order) throw new HttpError(404, "Order not found.");
    if (!statusNext[order.status]?.includes(next)) throw new HttpError(409, `Order cannot move from ${order.status} to ${next}.`);
    const items = db.prepare("SELECT * FROM order_items WHERE order_id=?").all(order.id);
    if (next === "confirmed") {
      for (const item of items) {
        const variant = db.prepare("SELECT * FROM inventory WHERE product_id=? AND size=? AND color=?").get(item.product_id, item.size, item.color);
        if (!variant || variant.on_hand < item.quantity || variant.reserved < item.quantity) throw new HttpError(409, "Reserved stock is no longer available. Review inventory before confirming.");
        db.prepare("UPDATE inventory SET on_hand=on_hand-?,reserved=reserved-?,updated_at=? WHERE id=?").run(item.quantity, item.quantity, now(), variant.id);
      }
    } else if (next === "cancelled") {
      for (const item of items) {
        const variant = db.prepare("SELECT * FROM inventory WHERE product_id=? AND size=? AND color=?").get(item.product_id, item.size, item.color);
        if (!variant) continue;
        if (["new", "pending"].includes(order.status)) db.prepare("UPDATE inventory SET reserved=MAX(0,reserved-?),updated_at=? WHERE id=?").run(item.quantity, now(), variant.id);
        else db.prepare("UPDATE inventory SET on_hand=on_hand+?,updated_at=? WHERE id=?").run(item.quantity, now(), variant.id);
      }
    }
    db.prepare("UPDATE orders SET status=?,updated_at=? WHERE id=?").run(next, now(), order.id);
    return order.id;
  });
  const orderId = update();
  audit(req.session.admin.id, "status_changed", "order", orderId, { status: next });
  res.json({ order: getOrder(orderId) });
}));

const memoryUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 8, fields: 3, parts: 12 } });
function sniffImage(buffer) {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "jpg";
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "png";
  if (buffer.length >= 12 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") return "webp";
  return "";
}
app.post("/api/admin/uploads", canEditStore, asAdminWrite, (req, res) => {
  memoryUpload.array("images", 8)(req, res, error => {
    if (error) return sendError(res, error);
    try {
      if (!req.files?.length) throw new HttpError(400, "Select at least one JPEG, PNG, or WebP image.");
      const files = req.files.map(file => {
        const ext = sniffImage(file.buffer);
        if (!ext) throw new HttpError(400, "An uploaded file is not a valid JPEG, PNG, or WebP image.");
        const filename = `${crypto.randomBytes(18).toString("hex")}.${ext}`;
        fs.writeFileSync(path.join(uploadsDir, filename), file.buffer, { flag: "wx" });
        return `/assets/uploads/${filename}`;
      });
      audit(req.session.admin.id, "uploaded", "image", "", { count: files.length });
      res.status(201).json({ files });
    } catch (uploadError) { sendError(res, uploadError); }
  });
});

function publicSettings(input) {
  const settings = readSettings();
  const next = { ...settings };
  for (const key of ["storeName", "whatsappNumber", "phone", "email", "instagram", "facebook", "tiktok", "logoUrl"]) if (input[key] !== undefined) next[key] = cleanText(input[key], key === "storeName" ? 100 : 240);
  if (input.currency !== undefined && input.currency !== "MAD") throw new HttpError(400, "This store currently uses MAD currency.");
  for (const key of ["shippingFee", "freeShippingThreshold"]) if (input[key] !== undefined) {
    const amount = Number(input[key]); if (!Number.isInteger(amount) || amount < 0 || amount > 100_000) throw new HttpError(400, `Enter a valid ${key}.`); next[key] = amount;
  }
  if (input.availability !== undefined) {
    if (!["open", "closed"].includes(input.availability)) throw new HttpError(400, "Store availability must be open or closed.");
    next.availability = input.availability;
  }
  if (input.whatsappTemplates !== undefined) next.whatsappTemplates = pickLangObject(input.whatsappTemplates, true, 2000);
  next.currency = "MAD";
  for (const field of ["instagram", "facebook", "tiktok"]) if (next[field] && !/^https?:\/\//i.test(next[field])) throw new HttpError(400, `${field} must start with https:// or http://.`);
  if (next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email)) throw new HttpError(400, "Enter a valid store email address.");
  if (next.logoUrl && !/^\/?assets\//.test(next.logoUrl)) throw new HttpError(400, "The store logo must be uploaded to the store.");
  const digits = String(next.whatsappNumber || "").replace(/\D/g, "");
  if (next.whatsappNumber && (digits.length < 8 || digits.length > 15)) throw new HttpError(400, "WhatsApp number must contain 8–15 digits including country code.");
  next.whatsappNumber = digits;
  return next;
}
app.get("/api/admin/settings", requireAuth, (req, res) => res.json({ settings: readSettings() }));
app.put("/api/admin/settings", canEditStore, asAdminWrite, route(async (req, res) => {
  const next = publicSettings(req.body || {});
  db.prepare("UPDATE settings SET payload_json=? WHERE id=1").run(JSON.stringify(next));
  audit(req.session.admin.id, "updated", "settings", "1");
  res.json({ settings: next });
}));
function cleanCms(value) {
  const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  const localized = obj => pickLangObject(obj, true, 2000);
  const home = source.home || {}, about = source.about || {}, footer = source.footer || {};
  return {
    home: { title1: localized(home.title1), title2: localized(home.title2), intro: localized(home.intro), image: cleanText(home.image, 240), promoTitle: localized(home.promoTitle), promoText: localized(home.promoText) },
    about: { title: localized(about.title), body: localized(about.body) },
    footer: { text: localized(footer.text) }
  };
}
app.get("/api/admin/cms", requireAuth, (req, res) => res.json({ cms: readCms() }));
app.put("/api/admin/cms", canEditStore, asAdminWrite, route(async (req, res) => {
  const cms = cleanCms(req.body?.cms);
  if (cms.home.image && !/^\/?assets\//.test(cms.home.image)) throw new HttpError(400, "The homepage image must be uploaded to the store.");
  db.prepare("UPDATE cms SET payload_json=? WHERE id=1").run(JSON.stringify(cms));
  audit(req.session.admin.id, "updated", "cms", "1");
  res.json({ cms });
}));

app.get("/api/admin/activity", requireAuth, route(async (req, res) => {
  const events = db.prepare("SELECT a.id,a.action,a.entity,a.entity_id AS entityId,a.details_json AS details,a.created_at AS createdAt,u.username FROM audit_log a LEFT JOIN admins u ON u.id=a.admin_id ORDER BY a.id DESC LIMIT 200").all().map(row => ({ ...row, details: parseJson(row.details, {}) }));
  res.json({ events });
}));
app.get("/api/admin/users", requireRole("admin"), (req, res) => {
  const users = db.prepare("SELECT id,username,role,created_at AS createdAt FROM admins ORDER BY id").all();
  res.json({ users });
});
app.post("/api/admin/users", requireRole("admin"), asAdminWrite, route(async (req, res) => {
  const username = cleanText(req.body.username, 100).toLowerCase();
  const password = String(req.body.password || "");
  const role = cleanText(req.body.role, 20);
  if (!/^[a-z0-9._@-]{3,100}$/.test(username) || password.length < 14 || password.length > 200 || !["admin", "editor", "fulfillment"].includes(role)) throw new HttpError(400, "Enter a valid username, a 14+ character password, and a supported role.");
  const result = db.prepare("INSERT INTO admins(username,password_hash,role,created_at) VALUES(?,?,?,?)").run(username, bcrypt.hashSync(password, 12), role, now());
  audit(req.session.admin.id, "created", "admin", String(result.lastInsertRowid), { username, role });
  res.status(201).json({ users: db.prepare("SELECT id,username,role,created_at AS createdAt FROM admins ORDER BY id").all() });
}));
app.delete("/api/admin/users/:id", requireRole("admin"), asAdminWrite, route(async (req, res) => {
  const id = Number(req.params.id);
  const user = db.prepare("SELECT id,username,role FROM admins WHERE id=?").get(id);
  if (!user) throw new HttpError(404, "Administrator not found.");
  if (id === req.session.admin.id) throw new HttpError(409, "You cannot remove the account you are using.");
  if (user.role === "admin" && db.prepare("SELECT COUNT(*) AS count FROM admins WHERE role='admin'").get().count <= 1) throw new HttpError(409, "At least one administrator account must remain.");
  db.prepare("DELETE FROM admins WHERE id=?").run(id);
  audit(req.session.admin.id, "deleted", "admin", String(id), { username: user.username });
  res.json({ ok: true });
}));

app.use("/assets", express.static(assetsDir, { index: false, dotfiles: "deny", fallthrough: false, maxAge: "1h" }));
const publicPages = new Map([
  ["/", "index.html"], ["/index.html", "index.html"], ["/men.html", "men.html"], ["/women.html", "women.html"],
  ["/kids.html", "kids.html"], ["/cart.html", "cart.html"], ["/contact.html", "contact.html"], ["/about.html", "about.html"]
]);
for (const [url, file] of publicPages) app.get(url, (req, res) => res.sendFile(path.join(rootDir, file)));
app.get("/robots.txt", (req, res) => res.type("text/plain").send("User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n"));
app.get("/sitemap.xml", (req, res) => res.type("application/xml").send(fs.readFileSync(path.join(rootDir, "sitemap.xml"), "utf8")));
app.get("/settings.html", (req, res) => res.redirect(302, "/admin"));
app.get("/admin/login", (req, res) => req.session.admin ? res.redirect(302, "/admin") : res.sendFile(path.join(viewsDir, "login.html")));
app.get("/admin/login.html", (req, res) => req.session.admin ? res.redirect(302, "/admin") : res.sendFile(path.join(viewsDir, "login.html")));
app.get(["/admin", "/admin/"], ensureAdminPage, (req, res) => res.sendFile(path.join(viewsDir, "dashboard.html")));
app.get("/health", (req, res) => res.json({ ok: true, service: "probal-store" }));
app.use((req, res) => {
  if (req.path.startsWith("/api/")) return res.status(404).json({ error: "API route not found." });
  res.status(404).type("text/plain").send("Page not found.");
});
app.use((error, req, res, next) => sendError(res, error));

const server = app.listen(port, "127.0.0.1", () => {
  const hasAdmin = Boolean(db.prepare("SELECT 1 FROM admins LIMIT 1").get());
  console.log(`PROBAL store server listening on http://127.0.0.1:${port}`);
  console.log(`Database: ${path.join(dataDir, "store.sqlite")}`);
  if (!hasAdmin) console.log("No administrator exists yet. Run `npm run create-admin` with PROBAL_ADMIN_USERNAME and PROBAL_ADMIN_PASSWORD set before opening the dashboard.");
});
function shutdown() {
  server.close(() => { db.close(); process.exit(0); });
  setTimeout(() => process.exit(1), 5000).unref();
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
process.on("uncaughtException", error => { console.error("Uncaught exception:", error); shutdown(); });
process.on("unhandledRejection", error => { console.error("Unhandled promise rejection:", error); shutdown(); });
process.on("warning", warning => console.warn("Warning:", warning));
process.on("exit", code => console.log(`Process exiting with code ${code}`));
process.on("multipleResolves", (type, promise, reason) => console.warn("Multiple resolves:", { type, promise, reason }));
process.on("rejectionHandled", promise => console.warn("Promise rejection handled:", promise));
function sendError(res, error) {
  if (res.headersSent) return;
  if (error instanceof HttpError) {
    res.status(error.status).json({ error: error.message });
  } else {
    console.error("Internal server error:", error);
    res.status(500).json({ error: "Internal server error." });
  }
}





