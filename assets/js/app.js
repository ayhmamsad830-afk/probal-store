(() => {
  "use strict";

  const i18n = window.PROPAL_I18N;
  const t = i18n.t;
  let products = [
    {id:"m-windbreaker",key:"windbreaker",group:"men",type:"jacket",image:"assets/products/mens-windbreaker.jpg",price:249,sizes:["M","L","XL"],colors:["navyMustard","navy"],date:8},
    {id:"w-corduroy",key:"corduroy",group:"women",type:"jacket",image:"assets/products/womens-corduroy.jpg",price:320,sizes:["S","M","L"],colors:["sand"],date:7},
    {id:"m-vest",key:"vest",group:"men",type:"vest",image:"assets/products/mens-vest.jpg",price:189,sizes:["M","L","XL"],colors:["blueMix"],date:6},
    {id:"m-coat",key:"coat",group:"men",type:"coat",image:"assets/products/mens-coat.jpg",price:390,sizes:["M","L","XL"],colors:["charcoal"],date:5},
    {id:"w-blazer",key:"blazer",group:"women",type:"blazer",image:"assets/products/womens-blazer.png",price:290,sizes:["S","M","L"],colors:["lightGray"],date:4},
    {id:"k-hoodie",key:"hoodie",group:"kids",type:"daily",image:"assets/products/kids-hoodie.svg",price:129,sizes:["age46","age68","age810"],colors:["olive"],age:"ageRange",date:3},
    {id:"k-dress",key:"dress",group:"kids",type:"dress",image:"assets/products/kids-dress.svg",price:149,sizes:["age46","age68","age810"],colors:["clayPink"],age:"ageRange",date:2}
  ];
  const cartKey="propal_cart_v1";
  const settingsKey="propal_store_settings_v1";
  let storeSettings={};
  let storeCms={};
  let storeCategories=[];
  const langNames={ar:"العربية",fr:"Français",en:"English"};

  const byId=id=>document.getElementById(id);
  const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));
  const safeRead=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
  const getSettings=()=>({...window.PROPAL_CONFIG,...safeRead(settingsKey,{}),...storeSettings});
  const setSettings=value=>{try{localStorage.setItem(settingsKey,JSON.stringify(value));}catch{}};
  const cleanPhone=value=>String(value||"").replace(/\D/g,"");
  const money=value=>i18n.money(value);
  const fmt=value=>i18n.number(value);
  const productName=p=>p.names?.[i18n.lang]||t(`product.names.${p.key}`)||p.key;
  const productDescription=p=>p.descriptions?.[i18n.lang]||t(`product.descriptions.${p.key}`)||"";
  const localized=values=>values?.[i18n.lang]||values?.en||values?.fr||values?.ar||"";
  const groupName=p=>p.categoryNames?.[i18n.lang]||t(`product.groups.${p.group}`)||p.group;
  const typeName=p=>p.subcategoryNames?.[i18n.lang]||t(`product.types.${p.type}`)||p.type;
  const sizeName=value=>t(`product.sizes.${value}`);
  const colorName=value=>{const valueText=t(`product.colors.${value}`);return valueText===`product.colors.${value}`?value:valueText;};
  const cmsText=(section,key,fallback="")=>storeCms?.[section]?.[key]?.[i18n.lang]||fallback;
  const stockFor=(p,size,color)=>p.variants?.find(variant=>variant.size===size&&variant.color===color)?.available??Infinity;
  const productStock=p=>p.variants?.reduce((sum,variant)=>sum+variant.available,0)??Infinity;
  const image=(src,alt,extra="")=>`<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" ${extra}>`;
  const safeExternalUrl=value=>{try{const u=new URL(value);return ["https:","http:"].includes(u.protocol)?u.href:"";}catch{return "";}};

  function getCart(){
    const raw=safeRead(cartKey,[]);
    return raw.map(item=>{
      const p=products.find(product=>product.id===item.id); if(!p)return null;
      const size=p.sizes.includes(item.size)?item.size:p.sizes[0];
      const color=p.colors.includes(item.color)?item.color:p.colors[0];
      return {...item,size,color,key:`${p.id}|${size}|${color}`,price:p.price,qty:Math.max(1,Number(item.qty)||1)};
    }).filter(Boolean);
  }
  let currentHeroSlide=0;
  function setHeroSlide(index){
    const slides=[...document.querySelectorAll("[data-hero-slide]")];if(!slides.length)return;
    currentHeroSlide=(index+slides.length)%slides.length;
    slides.forEach((slide,slideIndex)=>slide.classList.toggle("active",slideIndex===currentHeroSlide));
    document.querySelectorAll("[data-hero-dot]").forEach((dot,dotIndex)=>dot.setAttribute("aria-pressed",String(dotIndex===currentHeroSlide)));
    const counter=byId("heroCounter");if(counter)counter.textContent=`${String(currentHeroSlide+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
  }
  function updateHeaderOnScroll(){
    const header=document.querySelector(".site-header");
    if(header)header.classList.toggle("is-scrolled",window.scrollY>24);
  }
  function saveCart(cart){try{localStorage.setItem(cartKey,JSON.stringify(cart));}catch{}updateCartBadge();}

  function renderHeader(){
    const current=document.body.dataset.page;
    const links=[["index.html","home","home"],["men.html","men","men"],["women.html","women","women"],["kids.html","kids","kids"],["about.html","about","about"],["contact.html","contact","contact"]];
    const storeLogo=getSettings().logoUrl||"assets/brand/probal-mark.svg";
    byId("site-header").innerHTML=`<div class="announcement">${t("announcement")}</div><header class="site-header"><div class="shell header-inner">
      <a class="brand" href="index.html" aria-label="${escapeHtml(t("brand.full"))}"><img src="${escapeHtml(storeLogo)}" alt=""><span class="brand-text"><span class="brand-en">PROBAL</span><span class="brand-ar">${escapeHtml(t("brand.arabic"))}</span></span></a>
      <button class="menu-toggle" type="button" aria-label="${escapeHtml(t("header.menuOpen"))}" aria-controls="siteNavigation" aria-expanded="false"><span></span><span></span></button>
      <nav class="nav-links" id="siteNavigation" aria-label="${escapeHtml(t("header.mainNavigation"))}">${links.map(([href,key,page])=>`<a href="${href}" class="${current===page?"active":""}" ${current===page?'aria-current="page"':""}>${escapeHtml(t(`nav.${key}`))}</a>`).join("")}</nav>
      <div class="header-actions"><label class="language-wrap"><span class="visually-hidden">${escapeHtml(t("header.language"))}</span><select class="language-select" id="languageSelect" aria-label="${escapeHtml(t("header.language"))}">${["ar","fr","en"].map(lang=>`<option value="${lang}" ${i18n.lang===lang?"selected":""}>${escapeHtml(langNames[lang])}</option>`).join("")}</select></label>
        <form class="search-form" id="globalSearch" role="search"><input name="q" type="search" placeholder="${escapeHtml(t("header.searchPlaceholder"))}" aria-label="${escapeHtml(t("header.searchLabel"))}"><button aria-label="${escapeHtml(t("header.searchButton"))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.3 4.3"/></svg></button></form>
        <a href="cart.html" class="cart-link" aria-label="${escapeHtml(t("header.cart"))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="9.3" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span class="cart-count" id="cartCount">0</span></a>
      </div></div></header>`;
    const query=new URLSearchParams(location.search).get("q")||"";
    const input=document.querySelector('#globalSearch input[name="q"]');if(input)input.value=query;
    updateHeaderOnScroll();
  }

  function renderFooter(){
    const s=getSettings();
    const contact=s.whatsappNumber?`<a href="https://wa.me/${encodeURIComponent(cleanPhone(s.whatsappNumber))}" target="_blank" rel="noopener">${escapeHtml(t("footer.whatsapp"))}</a>`:`<a href="settings.html">${escapeHtml(t("footer.setupWhatsapp"))}</a>`;
    const phone=s.phone?escapeHtml(s.phone):t("settings.storeNumberMissing");
    const email=s.email?escapeHtml(s.email):t("settings.emailMissing");
    const storeLogo=s.logoUrl||"assets/brand/probal-mark.svg";
    byId("site-footer").innerHTML=`<footer class="footer"><div class="shell"><div class="footer-grid">
      <div><a class="brand" href="index.html"><img src="${escapeHtml(storeLogo)}" alt=""><span class="brand-text"><span class="brand-en">PROBAL</span><span class="brand-ar">${escapeHtml(t("brand.arabic"))}</span></span></a><p class="footer-copy">${escapeHtml(cmsText("footer","text",t("footer.copy")))}</p></div>
      <div><h3>${t("footer.shop")}</h3><div class="footer-links"><a href="men.html">${escapeHtml(t("home.categoryMen"))}</a><a href="women.html">${escapeHtml(t("home.categoryWomen"))}</a><a href="kids.html">${escapeHtml(t("home.categoryKids"))}</a><a href="about.html">${escapeHtml(t("nav.about"))}</a><a href="cart.html">${escapeHtml(t("cart.title"))}</a></div></div>
      <div><h3>${t("footer.contact")}</h3><div class="footer-contact"><p>${contact}</p><p>${phone}</p><p>${email}</p></div></div>
    </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} PROBAL · ${t("footer.rights")}</span><span>${t("footer.demo")} | <a href="contact.html">${escapeHtml(t("footer.contactLink"))}</a></span></div></div></footer>`;
  }

  function productCard(p){
    const soldOut=productStock(p)<=0;
    const secondaryImage=p.images?.find(src=>src!==p.image);
    const price=p.price<p.originalPrice?`${money(p.price)} <small class="price-old">${money(p.originalPrice)}</small>`:`${money(p.price)}${p.originalPrice===undefined?` <small>${escapeHtml(t("product.priceDemo"))}</small>`:""}`;
    return `<article class="product-card" data-product-card data-id="${escapeHtml(p.id)}"><div class="product-photo"><span class="product-badge">${soldOut?escapeHtml(t("product.soldOut")):escapeHtml(t("product.demoBadge"))}</span>${image(p.image,productName(p),'loading="lazy"')}${secondaryImage?image(secondaryImage,productName(p),'loading="lazy" class="product-photo-secondary"'): ""}<button type="button" class="quick-add" data-add="${escapeHtml(p.id)}" ${soldOut?"disabled":""}>${soldOut?escapeHtml(t("product.soldOut")):escapeHtml(t("product.choose"))}</button></div>
      <div class="product-meta"><span class="product-category">${escapeHtml(groupName(p))} · ${escapeHtml(typeName(p))}</span><h3><button type="button" class="product-name" data-view="${escapeHtml(p.id)}">${escapeHtml(productName(p))}</button></h3><div class="product-price">${price}</div><div class="product-options-note">${p.sizes.map(size=>escapeHtml(sizeName(size))).join(" · ")}</div></div></article>`;
  }
  function sampleNotice(){return `<div class="sample-notice"><b aria-hidden="true">ⓘ</b><span>${t("listing.sampleNotice")}</span></div>`;}

  function renderHome(){
    currentHeroSlide=0;
    const query=(new URLSearchParams(location.search).get("q")||"").trim().toLocaleLowerCase(i18n.locale);
    if(query){
      const matches=products.filter(p=>`${productName(p)} ${typeName(p)} ${groupName(p)}`.toLocaleLowerCase(i18n.locale).includes(query));
      byId("page-view").innerHTML=`<section class="listing-top shell"><div class="breadcrumbs"><a href="index.html">${t("listing.breadcrumbHome")}</a> / ${t("search.crumb")}</div><div class="page-title-row"><div><h1>${t("search.title")}</h1><p>${t("search.for",{query:escapeHtml(query)})}</p></div><a class="text-link" href="index.html">${t("search.back")}</a></div></section><section class="shell listing-section">${sampleNotice()}<div class="product-grid">${matches.length?matches.map(productCard).join(""):`<div class="empty-results shop-empty"><h3>${t("search.emptyTitle")}</h3><p>${t("search.emptyText")}</p><a class="button button-outline" href="men.html">${t("search.explore")}</a></div>`}</div></section>`;return;
    }
    const featured=products.filter(product=>product.featured||product.isNew).sort((a,b)=>b.date-a.date).slice(0,4);
    const chosenProducts=featured.length?featured:[...products].slice(0,4);
    const categoryImage=(id,fallback)=>storeCategories.find(category=>category.id===id)?.image||fallback;
    const categoryTitle=(id,fallback)=>localized(storeCategories.find(category=>category.id===id)?.names)||fallback;
    const title1=cmsText("home","title1",t("home.title1"));
    const title2=cmsText("home","title2",t("home.title2"));
    const intro=cmsText("home","intro",t("home.intro"));
    const heroImage=storeCms?.home?.image||"assets/products/mens-windbreaker.jpg";
    const promoTitle=cmsText("home","promoTitle",t("home.editorialTitle"));
    const promoText=cmsText("home","promoText",t("home.editorialText"));
    const closedNote=getSettings().availability==="closed"?`<div class="sample-notice store-closed-note">${escapeHtml(i18n.lang==="ar"?"المتجر مغلق مؤقتاً ولا يستقبل طلبات جديدة.":i18n.lang==="fr"?"La boutique est temporairement fermée aux commandes.":"The store is temporarily closed and is not taking new orders.")}</div>`:"";
    const heroSlides=[
      {src:heroImage,alt:t("home.heroImage")},
      {src:categoryImage("women","assets/products/womens-corduroy.jpg"),alt:categoryTitle("women",t("home.categoryWomen"))},
      {src:categoryImage("kids","assets/products/kids-hoodie.svg"),alt:categoryTitle("kids",t("home.categoryKids"))}
    ];
    const nextLabel=i18n.lang==="ar"?"الصورة التالية":i18n.lang==="fr"?"Image suivante":"Next campaign image";
    const previousLabel=i18n.lang==="ar"?"الصورة السابقة":i18n.lang==="fr"?"Image précédente":"Previous campaign image";
    byId("page-view").innerHTML=`${closedNote}<section class="hero" aria-label="${escapeHtml(t("home.eyebrow"))}"><div class="hero-media" aria-hidden="true">${heroSlides.map((slide,index)=>image(slide.src,slide.alt,`class="hero-slide${index===0?" active":""}" data-hero-slide="${index}" ${index===0?'fetchpriority="high"':'loading="lazy"'}`)).join("")}</div><div class="hero-shade"></div>
      <div class="shell hero-inner"><div class="hero-copy"><div class="eyebrow">${escapeHtml(t("home.eyebrow"))}</div><h1>${escapeHtml(title1)}<span>${escapeHtml(title2)}</span></h1><p>${escapeHtml(intro)}</p><div class="hero-actions"><a class="button button-primary" href="men.html">${escapeHtml(t("home.shopNow"))} <span aria-hidden="true">←</span></a><a href="#collections" class="text-link">${escapeHtml(t("home.discover"))}</a></div><div class="hero-caption">${escapeHtml(t("home.sideNote"))}<span aria-hidden="true"></span>PROBAL · MOROCCO</div></div>
      <div class="hero-rail"><span class="hero-stamp">${escapeHtml(t("home.stamp"))}<strong>PROBAL</strong>${escapeHtml(t("brand.arabic"))}</span><div class="hero-controls"><span class="hero-counter" id="heroCounter" data-hero-counter>01 <i>/</i> 03</span><div class="hero-dots">${heroSlides.map((_,index)=>`<button type="button" data-hero-dot="${index}" aria-label="${escapeHtml(nextLabel)} ${index+1}" aria-pressed="${index===0}"></button>`).join("")}</div><button type="button" class="hero-arrow" data-hero-prev aria-label="${escapeHtml(previousLabel)}">←</button><button type="button" class="hero-arrow" data-hero-next aria-label="${escapeHtml(nextLabel)}">→</button></div></div></div></section>
      <section class="section shell editorial-collections" id="collections"><div class="section-heading"><div><span class="section-kicker">${escapeHtml(t("home.collectionsKicker"))}</span><h2>${escapeHtml(t("home.collectionsTitle"))}</h2></div><p>${escapeHtml(t("home.collectionsDesc"))}</p></div><div class="category-grid">
        <a class="category-card category-men" href="men.html"><div class="category-image">${image(categoryImage("men","assets/products/mens-coat.jpg"),categoryTitle("men",t("home.categoryMen")),'loading="lazy"')}</div><span class="category-index">01 · PROBAL</span><div class="category-copy"><h3>${escapeHtml(categoryTitle("men",t("home.categoryMen")))}</h3><span>${escapeHtml(t("home.menTag"))}</span></div><i class="arrow" aria-hidden="true">←</i></a>
        <a class="category-card category-women" href="women.html"><div class="category-image">${image(categoryImage("women","assets/products/womens-corduroy.jpg"),categoryTitle("women",t("home.categoryWomen")),'loading="lazy"')}</div><span class="category-index">02 · PROBAL</span><div class="category-copy"><h3>${escapeHtml(categoryTitle("women",t("home.categoryWomen")))}</h3><span>${escapeHtml(t("home.womenTag"))}</span></div><i class="arrow" aria-hidden="true">←</i></a>
        <a class="category-card category-kids kids-card" href="kids.html"><div class="category-image">${image(categoryImage("kids","assets/products/kids-hoodie.svg"),categoryTitle("kids",t("home.categoryKids")),'loading="lazy"')}</div><span class="category-index">03 · PROBAL</span><div class="category-copy"><h3>${escapeHtml(categoryTitle("kids",t("home.categoryKids")))}</h3><span>${escapeHtml(t("home.kidsTag"))}</span></div><i class="arrow" aria-hidden="true">←</i></a>
      </div></section><section class="section shell"><div class="section-heading"><div><span class="section-kicker">${escapeHtml(t("home.latestKicker"))}</span><h2>${escapeHtml(t("home.latestTitle"))}</h2></div><a class="text-link" href="men.html">${escapeHtml(t("home.allProducts"))}</a></div>${sampleNotice()}<div class="product-grid">${chosenProducts.map(productCard).join("")}</div></section>
      <section class="shell editorial"><div class="editorial-panel"><div><span class="section-kicker">${escapeHtml(t("home.editorialKicker"))}</span><h3>${escapeHtml(promoTitle)}</h3><p>${escapeHtml(promoText)}</p></div><span class="mini-word">PROBAL</span></div><div class="editorial-panel dark"><div><span class="section-kicker">${escapeHtml(t("home.simpleKicker"))}</span><h3>${escapeHtml(t("home.simpleTitle"))}</h3><p>${escapeHtml(t("home.simpleText"))}</p></div><a class="button button-gold" href="cart.html">${escapeHtml(t("home.goToCart"))}</a></div></section>`;
  }

  function listingProducts(group){
    const groupProducts=products.filter(p=>p.group===group);
    const query=(new URLSearchParams(location.search).get("q")||"").toLocaleLowerCase(i18n.locale);
    const types=[...new Set(groupProducts.map(p=>p.type))];
    const ages=[...new Set(groupProducts.map(p=>p.age).filter(Boolean))];
    byId("page-view").innerHTML=`<section class="page-banner"><div class="shell"><div class="page-banner-box"><div><span class="section-kicker">${t("listing.eyebrow")}</span><h1>${t(`nav.${group}`)}</h1><p>${t("listing.intro")}</p></div><span class="banner-count">${t("listing.sampleCount",{count:fmt(groupProducts.length)})}</span></div></div></section>
      <section class="shell listing-section"><div class="breadcrumbs"><a href="index.html">${t("listing.breadcrumbHome")}</a> / ${t(`nav.${group}`)}</div>${sampleNotice()}
      <div class="filter-bar"><input type="search" id="filterSearch" placeholder="${t("listing.searchPlaceholder")}" aria-label="${t("listing.searchLabel")}" value="${escapeHtml(query)}"><select id="filterType" aria-label="${t("listing.typeAll")}"><option value="">${t("listing.typeAll")}</option>${types.map(type=>`<option value="${escapeHtml(type)}">${typeName(groupProducts.find(p=>p.type===type)||{type})}</option>`).join("")}</select>${ages.length?`<select id="filterAge" aria-label="${t("listing.age")}"><option value="">${t("listing.ageAll")}</option>${ages.map(age=>`<option value="${age}">${t(`product.${age}`)}</option>`).join("")}</select>`:""}<select id="filterSize" aria-label="${t("listing.size")}"><option value="">${t("listing.sizeAll")}</option>${[...new Set(groupProducts.flatMap(p=>p.sizes))].map(size=>`<option value="${escapeHtml(size)}">${escapeHtml(sizeName(size))}</option>`).join("")}</select><input type="number" id="filterPrice" min="0" step="50" placeholder="${t("listing.maxPrice")}" aria-label="${t("listing.priceLabel")}"><select id="filterSort" aria-label="${t("listing.sortLabel")}"><option value="newest">${t("listing.newest")}</option><option value="price-asc">${t("listing.priceAsc")}</option><option value="price-desc">${t("listing.priceDesc")}</option></select></div>
      <div class="product-grid" id="listingGrid">${groupProducts.map(productCard).join("")}</div><div class="empty-results" id="filterEmpty" hidden><h3>${t("listing.noMatchesTitle")}</h3><p>${t("listing.noMatchesText")}</p><button type="button" class="button button-outline" data-reset-filters>${t("listing.reset")}</button></div></section>`;
  }

  function cartSubtotal(cart=getCart()){return cart.reduce((sum,item)=>sum+(Number(item.price)||0)*(Number(item.qty)||0),0);}
  function shippingFor(subtotal){const settings=getSettings();return Number(settings.freeShippingThreshold)>0&&subtotal>=Number(settings.freeShippingThreshold)?0:Number(settings.shippingFee)||0;}
  function renderCart(){
    const cart=getCart();
    if(!cart.length){byId("page-view").innerHTML=`<section class="page-banner"><div class="shell"><div class="page-banner-box"><div><span class="section-kicker">PROBAL</span><h1>${t("cart.title")}</h1><p>${t("cart.intro")}</p></div></div></div></section><section class="shell listing-section"><div class="cart-empty"><div class="empty-icon" aria-hidden="true">♡</div><h2>${t("cart.emptyTitle")}</h2><p>${t("cart.emptyText")}</p><a class="button button-primary" href="men.html">${t("cart.browse")}</a></div></section>`;return;}
    const rows=cart.map(item=>{
      const p=products.find(product=>product.id===item.id);if(!p)return "";
      return `<article class="cart-item" data-cart-key="${escapeHtml(item.key)}">${image(p.image,productName(p),'loading="lazy"')}<div class="cart-item-main"><div class="cart-item-top"><h3>${escapeHtml(productName(p))}</h3><span class="item-unit">${money(p.price)}</span></div><div class="cart-variant-row"><label>${escapeHtml(t("product.size"))}<select data-variant="size">${p.sizes.map(size=>`<option value="${escapeHtml(size)}" ${size===item.size?"selected":""}>${escapeHtml(sizeName(size))}</option>`).join("")}</select></label><label>${escapeHtml(t("product.color"))}<select data-variant="color">${p.colors.map(color=>`<option value="${escapeHtml(color)}" ${color===item.color?"selected":""}>${escapeHtml(colorName(color))}</option>`).join("")}</select></label></div><div class="quantity-control"><button type="button" data-step="-1" aria-label="${escapeHtml(t("cart.decrease"))}">−</button><span>${fmt(item.qty)}</span><button type="button" data-step="1" aria-label="${escapeHtml(t("cart.increase"))}" ${item.qty>=stockFor(p,item.size,item.color)?"disabled":""}>+</button></div></div><div class="cart-item-end"><span class="line-total">${money(p.price*item.qty)}</span><button type="button" class="remove-item" data-remove>${escapeHtml(t("cart.remove"))}</button></div></article>`;
    }).join("");
    const subtotal=cartSubtotal(cart),shipping=shippingFor(subtotal);
    byId("page-view").innerHTML=`<section class="page-banner"><div class="shell"><div class="page-banner-box"><div><span class="section-kicker">PROBAL</span><h1>${t("cart.title")}</h1><p>${t("cart.adjust")}</p></div></div></div></section><section class="shell cart-layout"><div><div class="cart-items">${rows}</div></div><aside class="order-card"><h2>${t("cart.summary")}</h2><p>${t("cart.priceNote")}</p><div class="order-breakdown"><div><span>${t("cart.subtotal")}</span><strong>${money(subtotal)}</strong></div><div><span>${t("cart.shippingFee")}</span><strong>${money(shipping)}</strong></div></div><div class="order-total"><span>${t("cart.total")}</span><strong id="cartSubtotal">${money(subtotal+shipping)}</strong></div><form class="checkout-form" id="checkoutForm" novalidate>
      <label>${t("cart.name")}<input name="name" autocomplete="name" required maxlength="90" placeholder="${t("cart.namePlaceholder")}"></label><label>${t("cart.phone")}<input name="phone" type="tel" autocomplete="tel" required minlength="8" maxlength="20" placeholder="${t("cart.phonePlaceholder")}"></label><label>${t("cart.city")}<input name="city" autocomplete="address-level2" required maxlength="60" placeholder="${t("cart.cityPlaceholder")}"></label><label>${t("cart.address")}<input name="address" autocomplete="street-address" required maxlength="180" placeholder="${t("cart.addressPlaceholder")}"></label><button class="button button-primary" type="submit" ${getSettings().availability==="closed"?"disabled":""}>${t("cart.send")} <span aria-hidden="true">←</span></button><div class="form-status" id="checkoutFeedback" role="status" aria-live="polite"></div><span class="order-hint">${t("cart.hint")}</span></form></aside></section>`;
  }

  function socialLinks(settings){return [["Instagram",settings.instagram],["Facebook",settings.facebook],["TikTok",settings.tiktok]].map(([label,url])=>{const href=safeExternalUrl(url);return href?`<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`:`<span>${label} · ${t("contact.notAdded")}</span>`;}).join("");}
  function renderContact(){
    const s=getSettings();
    const wa=s.whatsappNumber?`<a href="https://wa.me/${encodeURIComponent(cleanPhone(s.whatsappNumber))}" target="_blank" rel="noopener">${escapeHtml(s.whatsappNumber)}</a>`:t("contact.setupHint");
    byId("page-view").innerHTML=`<section class="page-banner"><div class="shell"><div class="page-banner-box"><div><span class="section-kicker">${t("contact.welcome")}</span><h1>${t("contact.title")}</h1><p>${t("contact.intro")}</p></div></div></div></section><section class="shell contact-layout"><div class="contact-info"><h2>${t("contact.welcome")}</h2><p>${t("contact.details")}</p><div class="contact-method"><span>${t("contact.whatsapp")}</span><strong>${wa}</strong></div><div class="contact-method"><span>${t("contact.phone")}</span><strong>${s.phone?escapeHtml(s.phone):t("contact.notAdded")}</strong></div><div class="contact-method"><span>${t("contact.email")}</span><strong>${s.email?escapeHtml(s.email):t("contact.notAdded")}</strong></div><div class="social-list">${socialLinks(s)}</div></div>
      <div class="contact-form-card"><h2>${t("contact.formTitle")}</h2><p>${t("contact.formIntro")}</p><form class="contact-form" id="contactForm" novalidate><label>${t("contact.name")}<input name="name" required maxlength="90" placeholder="${t("contact.namePlaceholder")}"></label><label>${t("contact.phone")}<input name="phone" type="tel" required maxlength="20" placeholder="${t("contact.phonePlaceholder")}"></label><label class="full">${t("contact.message")}<textarea name="message" required maxlength="1000" placeholder="${t("contact.messagePlaceholder")}"></textarea></label><button class="button button-primary" type="submit">${t("contact.send")}</button><div class="form-status full" id="contactFeedback" role="status" aria-live="polite"></div></form></div></section>`;
  }

  function renderSkillsSection(){
    let html='<section class="section shell skills-section"><div class="section-heading"><div><span class="section-kicker">'+escapeHtml(t("skills.kicker"))+'</span><h2>'+escapeHtml(t("skills.title"))+'</h2></div></section><div class="category-grid">';
    for(let i=0;i<5;i++){
      const title=t("skills.items."+i+".title");
      const text=t("skills.items."+i+".text");
      html+='<a class="category-card" href="about.html"><div class="category-image"></div><span class="category-index">'+escapeHtml(t("skills.items."+i+".icon"))+'</span><div class="category-copy"><h3>'+escapeHtml(title)+'</h3><span>'+escapeHtml(text)+'</span></div></a>';
    }
    html+='</div></section>';
    return html;
  }
  function renderAbout(){
    const title=cmsText("about","title",t("nav.about"));
    const body=cmsText("about","body","");
    byId("page-view").innerHTML="<section class=\"page-banner\"><div class=\"shell\"><div class=\"page-banner-box\"><div><span class=\"section-kicker\">PROBAL</span><h1>"+escapeHtml(title)+"</h1><p>"+escapeHtml(t("home.intro"))+"</p></div></div></div></section><section class=\"section shell about-content\"><div class=\"editorial-panel\"><div><span class=\"section-kicker\">PROBAL · "+escapeHtml(t("home.sideNote"))+"</span><h2>"+escapeHtml(title)+"</h2><p>"+escapeHtml(body)+"</p></div><span class=\"mini-word\">PROBAL</span></div></section>";
  }
  function renderSettings(){
    const s=getSettings();
    byId("page-view").innerHTML=`<section class="page-banner"><div class="shell"><div class="page-banner-box"><div><span class="section-kicker">${t("settings.eyebrow")}</span><h1>${t("settings.title")}</h1><p>${t("settings.intro")}</p></div></div></div></section><section class="shell"><div class="settings-card"><h2>${t("settings.cardTitle")}</h2><p>${t("settings.cardIntro")}</p><form class="settings-form" id="settingsForm" novalidate>
      <label><span>${t("settings.whatsapp")}</span><input name="whatsappNumber" inputmode="numeric" value="${escapeHtml(s.whatsappNumber||"")}" placeholder="2126XXXXXXXX" maxlength="15"><span class="field-help">${t("settings.whatsappHelp")}</span></label><label><span>${t("settings.phone")}</span><input name="phone" value="${escapeHtml(s.phone||"")}" placeholder="${t("settings.phonePlaceholder")}"></label><label><span>${t("settings.email")}</span><input name="email" type="email" value="${escapeHtml(s.email||"")}" placeholder="${t("settings.emailPlaceholder")}"></label><label><span>${t("settings.instagram")}</span><input name="instagram" type="url" value="${escapeHtml(s.instagram||"")}" placeholder="https://instagram.com/..."></label><label><span>${t("settings.facebook")}</span><input name="facebook" type="url" value="${escapeHtml(s.facebook||"")}" placeholder="https://facebook.com/..."></label><label><span>${t("settings.tiktok")}</span><input name="tiktok" type="url" value="${escapeHtml(s.tiktok||"")}" placeholder="https://tiktok.com/@..."></label>
      <div class="settings-actions"><button type="submit" class="button button-primary">${t("settings.save")}</button><button type="button" class="button button-outline" id="downloadConfig">${t("settings.download")}</button></div><div id="settingsFeedback" class="form-status" role="status" aria-live="polite"></div></form><div class="settings-instructions"><strong>${t("settings.instructionsTitle")}</strong> ${t("settings.instructions")}</div></div></section>`;
  }

  function updateMetadata(){
    const page=document.body.dataset.page;
    document.title=t(`meta.${page}`);
    const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=t("meta.description");
    const icon=document.querySelector('link[rel="icon"]');
    if(icon){const iconUrl=getSettings().logoUrl||"assets/brand/probal-mark.svg";icon.href=iconUrl;icon.type=/\.svg(?:\?|$)/i.test(iconUrl)?"image/svg+xml":"image/png";}
  }
  let revealObserver;
  function revealPageContent(){
    const root=byId("page-view");
    if(!root||window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
    if(!revealObserver)revealObserver=new IntersectionObserver((entries,observer)=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}});
    },{threshold:.12,rootMargin:"0px 0px -28px 0px"});
    const targets=root.querySelectorAll(".hero-copy > *, .hero-rail, .section-heading, .category-card, .editorial-panel, .product-card, .page-banner-box, .listing-top > *, .filter-bar, .cart-item, .order-card, .contact-info, .contact-form-card, .settings-card");
    targets.forEach((element,index)=>{
      if(element.classList.contains("reveal-on-scroll"))return;
      element.classList.add("reveal-on-scroll");
      element.style.setProperty("--reveal-delay",`${(index%4)*65}ms`);
      revealObserver.observe(element);
    });
  }
  function renderPage(){
    const page=document.body.dataset.page;
    if(page==="home")renderHome();else if(["men","women","kids"].includes(page))listingProducts(page);else if(page==="cart")renderCart();else if(page==="contact")renderContact();else if(page==="about"){renderAbout();byId("page-view").insertAdjacentHTML("beforeend",renderSkillsSection());}else if(page==="settings")renderSettings();else renderHome();
    renderHeader();renderFooter();updateCartBadge();updateMetadata();revealPageContent();
  }
  function updateCartBadge(){
    const badge=byId("cartCount");if(!badge)return;
    const count=getCart().reduce((sum,item)=>sum+item.qty,0);
    badge.textContent=count>99?"99+":fmt(count);
    badge.setAttribute("aria-label",`${fmt(count)} ${t("header.cart")}`);
    badge.classList.remove("is-bumping");void badge.offsetWidth;badge.classList.add("is-bumping");
  }
  function toast(message){const root=byId("toast-root");if(!root)return;root.innerHTML=`<div class="toast" role="status">${escapeHtml(message)}</div>`;window.setTimeout(()=>{if(root)root.innerHTML="";},2600);}

  function showProductModal(id){
    const p=products.find(item=>item.id===id);if(!p)return;
    const root=byId("modal-root");
    const size=p.sizes[0],color=p.colors[0],available=stockFor(p,size,color);
    const gallery=p.images?.length?p.images:[p.image];
    root.innerHTML=`<div class="modal-backdrop" role="presentation"><section class="product-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button class="modal-close" type="button" aria-label="${escapeHtml(t("product.close"))}">×</button><div class="modal-gallery"><div class="modal-gallery-main">${image(gallery[0],productName(p),'id="productGalleryImage"')}</div>${gallery.length>1?`<div class="modal-thumbnails" aria-label="${escapeHtml(productName(p))}">${gallery.map((src,index)=>`<button type="button" data-gallery-image="${escapeHtml(src)}" aria-label="${escapeHtml(productName(p))} ${index+1}" aria-pressed="${index===0}">${image(src,productName(p))}</button>`).join("")}</div>`:""}</div><div class="modal-content"><span class="product-category">${escapeHtml(groupName(p))} · ${escapeHtml(typeName(p))}</span><h2 id="modalTitle">${escapeHtml(productName(p))}</h2><div class="modal-price">${money(p.price)}${p.price<p.originalPrice?` <small class="price-old">${money(p.originalPrice)}</small>`:""}</div><p>${escapeHtml(productDescription(p))}</p><div class="modal-options"><label>${escapeHtml(t("product.size"))}<select id="modalSize">${p.sizes.map((value,i)=>`<option value="${escapeHtml(value)}" ${i===0?"selected":""}>${escapeHtml(sizeName(value))}</option>`).join("")}</select></label><label>${escapeHtml(t("product.color"))}<select id="modalColor">${p.colors.map(value=>`<option value="${escapeHtml(value)}">${escapeHtml(colorName(value))}</option>`).join("")}</select></label></div><label class="modal-quantity">${escapeHtml(t("product.quantity"))} <input id="modalQty" type="number" min="1" max="${Math.max(1,Math.min(20,Number.isFinite(available)?available:20))}" value="1"></label><div class="modal-actions"><button type="button" class="button button-primary" data-modal-add="${escapeHtml(p.id)}" ${available<=0?"disabled":""}>${escapeHtml(available<=0?t("product.soldOut"):t("product.add"))}</button><span class="form-status" id="modalStock" role="status" aria-live="polite"></span></div></div></section></div>`;
    document.body.classList.add("modal-open");root.querySelector(".modal-close").focus();syncModalStock();
  }
  function syncModalStock(){
    const add=byId("modal-root")?.querySelector("[data-modal-add]");if(!add)return;
    const p=products.find(item=>item.id===add.dataset.modalAdd);if(!p)return;
    const size=byId("modalSize")?.value,color=byId("modalColor")?.value,key=`${p.id}|${size}|${color}`;
    const existing=getCart().find(item=>item.key===key)?.qty||0,available=Math.max(0,stockFor(p,size,color)-existing),qty=byId("modalQty");
    if(qty){qty.max=String(Math.max(1,Math.min(20,available)));if(Number(qty.value)>available)qty.value=String(Math.max(1,available));}
    add.disabled=available<=0;add.textContent=t(available<=0?"product.soldOut":"product.add");
    const status=byId("modalStock");if(status)status.textContent=Number.isFinite(stockFor(p,size,color))?`${fmt(available)} ${t("product.available")}`:"";
  }
  function closeModal(){const root=byId("modal-root");if(root)root.innerHTML="";document.body.classList.remove("modal-open");}
  function closeCartDrawer(){const root=byId("cart-drawer-root");if(root)root.innerHTML="";document.body.classList.remove("drawer-open");}
  function openCartDrawer(id){
    const product=products.find(item=>item.id===id),item=getCart().find(row=>row.id===id);if(!product||!item)return;
    let root=byId("cart-drawer-root");
    if(!root){root=document.createElement("div");root.id="cart-drawer-root";document.body.appendChild(root);}
    root.innerHTML=`<div class="cart-drawer-scrim" data-close-cart></div><aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="${escapeHtml(t("cart.title"))}"><button type="button" class="cart-drawer-close" data-close-cart aria-label="${escapeHtml(t("product.close"))}">×</button><span class="section-kicker">${escapeHtml(t("feedback.added"))}</span><h2>${escapeHtml(t("cart.title"))}</h2><div class="cart-drawer-item">${image(product.image,productName(product))}<div><strong>${escapeHtml(productName(product))}</strong><span>${escapeHtml(sizeName(item.size))} · ${escapeHtml(colorName(item.color))}</span><span>${fmt(item.qty)} × ${money(product.price)}</span></div></div><div class="cart-drawer-total"><span>${escapeHtml(t("cart.subtotal"))}</span><strong>${money(cartSubtotal())}</strong></div><a class="button button-primary" href="cart.html">${escapeHtml(t("cart.title"))}<span aria-hidden="true">←</span></a><button type="button" class="cart-drawer-continue" data-close-cart>${escapeHtml(t("home.discover"))}</button></aside>`;
    document.body.classList.add("drawer-open");
    root.querySelector(".cart-drawer-close")?.focus();
  }
  function addItem(id,size,color,qty=1){
    const p=products.find(item=>item.id===id);if(!p)return;
    const key=`${id}|${size}|${color}`;const cart=getCart();const existing=cart.find(item=>item.key===key);
    const available=stockFor(p,size,color),wanted=(existing?.qty||0)+qty;
    if(wanted>available||wanted>99){toast(t(available<=0?"product.soldOut":"product.stockError"));return false;}
    if(existing)existing.qty=wanted;else cart.push({id,key,size,color,qty:Math.min(99,qty),price:p.price});
    saveCart(cart);openCartDrawer(id);
    return true;
  }
  function refreshCart(){renderCart();updateCartBadge();revealPageContent();}
  function changeCartVariant(row,field,value){
    const key=row.dataset.cartKey;const cart=getCart();const idx=cart.findIndex(item=>item.key===key);if(idx<0)return;
    const item=cart[idx];item[field]=value;item.key=`${item.id}|${item.size}|${item.color}`;
    const p=products.find(product=>product.id===item.id),available=p?stockFor(p,item.size,item.color):0;
    if(item.qty>available){toast(t("product.stockError"));refreshCart();return;}
    const duplicate=cart.findIndex((other,i)=>i!==idx&&other.key===item.key);
    if(duplicate>=0){if(cart[duplicate].qty+item.qty>available){toast(t("product.stockError"));refreshCart();return;}cart[duplicate].qty=Math.min(99,cart[duplicate].qty+item.qty);cart.splice(idx,1);}
    saveCart(cart);refreshCart();
  }
  function applyListingFilters(){
    const grid=byId("listingGrid");if(!grid)return;
    const group=document.body.dataset.page;
    const query=(byId("filterSearch")?.value||"").trim().toLocaleLowerCase(i18n.locale);
    const type=byId("filterType")?.value||"";const size=byId("filterSize")?.value||"";const age=byId("filterAge")?.value||"";
    const rawPrice=byId("filterPrice")?.value;const maxPrice=rawPrice===""?Infinity:Number(rawPrice);
    const sort=byId("filterSort")?.value||"newest";
    let list=products.filter(p=>p.group===group&&(!query||`${productName(p)} ${typeName(p)} ${groupName(p)}`.toLocaleLowerCase(i18n.locale).includes(query))&&(!type||p.type===type)&&(!size||p.sizes.includes(size))&&(!age||p.age===age)&&p.price<=maxPrice);
    if(sort==="price-asc")list.sort((a,b)=>a.price-b.price);else if(sort==="price-desc")list.sort((a,b)=>b.price-a.price);else list.sort((a,b)=>b.date-a.date);
    if(revealObserver)grid.querySelectorAll(".reveal-on-scroll").forEach(element=>revealObserver.unobserve(element));
    grid.innerHTML=list.length?list.map(productCard).join(""):"";
    const empty=byId("filterEmpty");if(empty)empty.hidden=list.length>0;
    revealPageContent();
  }
  function whatsappUrl(number,message){const digits=cleanPhone(number);if(digits.length<8||digits.length>15)return "";return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;}
  function setFormError(status,message,field){if(status)status.textContent=message;if(field)field.focus();}
  function validateRequired(form,status,phoneName){
    const empty=[...form.querySelectorAll("[required]")].find(field=>!String(field.value||"").trim());
    if(empty){setFormError(status,t("cart.required"),empty);return false;}
    if(phoneName){const field=form.elements.namedItem(phoneName);const digits=cleanPhone(field.value);if(digits.length<8||digits.length>15){setFormError(status,t("cart.invalidPhone"),field);return false;}}
    return true;
  }
  function showSettingsLink(status,message){if(status)status.textContent=message;}
  async function handleCheckout(form){
    const status=byId("checkoutFeedback");if(status)status.textContent="";
    if(!validateRequired(form,status,"phone"))return;
    const cart=getCart();if(!cart.length){setFormError(status,t("cart.emptyError"));return;}
    const data=new FormData(form);
    const submit=form.querySelector('[type="submit"]');if(submit)submit.disabled=true;
    if(status)status.textContent=t("cart.sending");
    try{
      const response=await fetch("/api/public/orders",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({name:data.get("name"),phone:data.get("phone"),city:data.get("city"),address:data.get("address"),language:i18n.lang,items:cart.map(item=>({productId:item.id,size:item.size,color:item.color,quantity:item.qty}))})});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(result.error||t("cart.invalidNumber"));
      saveCart([]);
      if(result.whatsappUrl){location.assign(result.whatsappUrl);return;}
      renderCart();updateCartBadge();toast(t("cart.orderSaved"));
    }catch(error){if(status)status.textContent=error.message||t("cart.invalidNumber");}
    finally{if(submit?.isConnected)submit.disabled=false;}
  }
  function openWhatsApp(url){if(!url)return false;window.open(url,"_blank","noopener,noreferrer");return true;}
  function handleContact(form){
    const status=byId("contactFeedback");if(status)status.textContent="";
    if(!validateRequired(form,status,"phone"))return;
    const number=cleanPhone(getSettings().whatsappNumber);
    if(number.length<8||number.length>15){showSettingsLink(status,t("contact.configure"));return;}
    const data=new FormData(form);
    const message=[t("contact.messageTitle"),"",`${t("contact.name")}: ${data.get("name")}`,`${t("contact.phone")}: ${data.get("phone")}`,"",String(data.get("message")||"")].join("\n");
    if(openWhatsApp(whatsappUrl(number,message)))toast(t("contact.sent"));
  }
  function handleSettings(form){
    const feedback=byId("settingsFeedback");const data=Object.fromEntries(new FormData(form).entries());const phone=cleanPhone(data.whatsappNumber);
    if(data.whatsappNumber&&(phone.length<8||phone.length>15)){setFormError(feedback,t("settings.badNumber"),form.elements.namedItem("whatsappNumber"));return false;}
    for(const field of ["instagram","facebook","tiktok"]){if(data[field]&&!safeExternalUrl(data[field])){setFormError(feedback,t("settings.badUrl"),form.elements.namedItem(field));return false;}}
    if(data.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){setFormError(feedback,t("settings.badEmail"),form.elements.namedItem("email"));return false;}
    data.whatsappNumber=phone;setSettings(data);renderFooter();if(feedback)feedback.textContent=t("settings.saved");return true;
  }
  function downloadSettings(){
    const form=byId("settingsForm");const data=Object.fromEntries(new FormData(form).entries());const digits=cleanPhone(data.whatsappNumber);
    if(data.whatsappNumber&&(digits.length<8||digits.length>15)){setFormError(byId("settingsFeedback"),t("settings.badDownloadNumber"),form.elements.namedItem("whatsappNumber"));return;}
    data.whatsappNumber=digits;
    const content=`/* PROBAL store settings — add real business details before publishing. */\nwindow.PROPAL_CONFIG = ${JSON.stringify(data,null,2)};\n`;
    const blob=new Blob([content],{type:"text/javascript;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="store-config.js";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
    byId("settingsFeedback").textContent=t("settings.downloaded");
  }

  function changeLanguagePreservingState(language){
    const inputs=[...document.querySelectorAll("#page-view input, #page-view select, #page-view textarea")].map(field=>({id:field.id,name:field.name,variant:field.dataset.variant,cartKey:field.closest("[data-cart-key]")?.dataset.cartKey,value:field.value}));
    const modalAdd=byId("modal-root").querySelector("[data-modal-add]");
    const modalState=modalAdd?{id:modalAdd.dataset.modalAdd,size:byId("modalSize").value,color:byId("modalColor").value,qty:byId("modalQty").value}:null;
    closeModal();i18n.setLanguage(language);renderPage();
    for(const saved of inputs){
      let field=saved.id?byId(saved.id):null;
      if(!field&&saved.variant)field=document.querySelector(`[data-cart-key="${CSS.escape(saved.cartKey)}"] [data-variant="${saved.variant}"]`);
      if(!field&&saved.name)field=document.querySelector(`#page-view [name="${CSS.escape(saved.name)}"]`);
      if(field)field.value=saved.value;
    }
    if(["men","women","kids"].includes(document.body.dataset.page))applyListingFilters();
    if(modalState){showProductModal(modalState.id);byId("modalSize").value=modalState.size;byId("modalColor").value=modalState.color;byId("modalQty").value=modalState.qty;}
  }

  document.addEventListener("click",event=>{
    const menu=event.target.closest(".menu-toggle");if(menu){const nav=document.querySelector(".nav-links");const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));return;}
    if(event.target.closest(".nav-links a")){document.querySelector(".nav-links")?.classList.remove("open");document.querySelector(".menu-toggle")?.setAttribute("aria-expanded","false");}
    if(event.target.closest("[data-close-cart]")){closeCartDrawer();return;}
    const galleryButton=event.target.closest("[data-gallery-image]");if(galleryButton){const main=byId("productGalleryImage");if(main){main.src=galleryButton.dataset.galleryImage;main.classList.remove("gallery-image-change");void main.offsetWidth;main.classList.add("gallery-image-change");}galleryButton.closest(".modal-thumbnails").querySelectorAll("[data-gallery-image]").forEach(button=>button.setAttribute("aria-pressed",String(button===galleryButton)));return;}
    const heroDot=event.target.closest("[data-hero-dot]");if(heroDot){setHeroSlide(Number(heroDot.dataset.heroDot));return;}
    if(event.target.closest("[data-hero-next]")){setHeroSlide(currentHeroSlide+1);return;}
    if(event.target.closest("[data-hero-prev]")){setHeroSlide(currentHeroSlide-1);return;}
    const add=event.target.closest("[data-add]");if(add){event.preventDefault();showProductModal(add.dataset.add);return;}
    const view=event.target.closest("[data-view]");if(view){showProductModal(view.dataset.view);return;}
    const modalAdd=event.target.closest("[data-modal-add]");if(modalAdd){const qty=Math.max(1,Math.min(20,Number(byId("modalQty").value)||1));if(addItem(modalAdd.dataset.modalAdd,byId("modalSize").value,byId("modalColor").value,qty))closeModal();return;}
    if(event.target.closest(".modal-close")||event.target.classList.contains("modal-backdrop")){closeModal();return;}
    const remove=event.target.closest("[data-remove]");if(remove){const row=remove.closest("[data-cart-key]");saveCart(getCart().filter(item=>item.key!==row.dataset.cartKey));refreshCart();toast(t("cart.removed"));return;}
    const step=event.target.closest("[data-step]");if(step){const row=step.closest("[data-cart-key]");const cart=getCart();const item=cart.find(x=>x.key===row.dataset.cartKey);if(!item)return;const p=products.find(product=>product.id===item.id),next=item.qty+Number(step.dataset.step);if(next<1){saveCart(cart.filter(x=>x!==item));toast(t("cart.removed"));}else if(p&&next>stockFor(p,item.size,item.color)){toast(t("product.stockError"));return;}else item.qty=next,saveCart(cart);refreshCart();return;}
    if(event.target.closest("[data-reset-filters]")){for(const id of ["filterSearch","filterType","filterAge","filterSize","filterPrice","filterSort"]){const field=byId(id);if(field)field.value=id==="filterSort"?"newest":"";}applyListingFilters();return;}
    if(event.target.closest("#downloadConfig")){downloadSettings();return;}
  });
  document.addEventListener("keydown",event=>{const view=event.target.closest("[data-view]");if(view&&(event.key==="Enter"||event.key===" ")){event.preventDefault();showProductModal(view.dataset.view);}if(event.key==="Escape"){closeModal();closeCartDrawer();}});
  document.addEventListener("change",event=>{
    if(event.target.matches("#languageSelect")){changeLanguagePreservingState(event.target.value);return;}
    if(event.target.matches("#modalSize,#modalColor")){syncModalStock();return;}
    const variant=event.target.closest("[data-variant]");if(variant){changeCartVariant(variant.closest("[data-cart-key]"),variant.dataset.variant,variant.value);return;}
    if(event.target.matches("#filterType,#filterAge,#filterSize,#filterSort"))applyListingFilters();
  });
  document.addEventListener("input",event=>{if(event.target.matches("#filterSearch,#filterPrice"))applyListingFilters();});
  document.addEventListener("submit",event=>{
    if(event.target.id==="globalSearch"){event.preventDefault();const q=new FormData(event.target).get("q").trim();location.href=`index.html${q?`?q=${encodeURIComponent(q)}`:""}`;}
    if(event.target.id==="checkoutForm"){event.preventDefault();handleCheckout(event.target);}
    if(event.target.id==="contactForm"){event.preventDefault();handleContact(event.target);}
    if(event.target.id==="settingsForm"){event.preventDefault();handleSettings(event.target);}
  });

  window.addEventListener("scroll",updateHeaderOnScroll,{passive:true});
  async function loadPublicStore(){
    try{
      const response=await fetch("/api/public/store",{credentials:"same-origin",headers:{Accept:"application/json"}});
      if(!response.ok)throw new Error("Store data unavailable");
      const data=await response.json();
      if(!Array.isArray(data.products)||!Array.isArray(data.categories))throw new Error("Store data is invalid");
      products=data.products.map(product=>({...product,age:product.group==="kids"?"ageRange":undefined}));
      storeSettings=data.settings||{};storeCms=data.cms||{};storeCategories=data.categories;
    }catch(error){console.warn("Using the preview catalogue because store data could not be loaded.",error);}
    renderPage();
  }
  loadPublicStore();
})();
