const fs = require("node:fs");
const path = require("node:path");
const Database = require("better-sqlite3");

const rootDir = path.resolve(__dirname, "..");
const dataDir = process.env.PROBAL_DATA_DIR || path.join(__dirname, "data");
fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, "store.sqlite"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.pragma("busy_timeout = 5000");

db.exec(`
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
  CREATE INDEX IF NOT EXISTS idx_products_status_category ON products(status, category_id);
  CREATE INDEX IF NOT EXISTS idx_inventory_product ON inventory(product_id);
  CREATE INDEX IF NOT EXISTS idx_orders_status_created ON orders(status, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
  CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_log(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires);
`);

const now = () => new Date().toISOString();
const categories = [
  ["men", null, "group", "الرجال", "Hommes", "Men"],
  ["women", null, "group", "النساء", "Femmes", "Women"],
  ["kids", null, "group", "الأطفال", "Enfants", "Kids"],
  ["men-jackets", "men", "subcategory", "الجاكيتات", "Vestes", "Jackets"],
  ["men-vests", "men", "subcategory", "السترات", "Gilets", "Vests"],
  ["men-coats", "men", "subcategory", "المعاطف", "Manteaux", "Coats"],
  ["women-jackets", "women", "subcategory", "الجاكيتات", "Vestes", "Jackets"],
  ["women-blazers", "women", "subcategory", "البليزر", "Blazers", "Blazers"],
  ["kids-daily", "kids", "subcategory", "ملابس يومية", "Vêtements du quotidien", "Everyday clothing"],
  ["kids-dresses", "kids", "subcategory", "فساتين", "Robes", "Dresses"]
];
const demoProducts = [
  { id: "m-windbreaker", key: "windbreaker", category: "men-jackets", type: "jacket", price: 249, image: "assets/products/mens-windbreaker.jpg", sizes: ["M", "L", "XL"], colors: ["navyMustard", "navy"], featured: 1, isNew: 1 },
  { id: "w-corduroy", key: "corduroy", category: "women-jackets", type: "jacket", price: 320, image: "assets/products/womens-corduroy.jpg", sizes: ["S", "M", "L"], colors: ["sand"], featured: 1, isNew: 1 },
  { id: "m-vest", key: "vest", category: "men-vests", type: "vest", price: 189, image: "assets/products/mens-vest.jpg", sizes: ["M", "L", "XL"], colors: ["blueMix"], featured: 1 },
  { id: "m-coat", key: "coat", category: "men-coats", type: "coat", price: 390, image: "assets/products/mens-coat.jpg", sizes: ["M", "L", "XL"], colors: ["charcoal"], featured: 1 },
  { id: "w-blazer", key: "blazer", category: "women-blazers", type: "blazer", price: 290, image: "assets/products/womens-blazer.png", sizes: ["S", "M", "L"], colors: ["lightGray"] },
  { id: "k-hoodie", key: "hoodie", category: "kids-daily", type: "daily", price: 129, image: "assets/products/kids-hoodie.svg", sizes: ["age46", "age68", "age810"], colors: ["olive"], isNew: 1 },
  { id: "k-dress", key: "dress", category: "kids-dresses", type: "dress", price: 149, image: "assets/products/kids-dress.svg", sizes: ["age46", "age68", "age810"], colors: ["clayPink"] }
];
const demoCopy = {
  windbreaker: { ar: ["جاكيت ثنائي اللون", "جاكيت خفيف بتصميم عملي ولمسة لونية أنيقة. هذه بيانات عرض تجريبي قابلة للتعديل."], fr: ["Veste bicolore", "Une veste légère et pratique, relevée par une touche de couleur. Informations de démonstration modifiables."], en: ["Two-tone jacket", "A lightweight, practical jacket with a distinctive color accent. Demo details can be edited."] },
  corduroy: { ar: ["جاكيت مخملي بلون الرمل", "قطعة مخملية دافئة بتفاصيل كلاسيكية. المقاس واللون المعروضان تجريبيان."], fr: ["Veste en velours côtelé sable", "Une pièce en velours côtelé chaleureuse aux détails classiques. Taille et couleur données à titre d’exemple."], en: ["Sand corduroy jacket", "A warm corduroy piece with classic details. Size and color are examples."] },
  vest: { ar: ["سترة مبطنة يومية", "سترة خفيفة متعددة الطبقات بلونين هادئين. راجع المقاسات والألوان قبل اعتمادها."], fr: ["Gilet matelassé", "Un gilet léger à superposer, dans deux tons apaisants. Vérifiez les tailles et couleurs avant publication."], en: ["Everyday padded vest", "A lightweight layering vest in two calm tones. Review the size and color before publishing."] },
  coat: { ar: ["معطف صوفي فحمي", "معطف طويل بقصة كلاسيكية ولون فحمي سهل التنسيق. بيانات السعر والمقاس للعرض فقط."], fr: ["Manteau en laine anthracite", "Un long manteau classique en ton anthracite. Prix et taille donnés à titre d’exemple."], en: ["Charcoal wool coat", "A long, classic coat in charcoal. Price and size are examples."] },
  blazer: { ar: ["بليزر رمادي أنيق", "بليزر خفيف بقصة انسيابية لإطلالة يومية أو عملية. التفاصيل المعروضة تجريبية."], fr: ["Blazer gris élégant", "Un blazer léger à la coupe fluide, pour le quotidien ou le travail. Informations de démonstration."], en: ["Classic gray blazer", "A lightweight blazer with a fluid cut for work or everyday wear. Demo details."] },
  hoodie: { ar: ["سويت شيرت أطفال بلون الزيتون", "صورة توضيحية مرسومة لمنتج أطفال تجريبي. يُرجى استبدال الصورة والبيانات قبل البيع."], fr: ["Sweat enfant vert olive", "Illustration d’un article enfant fictif. Remplacez l’image et les informations avant la mise en vente."], en: ["Olive kids’ sweatshirt", "Illustration of a sample children’s product. Replace the image and details before selling."] },
  dress: { ar: ["فستان أطفال بلون الطين", "صورة توضيحية مرسومة لمنتج أطفال تجريبي. يُرجى استبدال الصورة والبيانات قبل البيع."], fr: ["Robe enfant rose argile", "Illustration d’un article enfant fictif. Remplacez l’image et les informations avant la mise en vente."], en: ["Dusty rose kids’ dress", "Illustration of a sample children’s product. Replace the image and details before selling."] }
};

const seed = db.transaction(() => {
  const addCategory = db.prepare("INSERT OR IGNORE INTO categories(id,parent_id,kind,name_ar,name_fr,name_en,image,active,created_at) VALUES(?,?,?,?,?,?, '',1,?)");
  for (const row of categories) addCategory.run(...row, now());
  const addProduct = db.prepare(`INSERT OR IGNORE INTO products
    (id,key,name_ar,name_fr,name_en,description_ar,description_fr,description_en,category_id,type_key,price,images_json,sizes_json,colors_json,featured,is_new,created_at,updated_at)
    VALUES(@id,@key,@name_ar,@name_fr,@name_en,@description_ar,@description_fr,@description_en,@category,@type,@price,@images,@sizes,@colors,@featured,@isNew,@now,@now)`);
  const addVariant = db.prepare("INSERT OR IGNORE INTO inventory(id,product_id,size,color,on_hand,reserved,updated_at) VALUES(?,?,?,?,10,0,?)");
  for (const product of demoProducts) {
    const copy = demoCopy[product.key];
    addProduct.run({ ...product, name_ar: copy.ar[0], description_ar: copy.ar[1], name_fr: copy.fr[0], description_fr: copy.fr[1], name_en: copy.en[0], description_en: copy.en[1], images: JSON.stringify([product.image]), sizes: JSON.stringify(product.sizes), colors: JSON.stringify(product.colors), featured: product.featured || 0, isNew: product.isNew || 0, now: now() });
    for (const size of product.sizes) for (const color of product.colors) addVariant.run(`${product.id}-${size}-${color}`, product.id, size, color, now());
  }
  const settings = {
    storeName: "PROBAL — بروبال", whatsappNumber: "", phone: "", email: "", currency: "MAD",
    shippingFee: 25, freeShippingThreshold: 500, availability: "open", instagram: "", facebook: "", tiktok: "", logoUrl: "",
    whatsappTemplates: {
      ar: "مرحباً، أود تأكيد الطلب رقم {orderId}.\nالاسم: {name}\nالهاتف: {phone}\nالعنوان: {address}\nالمنتجات: {items}\nالإجمالي: {total} MAD",
      fr: "Bonjour, je souhaite confirmer la commande {orderId}.\nNom : {name}\nTéléphone : {phone}\nAdresse : {address}\nArticles : {items}\nTotal : {total} MAD",
      en: "Hello, I would like to confirm order {orderId}.\nName: {name}\nPhone: {phone}\nAddress: {address}\nItems: {items}\nTotal: {total} MAD"
    }
  };
  db.prepare("INSERT OR IGNORE INTO settings(id,payload_json) VALUES(1,?)").run(JSON.stringify(settings));
  const cms = {
    home: {
      title1: { ar: "اكتشف أناقتك", fr: "Affirmez votre style", en: "Find your style" },
      title2: { ar: "مع بروبال", fr: "avec PROBAL", en: "with PROBAL" },
      intro: { ar: "قطع مختارة لإطلالة تعبّر عنك. تصفح مجموعتنا للرجال والنساء والأطفال واختر ما يناسبك.", fr: "Des pièces choisies pour exprimer votre style. Découvrez nos sélections pour femmes, hommes et enfants.", en: "Thoughtful pieces for your everyday look. Explore our selections for men, women and children." },
      image: "", promoTitle: { ar: "أسلوبك يبدأ من التفاصيل", fr: "Le style se joue dans les détails", en: "Style is in the details" },
      promoText: { ar: "اختر القطعة المناسبة وأرسل طلبك بسهولة عبر واتساب.", fr: "Choisissez vos articles et envoyez votre commande sur WhatsApp.", en: "Choose your pieces and send your order through WhatsApp." }
    },
    about: { title: { ar: "من نحن", fr: "À propos de PROBAL", en: "About PROBAL" }, body: { ar: "مرحباً بكم في بروبال. نختار قطعاً عملية وأنيقة تناسب الحياة اليومية.", fr: "Bienvenue chez PROBAL. Nous sélectionnons des pièces pratiques et élégantes pour le quotidien.", en: "Welcome to PROBAL. We select practical, thoughtful clothing for everyday life." } },
    footer: { text: { ar: "قطع مختارة ليومك وتجربة تسوق بسيطة.", fr: "Des pièces choisies pour votre quotidien et une expérience d’achat simple.", en: "Thoughtful pieces for your everyday life and a simple shopping experience." } }
  };
  db.prepare("INSERT OR IGNORE INTO cms(id,payload_json) VALUES(1,?)").run(JSON.stringify(cms));
});
seed();

function parseJson(value, fallback) { try { return JSON.parse(value); } catch { return fallback; } }
function readSettings() { return parseJson(db.prepare("SELECT payload_json FROM settings WHERE id=1").get()?.payload_json, {}); }
function readCms() { return parseJson(db.prepare("SELECT payload_json FROM cms WHERE id=1").get()?.payload_json, {}); }
function readCategories({ includeInactive = true } = {}) {
  const where = includeInactive ? "" : "WHERE c.active=1";
  return db.prepare(`SELECT c.*,p.id AS parent_key,p.name_ar AS parent_ar,p.name_fr AS parent_fr,p.name_en AS parent_en FROM categories c LEFT JOIN categories p ON p.id=c.parent_id ${where} ORDER BY CASE c.kind WHEN 'group' THEN 0 ELSE 1 END,c.parent_id,c.name_en`).all()
    .map(c => ({ id: c.id, parentId: c.parent_id, kind: c.kind, names: { ar: c.name_ar, fr: c.name_fr, en: c.name_en }, image: c.image, active: Boolean(c.active), parentNames: c.parent_key ? { ar: c.parent_ar, fr: c.parent_fr, en: c.parent_en } : null }));
}
function effectivePrice(row) {
  const nowValue = Date.now();
  const start = row.promo_start ? Date.parse(row.promo_start) : -Infinity;
  const end = row.promo_end ? Date.parse(row.promo_end) : Infinity;
  return row.promo_enabled && row.discount_price !== null && row.discount_price < row.price && start <= nowValue && end >= nowValue ? row.discount_price : row.price;
}
function readProducts({ activeOnly = false } = {}) {
  const rows = db.prepare(`SELECT p.*,c.name_ar AS sub_ar,c.name_fr AS sub_fr,c.name_en AS sub_en,
    g.id AS group_key,g.name_ar AS group_ar,g.name_fr AS group_fr,g.name_en AS group_en
    FROM products p JOIN categories c ON c.id=p.category_id
    LEFT JOIN categories g ON g.id=COALESCE(c.parent_id,c.id)
    ${activeOnly ? "WHERE p.status='active' AND c.active=1 AND (g.active=1 OR g.active IS NULL)" : ""}
    ORDER BY p.created_at DESC`).all();
  if (!rows.length) return [];
  const ids = rows.map(row => row.id);
  const placeholders = ids.map(() => "?").join(",");
  const inventory = db.prepare(`SELECT * FROM inventory WHERE product_id IN (${placeholders}) ORDER BY size,color`).all(...ids);
  const byProduct = new Map();
  for (const item of inventory) {
    const list = byProduct.get(item.product_id) || [];
    list.push({ id: item.id, size: item.size, color: item.color, stock: item.on_hand, reserved: item.reserved, available: Math.max(0, item.on_hand - item.reserved) });
    byProduct.set(item.product_id, list);
  }
  return rows.map(row => ({
    id: row.id, key: row.key, names: { ar: row.name_ar, fr: row.name_fr, en: row.name_en },
    descriptions: { ar: row.description_ar, fr: row.description_fr, en: row.description_en },
    group: row.group_key || row.category_id, type: row.type_key, categoryId: row.category_id,
    categoryNames: { ar: row.group_ar || row.sub_ar, fr: row.group_fr || row.sub_fr, en: row.group_en || row.sub_en },
    subcategoryNames: { ar: row.sub_ar, fr: row.sub_fr, en: row.sub_en },
    images: parseJson(row.images_json, []), image: parseJson(row.images_json, [])[0] || "",
    price: effectivePrice(row), originalPrice: row.price, discountPrice: row.discount_price,
    promoStart: row.promo_start, promoEnd: row.promo_end, promoEnabled: Boolean(row.promo_enabled),
    sizes: parseJson(row.sizes_json, []), colors: parseJson(row.colors_json, []), variants: byProduct.get(row.id) || [],
    stock: (byProduct.get(row.id) || []).reduce((sum, variant) => sum + variant.stock, 0),
    status: row.status, active: row.status === "active", featured: Boolean(row.featured), isNew: Boolean(row.is_new),
    date: Date.parse(row.created_at) || 0, createdAt: row.created_at, updatedAt: row.updated_at
  }));
}
function audit(adminId, action, entity, entityId = "", details = {}) {
  db.prepare("INSERT INTO audit_log(admin_id,action,entity,entity_id,details_json,created_at) VALUES(?,?,?,?,?,?)")
    .run(adminId || null, action, entity, String(entityId), JSON.stringify(details), now());
}

module.exports = { db, rootDir, dataDir, now, parseJson, readSettings, readCms, readCategories, readProducts, effectivePrice, audit };
