const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const net = require("node:net");

const root = path.resolve(__dirname, "..");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function unusedPort() {
  const socket = net.createServer();
  await new Promise((resolve, reject) => socket.listen(0, "127.0.0.1", resolve).once("error", reject));
  const { port } = socket.address();
  await new Promise(resolve => socket.close(resolve));
  return port;
}

class ApiClient {
  constructor(base) { this.base = base; this.cookie = ""; this.csrf = ""; }
  async request(url, { method = "GET", body, headers: extraHeaders = {}, redirect = "manual" } = {}) {
    const headers = new Headers({ Accept: "application/json" });
    if (this.cookie) headers.set("Cookie", this.cookie);
    if (method !== "GET" && method !== "HEAD") headers.set("Origin", this.base);
    if (this.csrf && method !== "GET" && method !== "HEAD") headers.set("X-CSRF-Token", this.csrf);
    for (const [name, value] of new Headers(extraHeaders)) headers.set(name, value);
    let payload = body;
    if (body && !(body instanceof FormData) && typeof body !== "string") {
      headers.set("Content-Type", "application/json"); payload = JSON.stringify(body);
    }
    const response = await fetch(`${this.base}${url}`, { method, headers, body: payload, redirect });
    const cookies = response.headers.getSetCookie?.() || [];
    if (cookies.length) this.cookie = cookies.at(-1).split(";")[0];
    const text = await response.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch { data = { text }; }
    return { status: response.status, data, headers: response.headers };
  }
  async signIn(username, password) {
    const token = await this.request("/api/auth/csrf");
    assert.equal(token.status, 200);
    this.csrf = token.data.csrfToken;
    return this.request("/api/auth/login", { method: "POST", body: { username, password } });
  }
}

function productPayload(id, categoryId = "men-jackets") {
  return {
    id, categoryId,
    names: { ar: "قميص تجريبي", fr: "Chemise de test", en: "Test shirt" },
    descriptions: { ar: "وصف للاختبار", fr: "Description de test", en: "Integration test product." },
    price: 100, discountPrice: 80, promoStart: "", promoEnd: "", promoEnabled: true,
    sizes: ["S", "M"], colors: ["black"], images: ["assets/products/mens-coat.jpg"],
    initialStock: 5, status: "active", featured: true, isNew: true
  };
}

test("storefront and admin work through authenticated database-backed flows", { timeout: 90000 }, async t => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "probal-store-test-"));
  const password = "Test-Admin-" + require("node:crypto").randomBytes(12).toString("hex");
  const port = await unusedPort();
  const base = `http://127.0.0.1:${port}`;
  const env = { ...process.env, PORT: String(port), PROBAL_DATA_DIR: dataDir, PROBAL_SESSION_SECRET: require("node:crypto").randomBytes(48).toString("hex"), PROBAL_ADMIN_USERNAME: "test-admin", PROBAL_ADMIN_PASSWORD: password };
  const create = spawnSync(process.execPath, [path.join(root, "server/create-admin.js")], { cwd: root, env, encoding: "utf8" });
  assert.equal(create.status, 0, create.stderr || create.stdout);
  const server = spawn(process.execPath, [path.join(root, "server/index.js")], { cwd: root, env, stdio: ["ignore", "pipe", "pipe"] });
  let serverOutput = "";
  server.stdout.on("data", chunk => { serverOutput += chunk.toString(); });
  server.stderr.on("data", chunk => { serverOutput += chunk.toString(); });
  const uploads = [];
  try {
    let ready = false;
    for (let attempt = 0; attempt < 80; attempt++) {
      if (server.exitCode !== null) break;
      try { const response = await fetch(`${base}/health`); if (response.ok) { ready = true; break; } } catch {}
      await wait(200);
    }
    assert.ok(ready, `Server did not become ready. ${serverOutput}`);

    const visitor = new ApiClient(base);
    assert.equal((await visitor.request("/health")).data.ok, true);
    for (const page of ["/", "/men.html", "/women.html", "/kids.html", "/cart.html", "/contact.html", "/about.html"]) {
      assert.equal((await visitor.request(page)).status, 200, `${page} should load`);
    }
    assert.equal((await visitor.request("/api/public/store")).status, 200);
    assert.equal((await visitor.request("/api/admin/products")).status, 401, "admin APIs require login");
    const adminPage = await visitor.request("/admin");
    assert.equal(adminPage.status, 302, "dashboard redirects signed-out users to login");
    assert.equal(adminPage.headers.get("location"), "/admin/login");

    const admin = new ApiClient(base);
    const badLogin = await admin.signIn("test-admin", "wrong-password");
    assert.equal(badLogin.status, 401, "bad passwords are rejected");
    const login = await admin.signIn("test-admin", password);
    assert.equal(login.status, 200, login.data.error);
    admin.csrf = login.data.csrfToken;
    assert.equal((await admin.request("/api/admin/me")).data.user.role, "admin");
    assert.ok(!("password" in (await admin.request("/api/admin/me")).data.user));
    const blocked = await admin.request("/api/admin/categories", { method: "POST", headers: { "X-CSRF-Token": "invalid" }, body: { id: "bad-csrf", kind: "subcategory", parentId: "men", names: { ar: "x", fr: "x", en: "x" } } });
    assert.equal(blocked.status, 403, "writes require a valid CSRF token");

    const categoryCreate = await admin.request("/api/admin/categories", { method: "POST", body: { id: "test-category", kind: "subcategory", parentId: "men", names: { ar: "اختبار", fr: "Test", en: "Test category" }, image: "" } });
    assert.equal(categoryCreate.status, 201, categoryCreate.data.error);
    const categoryEdit = await admin.request("/api/admin/categories/test-category", { method: "PUT", body: { kind: "subcategory", parentId: "men", names: { ar: "قسم معدل", fr: "Catégorie modifiée", en: "Updated category" }, image: "" } });
    assert.equal(categoryEdit.status, 200, categoryEdit.data.error);
    assert.equal(categoryEdit.data.categories.find(item => item.id === "test-category").names.en, "Updated category");

    const created = await admin.request("/api/admin/products", { method: "POST", body: productPayload("test-shirt", "test-category") });
    assert.equal(created.status, 201, created.data.error);
    let publicStore = await visitor.request("/api/public/store");
    let product = publicStore.data.products.find(item => item.id === "test-shirt");
    assert.equal(product.price, 80, "an enabled discount is shown to customers");
    assert.equal(product.variants.find(item => item.size === "S").available, 5);
    assert.equal(product.names.ar, "قميص تجريبي");
    assert.equal(product.names.fr, "Chemise de test");
    assert.equal(product.names.en, "Test shirt");

    const updatedPayload = { ...productPayload("test-shirt", "test-category"), names: { ar: "قميص معدل", fr: "Chemise modifiée", en: "Updated shirt" }, price: 110, discountPrice: null, promoEnabled: false, initialStock: 0 };
    const updated = await admin.request("/api/admin/products/test-shirt", { method: "PUT", body: updatedPayload });
    assert.equal(updated.status, 200, updated.data.error);
    assert.equal(updated.data.product.names.en, "Updated shirt");
    assert.equal(updated.data.product.originalPrice, 110);
    const pricing = await admin.request("/api/admin/products/test-shirt/pricing", { method: "PATCH", body: { price: 120, discountPrice: 90, promoStart: "", promoEnd: "", promoEnabled: true } });
    assert.equal(pricing.status, 200, pricing.data.error);
    assert.equal(pricing.data.product.price, 90);
    const badPrice = await admin.request("/api/admin/products/test-shirt/pricing", { method: "PATCH", body: { price: 50, discountPrice: 60, promoEnabled: true } });
    assert.equal(badPrice.status, 400, "invalid discounts are rejected");
    const inactive = await admin.request("/api/admin/products/test-shirt/status", { method: "PATCH", body: { status: "inactive" } });
    assert.equal(inactive.status, 200);
    assert.equal((await visitor.request("/api/public/store")).data.products.some(item => item.id === "test-shirt"), false);
    assert.equal((await admin.request("/api/admin/products/test-shirt/status", { method: "PATCH", body: { status: "active" } })).status, 200);

    const settings = await admin.request("/api/admin/settings", { method: "PUT", body: { storeName: "PROBAL", whatsappNumber: "212612345678", phone: "+212 612 345 678", email: "owner@example.test", shippingFee: 25, freeShippingThreshold: 500, availability: "open", instagram: "", facebook: "", tiktok: "" } });
    assert.equal(settings.status, 200, settings.data.error);
    const inventory = await admin.request("/api/admin/inventory");
    const variant = inventory.data.variants.find(item => item.productId === "test-shirt" && item.size === "S");
    const adjust = await admin.request(`/api/admin/inventory/${encodeURIComponent(variant.id)}/adjust`, { method: "POST", body: { delta: 3, reason: "Integration test receipt" } });
    assert.equal(adjust.status, 200, adjust.data.error);
    assert.equal(adjust.data.onHand, 8);

    const order = await visitor.request("/api/public/orders", { method: "POST", body: { name: "Test Customer", phone: "+212612345678", city: "Rabat", address: "Test street 1", language: "en", items: [{ productId: "test-shirt", size: "S", color: "black", quantity: 2 }] } });
    assert.equal(order.status, 201, order.data.error);
    assert.equal(order.data.subtotal, 180);
    assert.equal(order.data.shippingFee, 25);
    assert.match(order.data.whatsappUrl, /^https:\/\/wa\.me\//);
    publicStore = await visitor.request("/api/public/store");
    assert.equal(publicStore.data.products.find(item => item.id === "test-shirt").variants.find(item => item.size === "S").available, 6, "order quantities are reserved immediately");

    const orders = await admin.request("/api/admin/orders?search=Test%20Customer");
    assert.equal(orders.status, 200);
    assert.equal(orders.data.orders.length, 1);
    const orderId = orders.data.orders[0].id;
    assert.equal(orders.data.orders[0].items[0].quantity, 2);
    const orderDetails = await admin.request(`/api/admin/orders/${encodeURIComponent(orderId)}`);
    assert.equal(orderDetails.status, 200);
    assert.match(orderDetails.data.order.whatsappMessage, /Test Customer/);
    assert.match(orderDetails.data.order.whatsappMessage, /212612345678/);
    assert.doesNotMatch(orderDetails.data.order.whatsappMessage, /undefined/);
    for (const status of ["confirmed", "preparing", "shipped", "delivered"]) {
      const changed = await admin.request(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, { method: "PATCH", body: { status } });
      assert.equal(changed.status, 200, `${status}: ${changed.data.error}`);
    }
    const overview = await admin.request("/api/admin/overview");
    assert.equal(overview.data.completed, 1);
    assert.equal(overview.data.sales, 205);

    const secondOrder = await visitor.request("/api/public/orders", { method: "POST", body: { name: "Cancel Customer", phone: "212612345678", city: "Rabat", address: "Second street", language: "fr", items: [{ productId: "test-shirt", size: "S", color: "black", quantity: 1 }] } });
    assert.equal(secondOrder.status, 201, secondOrder.data.error);
    const cancelled = await admin.request(`/api/admin/orders/${encodeURIComponent(secondOrder.data.orderId)}/status`, { method: "PATCH", body: { status: "cancelled" } });
    assert.equal(cancelled.status, 200, cancelled.data.error);
    const filtered = await admin.request(`/api/admin/orders?status=delivered&from=${new Date().toISOString().slice(0,10)}&to=${new Date().toISOString().slice(0,10)}`);
    assert.equal(filtered.data.orders.length, 1, "status and date filters return matching orders");
    const oversell = await visitor.request("/api/public/orders", { method: "POST", body: { name: "Stock Test", phone: "212612345678", city: "Rabat", address: "Third street", items: [{ productId: "test-shirt", size: "S", color: "black", quantity: 7 }] } });
    assert.equal(oversell.status, 409, "orders cannot exceed available stock");

    const cmsData = { home: { title1: { ar: "عنوان عربي", fr: "Titre français", en: "English headline" }, title2: { ar: "سطر", fr: "Ligne", en: "Second line" }, intro: { ar: "مقدمة", fr: "Introduction", en: "Welcome to PROBAL." }, image: "", promoTitle: { ar: "عرض", fr: "Offre", en: "New season" }, promoText: { ar: "تفاصيل", fr: "Détails", en: "Discover the new collection." } }, about: { title: { ar: "من نحن", fr: "À propos", en: "About us" }, body: { ar: "نبذة عن المتجر", fr: "Notre histoire", en: "A testable brand story." } }, footer: { text: { ar: "نص", fr: "Texte", en: "Footer content" } } };
    const cms = await admin.request("/api/admin/cms", { method: "PUT", body: { cms: cmsData } });
    assert.equal(cms.status, 200, cms.data.error);
    publicStore = await visitor.request("/api/public/store");
    assert.equal(publicStore.data.cms.home.title1.en, "English headline");
    assert.equal(publicStore.data.cms.about.body.fr, "Notre histoire");
    assert.equal(publicStore.data.settings.shippingFee, 25);

    const fulfillmentPassword = "Test-Order-" + require("node:crypto").randomBytes(12).toString("hex");
    const addedUser = await admin.request("/api/admin/users", { method: "POST", body: { username: "order-test", password: fulfillmentPassword, role: "fulfillment" } });
    assert.equal(addedUser.status, 201, addedUser.data.error);
    const fulfillment = new ApiClient(base);
    const fulfillmentLogin = await fulfillment.signIn("order-test", fulfillmentPassword);
    assert.equal(fulfillmentLogin.status, 200);
    fulfillment.csrf = fulfillmentLogin.data.csrfToken;
    const deniedStoreEdit = await fulfillment.request("/api/admin/settings", { method: "PUT", body: { storeName: "Unauthorized edit" } });
    assert.equal(deniedStoreEdit.status, 403, "role permissions protect store settings");
    assert.equal((await fulfillment.request("/api/admin/orders")).status, 200, "fulfillment can manage orders");
    assert.equal((await admin.request(`/api/admin/users/${addedUser.data.users.find(user => user.username === "order-test").id}`, { method: "DELETE" })).status, 200);

    const uploadedImage = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a2ioAAAAASUVORK5CYII=", "base64");
    const uploadForm = new FormData(); uploadForm.append("images", new Blob([uploadedImage], { type: "image/png" }), "pixel.png");
    const upload = await admin.request("/api/admin/uploads", { method: "POST", body: uploadForm });
    assert.equal(upload.status, 201, upload.data.error);
    uploads.push(...upload.data.files);
    const imageUrl = upload.data.files[0];
    assert.equal((await visitor.request(imageUrl)).status, 200, "validated uploads are served as store images");

    const withHistoryDelete = await admin.request("/api/admin/products/test-shirt", { method: "DELETE" });
    assert.equal(withHistoryDelete.status, 409, "products with order history cannot be hard-deleted");
    const movedProduct = await admin.request("/api/admin/products/test-shirt", { method: "PUT", body: { ...updatedPayload, categoryId: "men-jackets", status: "inactive" } });
    assert.equal(movedProduct.status, 200, movedProduct.data.error);
    const deleteUnusedCategory = await admin.request("/api/admin/categories/test-category", { method: "DELETE" });
    assert.equal(deleteUnusedCategory.status, 200, deleteUnusedCategory.data.error);

    const unusedGroupCreate = await admin.request("/api/admin/categories", { method: "POST", body: { id: "unused-group", kind: "group", names: { ar: "قسم فارغ", fr: "Groupe vide", en: "Unused group" }, image: "" } });
    assert.equal(unusedGroupCreate.status, 201, unusedGroupCreate.data.error);
    const deleteUnusedGroup = await admin.request("/api/admin/categories/unused-group", { method: "DELETE" });
    assert.equal(deleteUnusedGroup.status, 200, deleteUnusedGroup.data.error);

    const deleteProduct = await admin.request("/api/admin/products", { method: "POST", body: productPayload("delete-me") });
    assert.equal(deleteProduct.status, 201, deleteProduct.data.error);
    assert.equal((await admin.request("/api/admin/products/delete-me", { method: "DELETE" })).status, 200);
    assert.ok((await admin.request("/api/admin/activity")).data.events.length >= 10, "important administrative and order actions are audited");
  } finally {
    if (server.exitCode === null) {
      server.kill("SIGTERM");
      await Promise.race([new Promise(resolve => server.once("exit", resolve)), wait(6000)]);
    }
    for (const url of uploads) {
      const filename = path.basename(url);
      const uploadPath = path.join(root, "assets", "uploads", filename);
      if (fs.existsSync(uploadPath)) fs.unlinkSync(uploadPath);
    }
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});
