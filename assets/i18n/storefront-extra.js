(() => {
  const translations = window.PROPAL_TRANSLATIONS;
  const extra = {
    en: {
      product: { soldOut: "Sold out", stockError: "That quantity is not available. Update your cart and try again.", available: "available" },
      cart: { subtotal: "Items subtotal", shippingFee: "Delivery", priceNote: "Prices are shown in Moroccan dirhams.", sending: "Saving your order…", orderSaved: "Order saved. The store will contact you to confirm delivery." }
    },
    fr: {
      product: { soldOut: "Épuisé", stockError: "Cette quantité n’est pas disponible. Modifiez votre panier.", available: "disponible(s)" },
      cart: { subtotal: "Sous-total des articles", shippingFee: "Livraison", priceNote: "Prix indiqués en dirhams marocains.", sending: "Enregistrement de votre commande…", orderSaved: "Commande enregistrée. La boutique vous contactera pour confirmer la livraison." }
    },
    ar: {
      product: { soldOut: "نفد المخزون", stockError: "الكمية المطلوبة غير متوفرة. حدّث السلة وحاول مجدداً.", available: "متاح" },
      cart: { subtotal: "مجموع المنتجات", shippingFee: "التوصيل", priceNote: "الأسعار بالدرهم المغربي.", sending: "جارٍ حفظ طلبك…", orderSaved: "تم حفظ الطلب. سيتواصل معك المتجر لتأكيد التوصيل." }
    }
  };
  for (const [language, values] of Object.entries(extra)) {
    translations[language].product = { ...translations[language].product, ...values.product };
    translations[language].cart = { ...translations[language].cart, ...values.cart };
  }
})();
