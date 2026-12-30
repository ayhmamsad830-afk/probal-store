(() => {
  "use strict";
  const languageKey = "probal_admin_language";
  const themeKey = "probal_admin_theme";
  const dictionaries = {
    en: {
      workspace:"WORKSPACE",storeSetup:"STORE SETUP",overview:"Overview",products:"Products",categories:"Categories",pricing:"Pricing & offers",inventory:"Inventory",orders:"Orders",whatsapp:"WhatsApp",content:"Website content",settings:"Store settings",activity:"Activity log",users:"Administrators",storeHealth:"Store health",storeHealthHint:"Keep product details and stock up to date.",viewStore:"View storefront",adminPanel:"PROBAL ADMIN",globalSearch:"Search products and orders…",welcome:"Welcome back",dashboardSubtitle:"Here’s what’s happening in your store.",totalProducts:"Total products",totalOrders:"Total orders",pendingOrders:"Pending orders",totalSales:"Sales delivered",lowStock:"Low stock options",stockUnits:"Units on hand",confirmedOrders:"Confirmed",completedOrders:"Delivered",salesOverview:"Sales overview",lastSevenDays:"Delivered sales over the last seven days",latestOrders:"Latest orders",recentActivity:"Recent activity",quickActions:"Quick actions",addProduct:"Add a product",viewOrders:"View orders",manageInventory:"Manage stock",noOrders:"No orders yet",noActivity:"No recent activity",allProducts:"All products",addNewProduct:"Add product",searchProducts:"Search products…",allStatuses:"All statuses",active:"Active",inactive:"Inactive",edit:"Edit",delete:"Delete",regularPrice:"Regular price",discountPrice:"Sale price",price:"Price",category:"Category",stock:"Stock",status:"Status",actions:"Actions",name:"Name",description:"Description",featured:"Featured",newArrival:"New arrival",save:"Save changes",cancel:"Cancel",add:"Add",close:"Close",productDetails:"Product details",productName:"Product name",productDescription:"Description",productId:"Product ID",sizes:"Sizes",colors:"Colors",imageUpload:"Product images",uploadHint:"Choose JPEG, PNG, or WebP images, up to 5 MB each.",promoEnabled:"Promotion enabled",promoStart:"Promotion starts",promoEnd:"Promotion ends",initialStock:"Starting stock per size and color",stockValues:"Use commas to separate sizes and colors.",categoryName:"Category name",parentCategory:"Parent category",addCategory:"Add category",editCategory:"Edit category",kind:"Type",groupCategory:"Main category",subCategory:"Subcategory",image:"Image",adjustStock:"Adjust stock",quantityChange:"Quantity change (+ or −)",reason:"Reason",available:"Available",reserved:"Reserved",onHand:"On hand",low:"Low stock",allOrders:"All orders",searchOrders:"Search by customer, phone or order…",dateFrom:"From date",dateTo:"To date",order:"Order",customer:"Customer",date:"Date",total:"Total",details:"Details",contactCustomer:"Contact customer",orderItems:"Items ordered",customerInformation:"Customer information",orderMessage:"WhatsApp message",updateStatus:"Update status",new:"New",pending:"Pending",confirmed:"Confirmed",preparing:"Preparing",shipped:"Shipped",delivered:"Delivered",cancelled:"Cancelled",whatsappTitle:"WhatsApp ordering",whatsappIntro:"Set the store number and translated order messages.",whatsappNumber:"International WhatsApp number",templates:"Order message templates",contentTitle:"Homepage and about page",contentIntro:"Edit the storefront text in Arabic, French, and English.",homeTitle:"Homepage title",homeSubtitle:"Homepage highlighted line",homeIntro:"Homepage introduction",promoTitle:"Promotion heading",promoText:"Promotion text",aboutTitle:"About page title",aboutText:"About page content",footerText:"Footer text",heroImage:"Homepage image",uploadImage:"Upload image",settingsTitle:"Store profile",settingsIntro:"Contact details, delivery, status, and logo.",storeName:"Store name",phone:"Contact phone",email:"Contact email",currency:"Currency",shippingFee:"Shipping fee (MAD)",freeShipping:"Free shipping from (MAD)",availability:"Store availability",open:"Open",closed:"Closed",socialAccounts:"Social accounts",logo:"Store logo",lightMode:"Light mode",darkMode:"Dark mode",activityType:"Action",entity:"Area",actor:"Administrator",time:"Time",noResults:"No matching records.",confirmDelete:"Delete this item? This action cannot be undone.",confirmUserDelete:"Remove this administrator?",saveSuccess:"Changes saved.",deleteSuccess:"Deleted.",uploadSuccess:"Image uploaded.",stockAdjusted:"Stock adjusted.",loading:"Loading…",profileUsers:"Administrator accounts",addUser:"Add administrator",role:"Role",password:"Temporary password (14+ characters)",administrator:"Administrator",editorRole:"Editor",fulfillmentRole:"Order manager",lastAdmin:"At least one administrator must remain.",signOut:"Sign out",allLanguagesRequired:"Fill all three languages.",noImage:"No image",enable:"Enable",disable:"Disable",search:"Search",reset:"Reset",processing:"Saving…",deliveredRevenue:"Completed sales",productCount:"products",orderCount:"orders",imageLimit:"Maximum 8 images per upload.",whatsappTemplatesHint:"Available placeholders: {orderId}, {name}, {phone}, {address}, {items}, {total}.",shippingNote:"Orders above the free-shipping threshold have no shipping fee.",categoryUsed:"Categories with products or subcategories cannot be deleted.",productDeleteBlocked:"Products with order history must be deactivated instead.",activityCreated:"created",activityUpdated:"updated",activityDeleted:"deleted",activityPrice_changed:"changed a price",activityStock_adjusted:"adjusted stock",activityStatus_changed:"changed an order status",activityCreated_public:"received a customer order",activityUploaded:"uploaded images",activityLogin:"signed in",activityLogout:"signed out"
    },
    fr: {
      workspace:"ESPACE DE TRAVAIL",storeSetup:"CONFIGURATION",overview:"Vue d’ensemble",products:"Produits",categories:"Catégories",pricing:"Prix et promotions",inventory:"Stock",orders:"Commandes",whatsapp:"WhatsApp",content:"Contenu du site",settings:"Paramètres",activity:"Journal d’activité",users:"Administrateurs",storeHealth:"État de la boutique",storeHealthHint:"Tenez les produits et le stock à jour.",viewStore:"Voir la boutique",adminPanel:"ADMIN PROBAL",globalSearch:"Rechercher produits et commandes…",welcome:"Bon retour",dashboardSubtitle:"Voici l’activité de votre boutique.",totalProducts:"Produits",totalOrders:"Commandes",pendingOrders:"En attente",totalSales:"Ventes livrées",lowStock:"Options en stock faible",stockUnits:"Articles en stock",confirmedOrders:"Confirmées",completedOrders:"Livrées",salesOverview:"Ventes",lastSevenDays:"Ventes livrées sur les sept derniers jours",latestOrders:"Dernières commandes",recentActivity:"Activité récente",quickActions:"Actions rapides",addProduct:"Ajouter un produit",viewOrders:"Voir les commandes",manageInventory:"Gérer le stock",noOrders:"Aucune commande",noActivity:"Aucune activité récente",allProducts:"Tous les produits",addNewProduct:"Ajouter un produit",searchProducts:"Rechercher un produit…",allStatuses:"Tous les statuts",active:"Actif",inactive:"Inactif",edit:"Modifier",delete:"Supprimer",regularPrice:"Prix normal",discountPrice:"Prix promotionnel",price:"Prix",category:"Catégorie",stock:"Stock",status:"Statut",actions:"Actions",name:"Nom",description:"Description",featured:"À la une",newArrival:"Nouveauté",save:"Enregistrer",cancel:"Annuler",add:"Ajouter",close:"Fermer",productDetails:"Détails du produit",productName:"Nom du produit",productDescription:"Description",productId:"Identifiant",sizes:"Tailles",colors:"Couleurs",imageUpload:"Images du produit",uploadHint:"JPEG, PNG ou WebP, 5 Mo maximum par image.",promoEnabled:"Promotion activée",promoStart:"Début de la promotion",promoEnd:"Fin de la promotion",initialStock:"Stock initial par taille et couleur",stockValues:"Séparez tailles et couleurs par des virgules.",categoryName:"Nom de la catégorie",parentCategory:"Catégorie principale",addCategory:"Ajouter une catégorie",editCategory:"Modifier la catégorie",kind:"Type",groupCategory:"Catégorie principale",subCategory:"Sous-catégorie",image:"Image",adjustStock:"Ajuster le stock",quantityChange:"Variation (+ ou −)",reason:"Motif",available:"Disponible",reserved:"Réservé",onHand:"En stock",low:"Stock faible",allOrders:"Toutes les commandes",searchOrders:"Client, téléphone ou commande…",dateFrom:"Du",dateTo:"Au",order:"Commande",customer:"Client",date:"Date",total:"Total",details:"Détails",contactCustomer:"Contacter le client",orderItems:"Articles commandés",customerInformation:"Informations client",orderMessage:"Message WhatsApp",updateStatus:"Changer le statut",new:"Nouvelle",pending:"En attente",confirmed:"Confirmée",preparing:"En préparation",shipped:"Expédiée",delivered:"Livrée",cancelled:"Annulée",whatsappTitle:"Commandes WhatsApp",whatsappIntro:"Configurez le numéro et les messages traduits.",whatsappNumber:"Numéro WhatsApp international",templates:"Modèles de message",contentTitle:"Accueil et page à propos",contentIntro:"Modifiez les textes en arabe, français et anglais.",homeTitle:"Titre de l’accueil",homeSubtitle:"Ligne mise en avant",homeIntro:"Introduction de l’accueil",promoTitle:"Titre promotionnel",promoText:"Texte promotionnel",aboutTitle:"Titre de la page à propos",aboutText:"Contenu de la page à propos",footerText:"Texte du pied de page",heroImage:"Image d’accueil",uploadImage:"Téléverser une image",settingsTitle:"Profil de la boutique",settingsIntro:"Coordonnées, livraison, disponibilité et logo.",storeName:"Nom de la boutique",phone:"Téléphone",email:"E-mail",currency:"Devise",shippingFee:"Frais de livraison (MAD)",freeShipping:"Livraison gratuite dès (MAD)",availability:"Disponibilité",open:"Ouverte",closed:"Fermée",socialAccounts:"Réseaux sociaux",logo:"Logo",lightMode:"Mode clair",darkMode:"Mode sombre",activityType:"Action",entity:"Zone",actor:"Administrateur",time:"Date",noResults:"Aucun résultat.",confirmDelete:"Supprimer cet élément ? Cette action est irréversible.",confirmUserDelete:"Supprimer cet administrateur ?",saveSuccess:"Modifications enregistrées.",deleteSuccess:"Élément supprimé.",uploadSuccess:"Image téléversée.",stockAdjusted:"Stock ajusté.",loading:"Chargement…",profileUsers:"Comptes administrateurs",addUser:"Ajouter un administrateur",role:"Rôle",password:"Mot de passe temporaire (14+ caractères)",administrator:"Administrateur",editorRole:"Éditeur",fulfillmentRole:"Gestionnaire de commandes",lastAdmin:"Un administrateur doit rester.",signOut:"Déconnexion",allLanguagesRequired:"Remplissez les trois langues.",noImage:"Sans image",enable:"Activer",disable:"Désactiver",search:"Rechercher",reset:"Réinitialiser",processing:"Enregistrement…",deliveredRevenue:"Ventes terminées",productCount:"produits",orderCount:"commandes",imageLimit:"8 images maximum par envoi.",whatsappTemplatesHint:"Variables : {orderId}, {name}, {phone}, {address}, {items}, {total}.",shippingNote:"Les commandes dépassant le seuil sont livrées gratuitement.",categoryUsed:"Une catégorie utilisée ne peut pas être supprimée.",productDeleteBlocked:"Désactivez les produits ayant un historique de commandes.",activityCreated:"a créé",activityUpdated:"a modifié",activityDeleted:"a supprimé",activityPrice_changed:"a modifié un prix",activityStock_adjusted:"a ajusté le stock",activityStatus_changed:"a modifié un statut",activityCreated_public:"a reçu une commande",activityUploaded:"a téléversé des images",activityLogin:"s’est connecté",activityLogout:"s’est déconnecté"
    },
    ar: {
      workspace:"مساحة العمل",storeSetup:"إعداد المتجر",overview:"نظرة عامة",products:"المنتجات",categories:"الأقسام",pricing:"الأسعار والعروض",inventory:"المخزون",orders:"الطلبات",whatsapp:"واتساب",content:"محتوى الموقع",settings:"إعدادات المتجر",activity:"سجل النشاط",users:"المسؤولون",storeHealth:"حالة المتجر",storeHealthHint:"حدّث المنتجات وكميات المخزون باستمرار.",viewStore:"عرض المتجر",adminPanel:"إدارة بروبال",globalSearch:"ابحث عن منتج أو طلب…",welcome:"مرحباً بعودتك",dashboardSubtitle:"إليك آخر ما يحدث في متجرك.",totalProducts:"إجمالي المنتجات",totalOrders:"إجمالي الطلبات",pendingOrders:"طلبات قيد الانتظار",totalSales:"المبيعات المسلّمة",lowStock:"خيارات منخفضة المخزون",stockUnits:"وحدات في المخزون",confirmedOrders:"مؤكدة",completedOrders:"مسلّمة",salesOverview:"نظرة على المبيعات",lastSevenDays:"المبيعات المسلّمة خلال آخر 7 أيام",latestOrders:"أحدث الطلبات",recentActivity:"النشاط الأخير",quickActions:"إجراءات سريعة",addProduct:"إضافة منتج",viewOrders:"عرض الطلبات",manageInventory:"إدارة المخزون",noOrders:"لا توجد طلبات بعد",noActivity:"لا يوجد نشاط حديث",allProducts:"كل المنتجات",addNewProduct:"إضافة منتج",searchProducts:"ابحث عن المنتجات…",allStatuses:"كل الحالات",active:"نشط",inactive:"غير نشط",edit:"تعديل",delete:"حذف",regularPrice:"السعر الأصلي",discountPrice:"سعر العرض",price:"السعر",category:"القسم",stock:"المخزون",status:"الحالة",actions:"الإجراءات",name:"الاسم",description:"الوصف",featured:"مميز",newArrival:"جديد",save:"حفظ التغييرات",cancel:"إلغاء",add:"إضافة",close:"إغلاق",productDetails:"تفاصيل المنتج",productName:"اسم المنتج",productDescription:"الوصف",productId:"معرف المنتج",sizes:"المقاسات",colors:"الألوان",imageUpload:"صور المنتج",uploadHint:"JPEG أو PNG أو WebP، حتى 5 ميغابايت للصورة.",promoEnabled:"تفعيل العرض",promoStart:"بداية العرض",promoEnd:"نهاية العرض",initialStock:"الكمية الأولية لكل مقاس ولون",stockValues:"افصل المقاسات والألوان بفواصل.",categoryName:"اسم القسم",parentCategory:"القسم الرئيسي",addCategory:"إضافة قسم",editCategory:"تعديل القسم",kind:"النوع",groupCategory:"قسم رئيسي",subCategory:"قسم فرعي",image:"الصورة",adjustStock:"تعديل المخزون",quantityChange:"تغيير الكمية (+ أو −)",reason:"السبب",available:"المتاح",reserved:"محجوز",onHand:"في المخزون",low:"منخفض",allOrders:"كل الطلبات",searchOrders:"ابحث بالعميل أو الهاتف أو رقم الطلب…",dateFrom:"من تاريخ",dateTo:"إلى تاريخ",order:"الطلب",customer:"العميل",date:"التاريخ",total:"الإجمالي",details:"التفاصيل",contactCustomer:"تواصل مع العميل",orderItems:"المنتجات المطلوبة",customerInformation:"بيانات العميل",orderMessage:"رسالة واتساب",updateStatus:"تغيير الحالة",new:"جديد",pending:"قيد الانتظار",confirmed:"مؤكد",preparing:"قيد التحضير",shipped:"تم الشحن",delivered:"تم التسليم",cancelled:"ملغي",whatsappTitle:"طلبات واتساب",whatsappIntro:"أدخل رقم المتجر ورسائل الطلب بثلاث لغات.",whatsappNumber:"رقم واتساب الدولي",templates:"قوالب رسائل الطلب",contentTitle:"الصفحة الرئيسية وصفحة من نحن",contentIntro:"حرر النصوص بالعربية والفرنسية والإنجليزية.",homeTitle:"عنوان الرئيسية",homeSubtitle:"السطر البارز",homeIntro:"مقدمة الرئيسية",promoTitle:"عنوان ترويجي",promoText:"النص الترويجي",aboutTitle:"عنوان من نحن",aboutText:"محتوى من نحن",footerText:"نص التذييل",heroImage:"صورة الرئيسية",uploadImage:"رفع صورة",settingsTitle:"بيانات المتجر",settingsIntro:"معلومات التواصل والتوصيل وحالة المتجر والشعار.",storeName:"اسم المتجر",phone:"هاتف التواصل",email:"البريد الإلكتروني",currency:"العملة",shippingFee:"رسوم التوصيل (درهم)",freeShipping:"التوصيل المجاني ابتداءً من (درهم)",availability:"حالة المتجر",open:"مفتوح",closed:"مغلق",socialAccounts:"حسابات التواصل الاجتماعي",logo:"شعار المتجر",lightMode:"الوضع الفاتح",darkMode:"الوضع الداكن",activityType:"الإجراء",entity:"القسم",actor:"المسؤول",time:"الوقت",noResults:"لا توجد نتائج مطابقة.",confirmDelete:"هل تريد حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.",confirmUserDelete:"هل تريد حذف هذا المسؤول؟",saveSuccess:"تم حفظ التغييرات.",deleteSuccess:"تم الحذف.",uploadSuccess:"تم رفع الصورة.",stockAdjusted:"تم تعديل المخزون.",loading:"جارٍ التحميل…",profileUsers:"حسابات المسؤولين",addUser:"إضافة مسؤول",role:"الصلاحية",password:"كلمة مرور مؤقتة (14 حرفاً على الأقل)",administrator:"مسؤول",editorRole:"محرر",fulfillmentRole:"مدير الطلبات",lastAdmin:"يجب الإبقاء على مسؤول واحد على الأقل.",signOut:"تسجيل الخروج",allLanguagesRequired:"املأ الحقول باللغات الثلاث.",noImage:"لا توجد صورة",enable:"تفعيل",disable:"تعطيل",search:"بحث",reset:"إعادة ضبط",processing:"جارٍ الحفظ…",deliveredRevenue:"المبيعات المكتملة",productCount:"منتج",orderCount:"طلب",imageLimit:"8 صور كحد أقصى في كل عملية رفع.",whatsappTemplatesHint:"المتغيرات: {orderId}، {name}، {phone}، {address}، {items}، {total}.",shippingNote:"تكون الطلبات فوق حد التوصيل المجاني دون رسوم.",categoryUsed:"لا يمكن حذف قسم يحتوي منتجات أو أقساماً فرعية.",productDeleteBlocked:"عطّل المنتج إذا كان له سجل طلبات.",activityCreated:"أضاف",activityUpdated:"عدّل",activityDeleted:"حذف",activityPrice_changed:"غيّر السعر",activityStock_adjusted:"عدّل المخزون",activityStatus_changed:"غيّر حالة الطلب",activityCreated_public:"استقبل طلباً جديداً",activityUploaded:"رفع صوراً",activityLogin:"سجّل الدخول",activityLogout:"سجّل الخروج"
    }
  };
  dictionaries.en.discountPercent = "Discount %";
  dictionaries.fr.discountPercent = "Remise %";
  dictionaries.ar.discountPercent = "نسبة الخصم";
  const pageTitles = { overview:"overview", products:"products", categories:"categories", pricing:"pricing", inventory:"inventory", orders:"orders", whatsapp:"whatsapp", content:"content", settings:"settings", activity:"activity", users:"users" };
  const statusKeys = ["new", "pending", "confirmed", "preparing", "shipped", "delivered", "cancelled"];
  const transitions = { new:["pending","confirmed","cancelled"], pending:["confirmed","cancelled"], confirmed:["preparing","cancelled"], preparing:["shipped","cancelled"], shipped:["delivered"], delivered:[], cancelled:[] };
  const state = { lang: localStorage.getItem(languageKey) || "en", theme: localStorage.getItem(themeKey) || "light", user: null, csrf: "", page: "overview", overview: null, products: [], categories: [], orders: [], inventory: [], settings: null, cms: null, events: [], users: [], productSearch: "", productStatus: "", orderFilter: { status: "", search: "", from: "", to: "" }, sort: { key: "createdAt", direction: "desc" }, uploadedImages: [], modalImage: "" };
  const byId = id => document.getElementById(id);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const tr = key => dictionaries[state.lang]?.[key] ?? dictionaries.en[key] ?? key;
  const locale = () => state.lang === "ar" ? "ar-MA" : state.lang === "fr" ? "fr-MA" : "en-MA";
  const money = value => new Intl.NumberFormat(locale(), { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(Number(value || 0));
  const dateTime = value => value ? new Intl.DateTimeFormat(locale(), { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "—";
  const localized = object => object?.[state.lang] || object?.en || object?.fr || object?.ar || "";
  const json = async (url, options = {}) => {
    const method = String(options.method || "GET").toUpperCase();
    const headers = new Headers(options.headers || {});
    if (method !== "GET" && method !== "HEAD") headers.set("X-CSRF-Token", state.csrf);
    if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
    const response = await fetch(url, { credentials: "same-origin", ...options, method, headers });
    let data = {};
    try { data = await response.json(); } catch {}
    if (response.status === 401) { location.assign("/admin/login"); throw new Error(data.error || "Sign in again."); }
    if (!response.ok) throw new Error(data.error || "The request could not be completed.");
    return data;
  };
  let toastTimer;
  function toast(message, error = false) {
    const node = byId("toast"); node.textContent = message; node.classList.toggle("error", error); node.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove("show"), 3200);
  }
  function setLanguage(language) {
    state.lang = dictionaries[language] ? language : "en";
    document.documentElement.lang = state.lang; document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", state.lang === "ar");
    byId("languageSelect").value = state.lang; localStorage.setItem(languageKey, state.lang);
    document.querySelectorAll("[data-i18n]").forEach(node => { node.textContent = tr(node.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(node => { node.placeholder = tr(node.dataset.i18nPlaceholder); });
    document.title = `PROBAL Admin · ${tr(pageTitles[state.page] || "overview")}`;
    renderPage();
  }
  function applyTheme(theme) { state.theme = theme === "dark" ? "dark" : "light"; document.body.dataset.theme = state.theme; localStorage.setItem(themeKey, state.theme); byId("themeToggle").title = tr(state.theme === "dark" ? "lightMode" : "darkMode"); }
  function setPage(page) {
    state.page = pageTitles[page] ? page : "overview";
    document.querySelectorAll(".side-link").forEach(button => button.classList.toggle("active", button.dataset.page === state.page));
    byId("pageTitle").textContent = tr(pageTitles[state.page]);
    document.title = `PROBAL Admin · ${tr(pageTitles[state.page])}`;
    byId("sidebar").classList.remove("open"); renderPage();
  }
  async function refreshOverview() { state.overview = await json("/api/admin/overview"); byId("productNavCount").textContent = state.overview.products; byId("orderNavCount").textContent = state.overview.orders; byId("lowStockNavCount").textContent = state.overview.lowStock; }
  async function refreshProducts() { state.products = (await json("/api/admin/products")).products; }
  async function refreshCategories() { state.categories = (await json("/api/admin/categories")).categories; }
  async function refreshOrders() { const query = new URLSearchParams(Object.entries(state.orderFilter).filter(([,value]) => value)); state.orders = (await json(`/api/admin/orders?${query}`)).orders; }
  async function refreshInventory() { state.inventory = (await json("/api/admin/inventory")).variants; }
  async function refreshSettings() { state.settings = (await json("/api/admin/settings")).settings; }
  async function refreshCms() { state.cms = (await json("/api/admin/cms")).cms; }
  async function refreshEvents() { state.events = (await json("/api/admin/activity")).events; }
  async function refreshUsers() { state.users = (await json("/api/admin/users")).users; }
  function productStatus(product) { return product.status === "active" ? `<span class="badge green">${tr("active")}</span>` : `<span class="badge gray">${tr("inactive")}</span>`; }
  function statusBadge(status) { const cls = ["confirmed", "delivered"].includes(status) ? "green" : status === "cancelled" ? "red" : ["new", "pending"].includes(status) ? "" : "gray"; return `<span class="badge ${cls}">${tr(status)}</span>`; }

  function chartSvg(trend = []) {
    const values = Array.from({ length: 7 }, (_, i) => {
      const day = new Date(); day.setDate(day.getDate() - 6 + i); const key = day.toISOString().slice(0, 10);
      return { date: key, total: Number(trend.find(row => row.date === key)?.total || 0) };
    });
    const max = Math.max(1, ...values.map(value => value.total));
    const points = values.map((value, i) => `${34 + i * 105},${172 - value.total / max * 125}`).join(" ");
    const area = `34,172 ${points} 664,172`;
    return `<svg viewBox="0 0 700 210" role="img" aria-label="${esc(tr("salesOverview"))}"><defs><linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#bd9860"/><stop offset="1" stop-color="#bd9860" stop-opacity="0"/></linearGradient></defs><line class="chart-grid" x1="28" y1="48" x2="680" y2="48"/><line class="chart-grid" x1="28" y1="108" x2="680" y2="108"/><line class="chart-grid" x1="28" y1="172" x2="680" y2="172"/><polygon class="chart-area" points="${area}"/><polyline class="chart-line" points="${points}"/>${values.map((value,i)=>`<circle class="chart-dot" cx="${34+i*105}" cy="${172-value.total/max*125}" r="4"/><text class="chart-label" x="${34+i*105}" y="198" text-anchor="middle">${esc(new Intl.DateTimeFormat(locale(),{weekday:"short"}).format(new Date(`${value.date}T12:00:00`)))}</text>`).join("")}</svg>`;
  }
  function renderOverview() {
    const o = state.overview || {};
    const stats = [["totalProducts", o.products, "▦", tr("productCount")], ["totalOrders", o.orders, "▣", tr("orderCount")], ["pendingOrders", o.pending, "◷", `${o.confirmed || 0} ${tr("confirmedOrders").toLowerCase()}`], ["totalSales", money(o.sales), "◈", tr("completedOrders")]];
    const orders = o.latestOrders || [];
    const activity = o.latestActivity || [];
    return `<div class="welcome-row"><div><span class="eyebrow">${tr("adminPanel")}</span><h2>${tr("welcome")}, ${esc(state.user?.username || "")}</h2><p>${tr("dashboardSubtitle")}</p></div><a class="secondary-button" href="/" target="_blank" rel="noopener">${tr("viewStore")} ↗</a></div>
      <div class="stat-grid">${stats.map(([key,value,icon,note])=>`<article class="stat-card"><div class="stat-label"><span>${tr(key)}</span><span class="stat-icon">${icon}</span></div><strong class="stat-value">${esc(value ?? 0)}</strong><span class="stat-note">${esc(note)}</span></article>`).join("")}</div>
      <div class="stat-grid"><article class="stat-card"><div class="stat-label"><span>${tr("lowStock")}</span><span class="stat-icon">⚠</span></div><strong class="stat-value">${esc(o.lowStock || 0)}</strong><span class="stat-note">${tr("stockUnits")}: ${esc(o.stockUnits || 0)}</span></article><article class="stat-card"><div class="stat-label"><span>${tr("confirmedOrders")}</span><span class="stat-icon">✓</span></div><strong class="stat-value">${esc(o.confirmed || 0)}</strong><span class="stat-note">${tr("pendingOrders")}: ${esc(o.pending || 0)}</span></article><article class="stat-card"><div class="stat-label"><span>${tr("completedOrders")}</span><span class="stat-icon">↗</span></div><strong class="stat-value">${esc(o.completed || 0)}</strong><span class="stat-note">${tr("deliveredRevenue")}</span></article><article class="stat-card"><div class="stat-label"><span>${tr("storeHealth")}</span><span class="stat-icon">✦</span></div><strong class="stat-value" style="font-size:16px">${esc(state.settings?.availability === "closed" ? tr("closed") : tr("open"))}</strong><span class="stat-note">${esc(state.settings?.storeName || "PROBAL")}</span></article></div>
      <div class="dashboard-grid"><section class="panel"><div class="panel-heading"><div><h3>${tr("salesOverview")}</h3><p>${tr("lastSevenDays")}</p></div><span class="badge">MAD</span></div><div class="chart-wrap">${chartSvg(o.salesTrend)}</div></section>
      <section class="panel"><div class="panel-heading"><div><h3>${tr("latestOrders")}</h3><p>${o.orders || 0} ${tr("orderCount")}</p></div><button class="small-button" data-go="orders">${tr("viewOrders")} →</button></div><div class="latest-list">${orders.length ? orders.map(order=>`<div class="latest-order"><div><strong>${esc(order.customerName)}</strong><small>${esc(order.id)} · ${esc(dateTime(order.createdAt))}</small></div><div class="latest-order-side"><b>${esc(money(order.total))}</b>${statusBadge(order.status)}</div></div>`).join("") : `<div class="empty-state">${tr("noOrders")}</div>`}</div></section></div>
      <div class="dashboard-grid" style="margin-top:15px"><section class="panel"><div class="panel-heading"><div><h3>${tr("recentActivity")}</h3><p>${tr("activity")}</p></div><button class="small-button" data-go="activity">${tr("activity")} →</button></div><div class="activity-list">${activity.length ? activity.slice(0,6).map(event=>`<div class="activity-row"><span class="activity-dot"></span><span><strong>${esc(event.username || "Store")}</strong> ${esc(tr(`activity${event.action[0].toUpperCase()}${event.action.slice(1)}`) || event.action)} · ${esc(event.entityId)}</span><span>${esc(dateTime(event.createdAt))}</span></div>`).join("") : `<div class="empty-state">${tr("noActivity")}</div>`}</div></section>
      <section class="panel"><div class="panel-heading"><div><h3>${tr("quickActions")}</h3><p>${tr("storeSetup")}</p></div></div><div class="quick-actions"><button class="primary-button" data-action="new-product">＋ ${tr("addProduct")}</button><button class="secondary-button" data-go="orders">${tr("viewOrders")}</button><button class="secondary-button" data-go="inventory">${tr("manageInventory")}</button></div></section></div>`;
  }
  function productTable(products = state.products) {
    const filtered = products.filter(product => (!state.productStatus || product.status === state.productStatus) && (!state.productSearch || `${localized(product.names)} ${product.id} ${localized(product.categoryNames)}`.toLowerCase().includes(state.productSearch.toLowerCase())));
    if (!filtered.length) return `<div class="empty-state"><strong>${tr("noResults")}</strong></div>`;
    const sortValue=product=>state.sort.key==="price"?product.price:state.sort.key==="stock"?product.stock:state.sort.key==="status"?product.status:state.sort.key==="category"?localized(product.categoryNames):state.sort.key==="name"?localized(product.names):product.createdAt;
    const sorted=[...filtered].sort((a,b)=>{const av=sortValue(a),bv=sortValue(b),n=typeof av==="number"?av-bv:String(av||"").localeCompare(String(bv||""),locale());return state.sort.direction==="asc"?n:-n;});
    const th=(label,key)=>`<th><button class="table-sort" type="button" data-sort="${key}">${label}${state.sort.key===key?(state.sort.direction==="asc"?" ↑":" ↓"):""}</button></th>`;
    return `<div class="data-wrap"><table class="data-table"><thead><tr>${th(tr("productDetails"),"name")}${th(tr("category"),"category")}${th(tr("price"),"price")}${th(tr("stock"),"stock")}${th(tr("status"),"status")}<th>${tr("actions")}</th></tr></thead><tbody>${sorted.map(product=>`<tr><td><div class="product-cell"><img class="product-thumb" src="${esc(product.image)}" alt=""><span><strong>${esc(localized(product.names))}</strong><small>${esc(product.id)}</small></span></div></td><td>${esc(localized(product.subcategoryNames) || localized(product.categoryNames))}</td><td>${product.discountPrice !== null && product.discountPrice !== undefined && product.promoEnabled ? `<span class="price-old">${esc(money(product.originalPrice))}</span><br>` : ""}<strong>${esc(money(product.price))}</strong></td><td>${product.stock <= 3 ? `<span class="badge red">${product.stock} · ${tr("low")}</span>` : esc(product.stock)}</td><td>${productStatus(product)}</td><td><div class="table-actions"><button class="small-button" data-action="edit-product" data-id="${esc(product.id)}">${tr("edit")}</button><button class="small-button" data-action="toggle-product" data-id="${esc(product.id)}">${product.active ? tr("disable") : tr("enable")}</button><button class="small-button" data-action="delete-product" data-id="${esc(product.id)}" aria-label="${tr("delete")}">×</button></div></td></tr>`).join("")}</tbody></table></div>`;
  }
  function renderProducts() {
    return `<div class="table-toolbar"><div><h2>${tr("allProducts")}</h2><p>${state.products.length} ${tr("productCount")}</p></div><div class="toolbar-filters"><input class="filter-input" id="productSearch" value="${esc(state.productSearch)}" type="search" placeholder="${tr("searchProducts")}"><select class="filter-select" id="productStatus"><option value="">${tr("allStatuses")}</option><option value="active" ${state.productStatus === "active" ? "selected" : ""}>${tr("active")}</option><option value="inactive" ${state.productStatus === "inactive" ? "selected" : ""}>${tr("inactive")}</option></select><button class="primary-button" data-action="new-product">＋ ${tr("addNewProduct")}</button></div></div>${productTable()}`;
  }
  function categoryTable() {
    return `<div class="data-wrap"><table class="data-table"><thead><tr><th>${tr("categoryName")}</th><th>${tr("kind")}</th><th>${tr("parentCategory")}</th><th>${tr("status")}</th><th>${tr("actions")}</th></tr></thead><tbody>${state.categories.map(category=>`<tr><td><div class="product-cell">${category.image ? `<img class="product-thumb" src="${esc(category.image)}" alt="">` : `<span class="product-thumb" aria-hidden="true"></span>`}<span><strong>${esc(localized(category.names))}</strong><small>${esc(category.id)}</small></span></div></td><td>${tr(category.kind === "group" ? "groupCategory" : "subCategory")}</td><td>${esc(localized(category.parentNames) || "—")}</td><td>${category.active ? `<span class="badge green">${tr("active")}</span>` : `<span class="badge gray">${tr("inactive")}</span>`}</td><td><div class="table-actions"><button class="small-button" data-action="edit-category" data-id="${esc(category.id)}">${tr("edit")}</button><button class="small-button" data-action="delete-category" data-id="${esc(category.id)}">×</button></div></td></tr>`).join("")}</tbody></table></div>`;
  }
  function renderCategories() {
    return `<div class="table-toolbar"><div><h2>${tr("categories")}</h2><p>${tr("categoryUsed")}</p></div><div class="button-row"><button class="secondary-button" data-action="new-category" data-kind="subcategory">＋ ${tr("addCategory")}</button><button class="primary-button" data-action="new-category" data-kind="group">＋ ${tr("groupCategory")}</button></div></div>${categoryTable()}`;
  }
  const languages = [["ar", "العربية"], ["fr", "Français"], ["en", "English"]];
  function inputLangFields(prefix, values = {}, multiline = false, required = true) {
    return `<div class="lang-fields">${languages.map(([lang, label])=>`<label class="field"><span>${label}</span>${multiline ? `<textarea class="field-textarea" name="${prefix}_${lang}" rows="3" ${required ? "required" : ""}>${esc(values[lang])}</textarea>` : `<input class="field-input" name="${prefix}_${lang}" value="${esc(values[lang])}" ${required ? "required" : ""}>`}</label>`).join("")}</div>`;
  }
  function categoryOptions(selected = "") {
    const groups = state.categories.filter(category=>category.kind === "group" && category.active);
    return groups.map(group=>{
      const subs = state.categories.filter(category=>category.kind === "subcategory" && category.parentId === group.id && category.active);
      return `<optgroup label="${esc(localized(group.names))}"><option value="${esc(group.id)}" ${selected === group.id ? "selected" : ""}>${esc(localized(group.names))}</option>${subs.map(category=>`<option value="${esc(category.id)}" ${selected === category.id ? "selected" : ""}>${esc(localized(category.names))}</option>`).join("")}</optgroup>`;
    }).join("");
  }
  function showModal(content) { byId("modalContent").innerHTML = content; byId("modal").showModal(); }
  function closeModal() { if (byId("modal").open) byId("modal").close(); }
  function productForm(product = null) {
    state.uploadedImages = [...(product?.images || [])];
    const names = product?.names || {}, descriptions = product?.descriptions || {};
    const images = () => `<div class="image-strip">${state.uploadedImages.map(src=>`<img src="${esc(src)}" alt="">`).join("")}</div>`;
    showModal(`<h2 class="modal-title">${product ? tr("edit") : tr("addNewProduct")}</h2><p class="modal-subtitle">${tr("allLanguagesRequired")}</p>
      <form id="productForm"><div class="field-grid"><label class="field"><span>${tr("productId")}</span><input class="field-input" name="id" value="${esc(product?.id || "")}" ${product ? "readonly" : "required"} pattern="[a-z0-9][a-z0-9\\-]{1,59}" placeholder="linen-shirt"></label><label class="field"><span>${tr("category")}</span><select class="field-select" name="categoryId" required>${categoryOptions(product?.categoryId || "")}</select></label>
      <div class="field wide"><span>${tr("productName")}</span>${inputLangFields("name", names)}</div><div class="field wide"><span>${tr("productDescription")}</span>${inputLangFields("description", descriptions, true)}</div>
      <label class="field"><span>${tr("regularPrice")} · MAD</span><input class="field-input" name="price" type="number" min="0" step="1" value="${esc(product?.originalPrice ?? "")}" required></label><label class="field"><span>${tr("discountPrice")} · MAD</span><input class="field-input" name="discountPrice" type="number" min="0" step="1" value="${esc(product?.discountPrice ?? "")}"></label>
      <label class="field"><span>${tr("promoStart")}</span><input class="field-input" name="promoStart" type="datetime-local" value="${esc(product?.promoStart ? product.promoStart.slice(0,16) : "")}"></label><label class="field"><span>${tr("promoEnd")}</span><input class="field-input" name="promoEnd" type="datetime-local" value="${esc(product?.promoEnd ? product.promoEnd.slice(0,16) : "")}"></label>
      <label class="field"><span>${tr("sizes")}</span><input class="field-input" name="sizes" value="${esc(product?.sizes?.join(", ") || "")}" required placeholder="S, M, L"></label><label class="field"><span>${tr("colors")}</span><input class="field-input" name="colors" value="${esc(product?.colors?.join(", ") || "")}" required placeholder="navy, sand"></label>
      ${product ? "" : `<label class="field"><span>${tr("initialStock")}</span><input class="field-input" name="initialStock" type="number" min="0" value="0"></label>`}
      <label class="field"><span>${tr("status")}</span><select class="field-select" name="status"><option value="active" ${!product || product.status === "active" ? "selected" : ""}>${tr("active")}</option><option value="inactive" ${product?.status === "inactive" ? "selected" : ""}>${tr("inactive")}</option></select></label>
      <label class="field"><span>${tr("promoEnabled")}</span><span><input name="promoEnabled" type="checkbox" ${product?.promoEnabled ? "checked" : ""}> ${tr("enable")}</span></label><label class="field"><span>${tr("featured")}</span><span><input name="featured" type="checkbox" ${product?.featured ? "checked" : ""}> ${tr("enable")}</span></label><label class="field"><span>${tr("newArrival")}</span><span><input name="isNew" type="checkbox" ${product?.isNew ? "checked" : ""}> ${tr("enable")}</span></label>
      <div class="field wide"><span>${tr("imageUpload")}</span><label class="upload-zone"><input type="file" id="productImageInput" accept="image/jpeg,image/png,image/webp" multiple>${tr("uploadHint")} · ${tr("imageLimit")}</label>${images()}</div></div><div class="form-actions"><button class="secondary-button" type="button" data-action="close-modal">${tr("cancel")}</button><button class="primary-button" type="submit">${tr("save")}</button></div></form>`);
  }
  async function uploadImages(files) {
    const body = new FormData(); [...files].slice(0,8).forEach(file=>body.append("images",file));
    const data = await json("/api/admin/uploads", { method: "POST", body });
    return data.files;
  }
  async function saveProductForm(form) {
    const data = new FormData(form);
    const payload = {
      id: data.get("id"), categoryId: data.get("categoryId"),
      names: Object.fromEntries(languages.map(([lang])=>[lang,data.get(`name_${lang}`)])),
      descriptions: Object.fromEntries(languages.map(([lang])=>[lang,data.get(`description_${lang}`)])),
      price: data.get("price"), discountPrice: data.get("discountPrice"), promoStart: data.get("promoStart"), promoEnd: data.get("promoEnd"),
      promoEnabled: data.has("promoEnabled"), sizes: data.get("sizes"), colors: data.get("colors"), images: state.uploadedImages,
      initialStock: data.get("initialStock") || 0, status: data.get("status"), featured: data.has("featured"), isNew: data.has("isNew")
    };
    const id = form.elements.namedItem("id").value;
    await json(id && state.products.some(product=>product.id === id) ? `/api/admin/products/${encodeURIComponent(id)}` : "/api/admin/products", { method: id && state.products.some(product=>product.id === id) ? "PUT" : "POST", body: JSON.stringify(payload) });
    closeModal(); await Promise.all([refreshProducts(),refreshOverview()]); renderPage(); toast(tr("saveSuccess"));
  }
  function categoryForm(category = null, kind = "subcategory") {
    state.modalImage = category?.image || "";
    const selectedKind = category?.kind || kind;
    const parents = state.categories.filter(item=>item.kind === "group" && item.active);
    showModal(`<h2 class="modal-title">${category ? tr("editCategory") : tr("addCategory")}</h2><p class="modal-subtitle">${tr("allLanguagesRequired")}</p><form id="categoryForm" ${category ? `data-id="${esc(category.id)}"` : ""}><div class="field-grid">${category ? "" : `<label class="field"><span>${tr("productId")}</span><input class="field-input" name="id" required pattern="[a-z0-9][a-z0-9\\-]{1,59}" placeholder="women-dresses"></label>`}<label class="field"><span>${tr("kind")}</span><select class="field-select" name="kind" ${category ? "disabled" : ""}><option value="group" ${selectedKind === "group" ? "selected" : ""}>${tr("groupCategory")}</option><option value="subcategory" ${selectedKind === "subcategory" ? "selected" : ""}>${tr("subCategory")}</option></select></label><label class="field" id="parentCategoryField"><span>${tr("parentCategory")}</span><select class="field-select" name="parentId">${parents.map(item=>`<option value="${esc(item.id)}" ${item.id === category?.parentId ? "selected" : ""}>${esc(localized(item.names))}</option>`).join("")}</select></label><div class="field wide"><span>${tr("categoryName")}</span>${inputLangFields("name",category?.names || {})}</div><div class="field wide"><span>${tr("image")}</span><label class="upload-zone"><input type="file" id="categoryImageInput" accept="image/jpeg,image/png,image/webp">${tr("uploadImage")}</label><div class="image-strip">${state.modalImage ? `<img src="${esc(state.modalImage)}" alt="">` : ""}</div></div></div><div class="form-actions"><button type="button" class="secondary-button" data-action="close-modal">${tr("cancel")}</button><button class="primary-button" type="submit">${tr("save")}</button></div></form>`);
    const kindSelect = byId("categoryForm").elements.namedItem("kind");
    kindSelect.addEventListener("change",()=>{byId("parentCategoryField").hidden=kindSelect.value === "group";});
    byId("parentCategoryField").hidden=selectedKind === "group";
  }
  async function saveCategoryForm(form) {
    const data = new FormData(form), isEdit = form.dataset.id;
    const kind = form.elements.namedItem("kind").value;
    const payload = { id: data.get("id"), kind, parentId: data.get("parentId"), names: Object.fromEntries(languages.map(([lang])=>[lang,data.get(`name_${lang}`)])), image: state.modalImage };
    await json(isEdit ? `/api/admin/categories/${encodeURIComponent(isEdit)}` : "/api/admin/categories", { method: isEdit ? "PUT" : "POST", body: JSON.stringify(payload) });
    closeModal(); await Promise.all([refreshCategories(),refreshProducts()]); renderPage(); toast(tr("saveSuccess"));
  }
  function renderPricing() {
    const rows = state.products.map(product=>{const percent=product.discountPrice!==null&&product.discountPrice!==undefined&&product.originalPrice>0?Math.round((product.originalPrice-product.discountPrice)/product.originalPrice*100):null;return `<tr><td><div class="product-cell"><img class="product-thumb" src="${esc(product.image)}" alt=""><span><strong>${esc(localized(product.names))}</strong><small>${esc(product.id)}</small></span></div></td><td>${esc(localized(product.categoryNames))}</td><td><strong>${esc(money(product.originalPrice))}</strong></td><td>${product.discountPrice !== null && product.discountPrice !== undefined ? esc(money(product.discountPrice)) : "—"}</td><td>${percent===null?"—":`${percent}%`}</td><td>${product.promoEnabled ? `<span class="badge green">${tr("active")}</span>` : `<span class="badge gray">${tr("inactive")}</span>`}</td><td><button class="small-button" data-action="edit-pricing" data-id="${esc(product.id)}">${tr("edit")}</button></td></tr>`;}).join("");
    return `<div class="table-toolbar"><div><h2>${tr("pricing")}</h2><p>${tr("shippingNote")}</p></div></div><div class="data-wrap"><table class="data-table"><thead><tr><th>${tr("productDetails")}</th><th>${tr("category")}</th><th>${tr("regularPrice")}</th><th>${tr("discountPrice")}</th><th>${tr("discountPercent")}</th><th>${tr("status")}</th><th>${tr("actions")}</th></tr></thead><tbody>${rows || `<tr><td colspan="7" class="empty-state">${tr("noResults")}</td></tr>`}</tbody></table></div>`;
  }
  function pricingForm(product) {
    showModal(`<h2 class="modal-title">${tr("pricing")} · ${esc(localized(product.names))}</h2><p class="modal-subtitle">${tr("price")} · MAD</p><form id="pricingForm" data-id="${esc(product.id)}"><div class="field-grid"><label class="field"><span>${tr("regularPrice")} · MAD</span><input class="field-input" name="price" type="number" min="0" step="1" value="${esc(product.originalPrice)}" required></label><label class="field"><span>${tr("discountPrice")} · MAD</span><input class="field-input" name="discountPrice" type="number" min="0" step="1" value="${esc(product.discountPrice ?? "")}"></label><label class="field"><span>${tr("promoStart")}</span><input class="field-input" name="promoStart" type="datetime-local" value="${esc(product.promoStart ? product.promoStart.slice(0,16) : "")}"></label><label class="field"><span>${tr("promoEnd")}</span><input class="field-input" name="promoEnd" type="datetime-local" value="${esc(product.promoEnd ? product.promoEnd.slice(0,16) : "")}"></label><label class="field"><span>${tr("promoEnabled")}</span><span><input name="promoEnabled" type="checkbox" ${product.promoEnabled ? "checked" : ""}> ${tr("enable")}</span></label></div><div class="form-actions"><button type="button" class="secondary-button" data-action="close-modal">${tr("cancel")}</button><button type="submit" class="primary-button">${tr("save")}</button></div></form>`);
  }
  function renderInventory() {
    const variants = state.inventory;
    return `<div class="table-toolbar"><div><h2>${tr("inventory")}</h2><p>${variants.filter(item=>item.low).length} ${tr("lowStock").toLowerCase()}</p></div><div class="toolbar-filters"><select class="filter-select" id="inventoryFilter"><option value="all">${tr("inventory")}</option><option value="low">${tr("lowStock")}</option></select></div></div><div class="data-wrap"><table class="data-table"><thead><tr><th>${tr("productDetails")}</th><th>${tr("sizes")}</th><th>${tr("colors")}</th><th>${tr("onHand")}</th><th>${tr("reserved")}</th><th>${tr("available")}</th><th>${tr("actions")}</th></tr></thead><tbody>${variants.map(item=>`<tr data-inventory-row data-low="${item.low}"><td><div class="product-cell">${item.image ? `<img class="product-thumb" src="${esc(item.image)}" alt="">` : ""}<span><strong>${esc(localized(item.productName))}</strong><small>${esc(item.productId)}</small></span></div></td><td>${esc(item.size)}</td><td>${esc(item.color)}</td><td>${esc(item.onHand)}</td><td>${esc(item.reserved)}</td><td>${item.low ? `<span class="badge red">${esc(item.available)} · ${tr("low")}</span>` : esc(item.available)}</td><td><button class="small-button" data-action="adjust-stock" data-id="${esc(item.id)}">${tr("adjustStock")}</button></td></tr>`).join("") || `<tr><td colspan="7" class="empty-state">${tr("noResults")}</td></tr>`}</tbody></table></div>`;
  }
  function stockForm(variant) {
    showModal(`<h2 class="modal-title">${tr("adjustStock")}</h2><p class="modal-subtitle">${esc(localized(variant.productName))} · ${esc(variant.size)} · ${esc(variant.color)} · ${tr("onHand")}: ${variant.onHand}</p><form id="stockForm" data-id="${esc(variant.id)}"><div class="field-grid"><label class="field"><span>${tr("quantityChange")}</span><input class="field-input" name="delta" type="number" step="1" required placeholder="+5 or -2"></label><label class="field"><span>${tr("reason")}</span><input class="field-input" name="reason" maxlength="180" required></label></div><div class="form-actions"><button type="button" class="secondary-button" data-action="close-modal">${tr("cancel")}</button><button type="submit" class="primary-button">${tr("save")}</button></div></form>`);
  }
  function renderOrders() {
    const sortedOrders = [...state.orders].sort((a,b)=>{ const key=state.sort.key; const av=a[key]??"",bv=b[key]??""; const compared=typeof av === "number" ? av-bv : String(av).localeCompare(String(bv),locale()); return state.sort.direction === "asc" ? compared : -compared; });
    const rows = sortedOrders.map(order=>{
      const allowed = transitions[order.status] || [];
      const options = [order.status,...allowed].map(status=>`<option value="${status}" ${status === order.status ? "selected" : ""}>${tr(status)}</option>`).join("");
      return `<tr><td><strong>${esc(order.id)}</strong><small class="field-help">${esc(dateTime(order.createdAt))}</small></td><td><strong>${esc(order.customerName)}</strong><small class="field-help">${esc(order.customerPhone)}</small></td><td>${order.items.length} · ${tr("productCount")}</td><td><strong>${esc(money(order.total))}</strong></td><td>${statusBadge(order.status)}</td><td><div class="table-actions"><button class="small-button" data-action="view-order" data-id="${esc(order.id)}">${tr("details")}</button><select class="status-select" data-order-status data-id="${esc(order.id)}">${options}</select></div></td></tr>`;
    }).join("");
    const th=(label,key)=>`<th><button class="table-sort" type="button" data-sort="${key}">${label}${state.sort.key===key?(state.sort.direction==="asc"?" ↑":" ↓"):""}</button></th>`;
    return `<div class="table-toolbar"><div><h2>${tr("allOrders")}</h2><p>${state.orders.length} ${tr("orderCount")}</p></div><div class="toolbar-filters"><input class="filter-input" id="orderSearch" type="search" value="${esc(state.orderFilter.search)}" placeholder="${tr("searchOrders")}"><select class="filter-select" id="orderStatusFilter"><option value="">${tr("allStatuses")}</option>${statusKeys.map(status=>`<option value="${status}" ${state.orderFilter.status===status?"selected":""}>${tr(status)}</option>`).join("")}</select><input class="filter-input" id="orderFrom" type="date" aria-label="${tr("dateFrom")}" value="${esc(state.orderFilter.from)}"><input class="filter-input" id="orderTo" type="date" aria-label="${tr("dateTo")}" value="${esc(state.orderFilter.to)}"></div></div><div class="data-wrap"><table class="data-table"><thead><tr>${th(tr("order"),"createdAt")}${th(tr("customer"),"customerName")}<th>${tr("orderItems")}</th>${th(tr("total"),"total")}${th(tr("status"),"status")}<th>${tr("actions")}</th></tr></thead><tbody>${rows || `<tr><td colspan="6" class="empty-state">${tr("noResults")}</td></tr>`}</tbody></table></div>`;
  }
  function orderDetails(order) {
    const digits = order.customerPhone.replace(/\D/g, "");
    const phoneLink = digits.length >= 8 ? `https://wa.me/${digits}` : "";
    const statusOptions = [order.status,...(transitions[order.status]||[])].map(status=>`<option value="${status}" ${status === order.status ? "selected" : ""}>${tr(status)}</option>`).join("");
    showModal(`<h2 class="modal-title">${tr("order")} ${esc(order.id)}</h2><p class="modal-subtitle">${esc(dateTime(order.createdAt))} · ${statusBadge(order.status)}</p><div class="detail-grid"><div class="detail-card"><small>${tr("customerInformation")}</small><strong>${esc(order.customerName)}</strong><strong>${esc(order.customerPhone)}</strong><strong>${esc(order.customerEmail || "—")}</strong></div><div class="detail-card"><small>${tr("total")}</small><strong>${esc(money(order.total))}</strong><small>${tr("shippingFee")}: ${esc(money(order.shippingFee))}</small><strong>${esc(order.city)}, ${esc(order.address)}</strong></div></div><h3>${tr("orderItems")}</h3><div class="data-wrap"><table class="order-items"><thead><tr><th>${tr("name")}</th><th>${tr("sizes")}</th><th>${tr("colors")}</th><th>×</th><th>${tr("price")}</th></tr></thead><tbody>${order.items.map(item=>`<tr><td>${esc(item.productName)}</td><td>${esc(item.size)}</td><td>${esc(item.color)}</td><td>${esc(item.quantity)}</td><td>${esc(money(item.lineTotal))}</td></tr>`).join("")}</tbody></table></div><div class="button-row" style="margin-top:12px"><label class="field"><span>${tr("updateStatus")}</span><select class="status-select" id="detailOrderStatus" data-id="${esc(order.id)}">${statusOptions}</select></label>${phoneLink ? `<a class="primary-button" href="${phoneLink}" target="_blank" rel="noopener noreferrer">${tr("contactCustomer")} ↗</a>` : ""}</div><h3>${tr("orderMessage")}</h3><pre class="order-message">${esc(order.whatsappMessage)}</pre>`);
  }
  function localizedEditor(prefix, label, values, textarea = false) {
    return `<div class="field wide"><span>${label}</span>${inputLangFields(prefix, values, textarea)}</div>`;
  }
  function renderWhatsApp() {
    const settings = state.settings || {};
    const templates = settings.whatsappTemplates || {};
    return `<div class="welcome-row"><div><span class="eyebrow">${tr("storeSetup")}</span><h2>${tr("whatsappTitle")}</h2><p>${tr("whatsappIntro")}</p></div></div><section class="form-panel"><form id="whatsappForm"><div class="field-grid"><label class="field wide"><span>${tr("whatsappNumber")}</span><input class="field-input" name="whatsappNumber" value="${esc(settings.whatsappNumber || "")}" inputmode="numeric" maxlength="15" placeholder="2126XXXXXXXX"></label><div class="field wide"><span>${tr("templates")}</span>${inputLangFields("template",templates,true)}</div><div class="field wide"><span class="inline-note">${tr("whatsappTemplatesHint")}</span></div></div><div class="form-actions"><button class="primary-button" type="submit">${tr("save")}</button></div></form></section>`;
  }
  function renderContent() {
    const cms = state.cms || {};
    return `<div class="welcome-row"><div><span class="eyebrow">CMS</span><h2>${tr("contentTitle")}</h2><p>${tr("contentIntro")}</p></div><a class="secondary-button" href="/about.html" target="_blank" rel="noopener">${tr("aboutTitle")} ↗</a></div><section class="form-panel"><form id="cmsForm"><div class="divider-label">${tr("homeTitle")}</div><div class="field-grid">${localizedEditor("homeTitle1",tr("homeTitle"),cms.home?.title1)}${localizedEditor("homeTitle2",tr("homeSubtitle"),cms.home?.title2)}${localizedEditor("homeIntro",tr("homeIntro"),cms.home?.intro,true)}${localizedEditor("promoTitle",tr("promoTitle"),cms.home?.promoTitle)}${localizedEditor("promoText",tr("promoText"),cms.home?.promoText,true)}
      <div class="field wide"><span>${tr("heroImage")}</span><label class="upload-zone"><input type="file" id="heroImageInput" accept="image/jpeg,image/png,image/webp">${tr("uploadImage")}</label><input type="hidden" name="homeImage" value="${esc(cms.home?.image || "")}"><div class="image-strip">${cms.home?.image ? `<img src="${esc(cms.home.image)}" alt="">` : ""}</div></div></div>
      <div class="divider-label">${tr("aboutTitle")}</div><div class="field-grid">${localizedEditor("aboutTitle",tr("aboutTitle"),cms.about?.title)}${localizedEditor("aboutBody",tr("aboutText"),cms.about?.body,true)}</div><div class="divider-label">${tr("footerText")}</div><div class="field-grid">${localizedEditor("footerText",tr("footerText"),cms.footer?.text,true)}</div><div class="form-actions"><button type="submit" class="primary-button">${tr("save")}</button></div></form></section>`;
  }
  function renderSettings() {
    const settings = state.settings || {};
    return `<div class="welcome-row"><div><span class="eyebrow">${tr("storeSetup")}</span><h2>${tr("settingsTitle")}</h2><p>${tr("settingsIntro")}</p></div></div><section class="form-panel"><form id="settingsForm"><div class="field-grid"><label class="field"><span>${tr("storeName")}</span><input class="field-input" name="storeName" required maxlength="100" value="${esc(settings.storeName || "PROBAL")}"></label><label class="field"><span>${tr("currency")}</span><input class="field-input" value="MAD · Moroccan Dirham" readonly></label><label class="field"><span>${tr("whatsappNumber")}</span><input class="field-input" name="whatsappNumber" value="${esc(settings.whatsappNumber || "")}" inputmode="numeric" maxlength="15" placeholder="2126XXXXXXXX"></label><label class="field"><span>${tr("phone")}</span><input class="field-input" name="phone" value="${esc(settings.phone || "")}" maxlength="60"></label><label class="field"><span>${tr("email")}</span><input class="field-input" name="email" type="email" value="${esc(settings.email || "")}" maxlength="120"></label><label class="field"><span>${tr("shippingFee")}</span><input class="field-input" name="shippingFee" type="number" min="0" value="${esc(settings.shippingFee ?? 0)}"></label><label class="field"><span>${tr("freeShipping")}</span><input class="field-input" name="freeShippingThreshold" type="number" min="0" value="${esc(settings.freeShippingThreshold ?? 0)}"></label><label class="field"><span>${tr("availability")}</span><select class="field-select" name="availability"><option value="open" ${settings.availability !== "closed" ? "selected" : ""}>${tr("open")}</option><option value="closed" ${settings.availability === "closed" ? "selected" : ""}>${tr("closed")}</option></select></label>
      <div class="field wide"><span>${tr("socialAccounts")}</span><div class="field-grid"><label class="field"><span>Instagram</span><input class="field-input" name="instagram" type="url" value="${esc(settings.instagram || "")}" placeholder="https://instagram.com/…"></label><label class="field"><span>Facebook</span><input class="field-input" name="facebook" type="url" value="${esc(settings.facebook || "")}" placeholder="https://facebook.com/…"></label><label class="field"><span>TikTok</span><input class="field-input" name="tiktok" type="url" value="${esc(settings.tiktok || "")}" placeholder="https://tiktok.com/@…"></label></div></div><div class="field wide"><span>${tr("logo")}</span><label class="upload-zone"><input type="file" id="logoImageInput" accept="image/jpeg,image/png,image/webp">${tr("uploadImage")}</label><input type="hidden" name="logoUrl" value="${esc(settings.logoUrl || "")}"><div class="image-strip">${settings.logoUrl ? `<img src="${esc(settings.logoUrl)}" alt="">` : ""}</div></div></div><div class="form-actions"><button type="submit" class="primary-button">${tr("save")}</button></div></form></section>`;
  }
  function renderActivity() {
    return `<div class="table-toolbar"><div><h2>${tr("activity")}</h2><p>${state.events.length} events</p></div></div><div class="data-wrap"><table class="data-table"><thead><tr><th>${tr("time")}</th><th>${tr("actor")}</th><th>${tr("activityType")}</th><th>${tr("entity")}</th><th>${tr("details")}</th></tr></thead><tbody>${state.events.map(event=>`<tr><td>${esc(dateTime(event.createdAt))}</td><td>${esc(event.username || "Storefront")}</td><td>${esc(tr(`activity${event.action[0].toUpperCase()}${event.action.slice(1)}`) || event.action)}</td><td>${esc(event.entity)} · ${esc(event.entityId)}</td><td>${esc(JSON.stringify(event.details || {}))}</td></tr>`).join("") || `<tr><td colspan="5" class="empty-state">${tr("noActivity")}</td></tr>`}</tbody></table></div>`;
  }
  function renderUsers() {
    const usernameLabel = state.lang === "ar" ? "اسم المستخدم أو البريد" : state.lang === "fr" ? "Identifiant ou e-mail" : "Username or email";
    return `<div class="welcome-row"><div><span class="eyebrow">${tr("settings")}</span><h2>${tr("profileUsers")}</h2><p>${tr("lastAdmin")}</p></div></div><div class="split-grid"><section class="form-panel"><h3>${tr("addUser")}</h3><p>${tr("role")}</p><form id="userForm"><div class="field-grid"><label class="field wide"><span>${usernameLabel}</span><input class="field-input" name="username" required minlength="3" maxlength="100"></label><label class="field wide"><span>${tr("password")}</span><input class="field-input" name="password" type="password" required minlength="14" maxlength="200" autocomplete="new-password"></label><label class="field wide"><span>${tr("role")}</span><select class="field-select" name="role"><option value="admin">${tr("administrator")}</option><option value="editor">${tr("editorRole")}</option><option value="fulfillment">${tr("fulfillmentRole")}</option></select></label></div><div class="form-actions"><button type="submit" class="primary-button">${tr("addUser")}</button></div></form></section><section class="form-panel"><h3>${tr("users")}</h3><div class="latest-list">${state.users.map(user=>`<div class="latest-order"><div><strong>${esc(user.username)}</strong><small>${tr(user.role === "admin" ? "administrator" : user.role === "editor" ? "editorRole" : "fulfillmentRole")}</small></div><div class="table-actions"><button class="small-button" data-action="delete-user" data-id="${user.id}">×</button></div></div>`).join("")}</div></section></div>`;
  }
  function renderPage() {
    if (!byId("pageContent")) return;
    if (state.page === "overview") byId("pageContent").innerHTML = renderOverview();
    else if (state.page === "products") byId("pageContent").innerHTML = renderProducts();
    else if (state.page === "categories") byId("pageContent").innerHTML = renderCategories();
    else if (state.page === "pricing") byId("pageContent").innerHTML = renderPricing();
    else if (state.page === "inventory") byId("pageContent").innerHTML = renderInventory();
    else if (state.page === "orders") byId("pageContent").innerHTML = renderOrders();
    else if (state.page === "whatsapp") byId("pageContent").innerHTML = renderWhatsApp();
    else if (state.page === "content") byId("pageContent").innerHTML = renderContent();
    else if (state.page === "settings") byId("pageContent").innerHTML = renderSettings();
    else if (state.page === "activity") byId("pageContent").innerHTML = renderActivity();
    else if (state.page === "users") byId("pageContent").innerHTML = renderUsers();
    byId("pageTitle").textContent = tr(pageTitles[state.page]);
  }
  async function savePricing(form) {
    const values = new FormData(form), id = form.dataset.id;
    await json(`/api/admin/products/${encodeURIComponent(id)}/pricing`, { method: "PATCH", body: JSON.stringify({ price: values.get("price"), discountPrice: values.get("discountPrice"), promoStart: values.get("promoStart"), promoEnd: values.get("promoEnd"), promoEnabled: values.has("promoEnabled") }) });
    closeModal(); await refreshProducts(); renderPage(); toast(tr("saveSuccess"));
  }
  async function saveInventory(form) {
    const values = new FormData(form);
    await json(`/api/admin/inventory/${encodeURIComponent(form.dataset.id)}/adjust`, { method: "POST", body: JSON.stringify({ delta: values.get("delta"), reason: values.get("reason") }) });
    closeModal(); await Promise.all([refreshInventory(),refreshOverview().catch(()=>null)]); renderPage(); toast(tr("stockAdjusted"));
  }
  async function updateOrderStatus(id, status) {
    await json(`/api/admin/orders/${encodeURIComponent(id)}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
    await Promise.all([refreshOrders(),refreshInventory(),refreshOverview().catch(()=>null)]); renderPage(); toast(tr("saveSuccess"));
  }
  async function saveWhatsApp(form) {
    const values = new FormData(form), templates = Object.fromEntries(languages.map(([lang])=>[lang,values.get(`template_${lang}`)]));
    const next = { ...state.settings, whatsappNumber: values.get("whatsappNumber"), whatsappTemplates: templates };
    state.settings = (await json("/api/admin/settings", { method: "PUT", body: JSON.stringify(next) })).settings;
    renderPage(); toast(tr("saveSuccess"));
  }
  async function saveSettings(form) {
    const values = new FormData(form);
    const next = { ...state.settings, storeName: values.get("storeName"), whatsappNumber: values.get("whatsappNumber"), phone: values.get("phone"), email: values.get("email"), shippingFee: values.get("shippingFee"), freeShippingThreshold: values.get("freeShippingThreshold"), availability: values.get("availability"), instagram: values.get("instagram"), facebook: values.get("facebook"), tiktok: values.get("tiktok"), logoUrl: values.get("logoUrl") };
    state.settings = (await json("/api/admin/settings", { method: "PUT", body: JSON.stringify(next) })).settings;
    renderPage(); toast(tr("saveSuccess"));
  }
  async function saveCms(form) {
    const values = new FormData(form), valueFor = prefix => Object.fromEntries(languages.map(([lang])=>[lang,values.get(`${prefix}_${lang}`)]));
    const cms = { home: { title1:valueFor("homeTitle1"),title2:valueFor("homeTitle2"),intro:valueFor("homeIntro"),image:values.get("homeImage"),promoTitle:valueFor("promoTitle"),promoText:valueFor("promoText") }, about: { title:valueFor("aboutTitle"),body:valueFor("aboutBody") }, footer: { text:valueFor("footerText") } };
    state.cms = (await json("/api/admin/cms", { method: "PUT", body: JSON.stringify({ cms }) })).cms;
    renderPage(); toast(tr("saveSuccess"));
  }
  async function addUser(form) {
    const values = new FormData(form);
    const result = await json("/api/admin/users", { method: "POST", body: JSON.stringify({ username:values.get("username"),password:values.get("password"),role:values.get("role") }) });
    state.users = result.users; form.reset(); renderPage(); toast(tr("saveSuccess"));
  }
  async function loadPageData(page) {
    if (["products","pricing"].includes(page)) await refreshProducts();
    if (page === "categories") await refreshCategories();
    if (page === "inventory") await refreshInventory();
    if (page === "orders") await refreshOrders();
    if (page === "whatsapp" || page === "settings") await refreshSettings();
    if (page === "content") await refreshCms();
    if (page === "activity") await refreshEvents();
    if (page === "users" && state.user.role === "admin") await refreshUsers();
  }
  function applyRoleAccess() {
    const role = state.user?.role;
    document.querySelectorAll(".admin-only").forEach(button=>{ button.hidden = role !== "admin"; });
    document.querySelectorAll(".side-link[data-page]").forEach(button=>{
      const page = button.dataset.page;
      if (role === "editor" && ["orders","users"].includes(page)) button.hidden = true;
      if (role === "fulfillment" && !["overview","orders","activity"].includes(page)) button.hidden = true;
    });
    if (role === "editor" && state.page === "overview") state.page = "products";
    if (role === "fulfillment" && !["overview","orders","activity"].includes(state.page)) state.page = "orders";
  }
  async function initialize() {
    try {
      const auth = await json("/api/admin/me"); state.user = auth.user; state.csrf = auth.csrfToken;
      byId("adminUsername").textContent = state.user.username; byId("adminRole").textContent = tr(state.user.role === "admin" ? "administrator" : state.user.role === "editor" ? "editorRole" : "fulfillmentRole");
      byId("avatar").textContent = state.user.username.slice(0,1).toUpperCase();
      if (state.user.role === "editor") state.page = "products";
      if (state.user.role === "fulfillment") state.page = "orders";
      applyRoleAccess();
      setLanguage(state.lang); applyTheme(state.theme);
      const common = [refreshProducts().catch(()=>null),refreshCategories().catch(()=>null),refreshSettings().catch(()=>null),refreshCms().catch(()=>null),refreshInventory().catch(()=>null),refreshEvents().catch(()=>null)];
      if (["admin","fulfillment"].includes(state.user.role)) common.push(refreshOverview().catch(()=>null),refreshOrders().catch(()=>null));
      if (state.user.role === "admin") common.push(refreshUsers().catch(()=>null));
      await Promise.all(common); applyRoleAccess(); renderPage();
    } catch (error) { toast(error.message, true); }
  }

  document.addEventListener("click", async event => {
    const navigation = event.target.closest("[data-page]");
    if (navigation?.classList.contains("side-link")) { state.page=navigation.dataset.page; try { await loadPageData(state.page); setPage(state.page); } catch(error) { toast(error.message,true); } return; }
    const go = event.target.closest("[data-go]"); if (go) { const page=go.dataset.go; try { await loadPageData(page); setPage(page); } catch(error) { toast(error.message,true); } return; }
    const sortButton = event.target.closest("[data-sort]"); if (sortButton) { const key=sortButton.dataset.sort; state.sort={key,direction:state.sort.key===key&&state.sort.direction==="asc"?"desc":"asc"}; renderPage(); return; }
    const action = event.target.closest("[data-action]"); if (!action) return;
    const id = action.dataset.id;
    try {
      if (action.dataset.action === "close-modal") closeModal();
      else if (action.dataset.action === "new-product") { await refreshCategories(); productForm(); }
      else if (action.dataset.action === "edit-product") { const product=state.products.find(item=>item.id===id); if(product) productForm(product); }
      else if (action.dataset.action === "delete-product" && window.confirm(tr("confirmDelete"))) { await json(`/api/admin/products/${encodeURIComponent(id)}`,{method:"DELETE"}); await Promise.all([refreshProducts(),refreshOverview().catch(()=>null)]); renderPage(); toast(tr("deleteSuccess")); }
      else if (action.dataset.action === "toggle-product") { const product=state.products.find(item=>item.id===id); if(product){ await json(`/api/admin/products/${encodeURIComponent(id)}/status`,{method:"PATCH",body:JSON.stringify({status:product.active?"inactive":"active"})}); await refreshProducts(); renderPage(); toast(tr("saveSuccess")); } }
      else if (action.dataset.action === "new-category") { await refreshCategories(); categoryForm(null,action.dataset.kind); }
      else if (action.dataset.action === "edit-category") { const category=state.categories.find(item=>item.id===id); if(category) categoryForm(category); }
      else if (action.dataset.action === "delete-category" && window.confirm(tr("confirmDelete"))) { await json(`/api/admin/categories/${encodeURIComponent(id)}`,{method:"DELETE"}); await refreshCategories(); renderPage(); toast(tr("deleteSuccess")); }
      else if (action.dataset.action === "edit-pricing") { const product=state.products.find(item=>item.id===id); if(product) pricingForm(product); }
      else if (action.dataset.action === "adjust-stock") { const item=state.inventory.find(row=>row.id===id); if(item) stockForm(item); }
      else if (action.dataset.action === "view-order") { const result=await json(`/api/admin/orders/${encodeURIComponent(id)}`); orderDetails(result.order); }
      else if (action.dataset.action === "delete-user" && window.confirm(tr("confirmUserDelete"))) { await json(`/api/admin/users/${encodeURIComponent(id)}`,{method:"DELETE"}); await refreshUsers(); renderPage(); toast(tr("deleteSuccess")); }
    } catch(error) { toast(error.message,true); }
  });
  document.addEventListener("submit", async event => {
    const form=event.target; if (!(form instanceof HTMLFormElement)) return;
    const handlers={productForm:saveProductForm,categoryForm:saveCategoryForm,pricingForm:savePricing,stockForm:saveInventory,whatsappForm:saveWhatsApp,settingsForm:saveSettings,cmsForm:saveCms,userForm:addUser};
    const handler=handlers[form.getAttribute("id")]; if(!handler)return;
    event.preventDefault(); const submit=form.querySelector('[type="submit"]'); if(submit)submit.disabled=true;
    try { await handler(form); } catch(error) { toast(error.message,true); }
    finally { if(submit?.isConnected)submit.disabled=false; }
  });
  document.addEventListener("change", async event => {
    const target=event.target;
    try {
      if(target.id === "languageSelect") { setLanguage(target.value); return; }
      if(target.id === "productStatus") { state.productStatus=target.value; renderPage(); return; }
      if(target.id === "inventoryFilter") { document.querySelectorAll("[data-inventory-row]").forEach(row=>{row.hidden=target.value==="low"&&row.dataset.low!=="true";}); return; }
      if(target.id === "orderStatusFilter") { state.orderFilter.status=target.value; await refreshOrders(); renderPage(); return; }
      if(["orderFrom","orderTo"].includes(target.id)) { state.orderFilter[target.id==="orderFrom"?"from":"to"]=target.value; await refreshOrders(); renderPage(); return; }
      if(target.matches("[data-order-status]")) { const id=target.dataset.id, status=target.value; await updateOrderStatus(id,status); return; }
      if(target.id === "detailOrderStatus") { await updateOrderStatus(target.dataset.id,target.value); closeModal(); return; }
      if(target.id === "productImageInput" && target.files?.length) {
        if(state.uploadedImages.length+target.files.length>8)throw new Error(tr("imageLimit"));
        const files=await uploadImages(target.files); state.uploadedImages.push(...files);
        document.querySelector("#productForm .image-strip").innerHTML=state.uploadedImages.map(src=>`<img src="${esc(src)}" alt="">`).join(""); toast(tr("uploadSuccess")); target.value="";
      }
      if(target.id === "categoryImageInput" && target.files?.length) { state.modalImage=(await uploadImages([target.files[0]]))[0]; target.closest(".field").querySelector(".image-strip").innerHTML=`<img src="${esc(state.modalImage)}" alt="">`; toast(tr("uploadSuccess")); }
      if(target.id === "heroImageInput" && target.files?.length) { const image=(await uploadImages([target.files[0]]))[0]; byId("cmsForm").elements.namedItem("homeImage").value=image; target.closest(".field").querySelector(".image-strip").innerHTML=`<img src="${esc(image)}" alt="">`; toast(tr("uploadSuccess")); }
      if(target.id === "logoImageInput" && target.files?.length) { const image=(await uploadImages([target.files[0]]))[0]; byId("settingsForm").elements.namedItem("logoUrl").value=image; target.closest(".field").querySelector(".image-strip").innerHTML=`<img src="${esc(image)}" alt="">`; toast(tr("uploadSuccess")); }
    } catch(error) { toast(error.message,true); }
  });
  let searchTimer;
  document.addEventListener("input", event=>{
    const target=event.target;
    if(target.id === "productSearch") { state.productSearch=target.value; renderPage(); const input=byId("productSearch"); input?.focus(); input?.setSelectionRange(target.value.length,target.value.length); }
    else if(target.id === "orderSearch") { state.orderFilter.search=target.value; clearTimeout(searchTimer); searchTimer=setTimeout(async()=>{try{await refreshOrders();renderPage();}catch(error){toast(error.message,true);}},250); }
    else if(target.id === "globalSearch") {
      if(state.page === "products") { state.productSearch=target.value; renderPage(); }
      else if(state.page === "orders") { state.orderFilter.search=target.value; clearTimeout(searchTimer); searchTimer=setTimeout(async()=>{try{await refreshOrders();renderPage();}catch(error){toast(error.message,true);}},250); }
    }
  });
  byId("sidebarToggle")?.addEventListener("click",()=>byId("sidebar").classList.toggle("open"));
  byId("themeToggle")?.addEventListener("click",()=>applyTheme(state.theme === "dark" ? "light" : "dark"));
  byId("logoutButton")?.addEventListener("click",async()=>{try{await json("/api/auth/logout",{method:"POST",body:"{}"});location.assign("/admin/login");}catch(error){toast(error.message,true);}});
  byId("modalClose")?.addEventListener("click",closeModal);
  byId("modal")?.addEventListener("click",event=>{if(event.target===byId("modal"))closeModal();});
  byId("globalSearch")?.addEventListener("keydown",event=>{if(event.key==="Enter"&&state.page==="products")state.productSearch=event.currentTarget.value;});
  applyTheme(state.theme); initialize();
})();
