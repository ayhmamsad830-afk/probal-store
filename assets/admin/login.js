(() => {
  const words = {
    en: { secureWorkspace: "SECURE WORKSPACE", manageStore: "Manage your store with confidence.", dashboardIntro: "Products, orders, stock and store content in one place.", adminPortal: "Admin portal", backToStore: "← Back to store", welcomeBack: "WELCOME BACK", signIn: "Sign in to your workspace", signInHint: "Enter your administrator username and password.", username: "Username or email", password: "Password", signInButton: "Sign in", privacyNote: "Only authorized administrators can access store management.", allRights: "All rights reserved" },
    fr: { secureWorkspace: "ESPACE SÉCURISÉ", manageStore: "Gérez votre boutique en toute confiance.", dashboardIntro: "Produits, commandes, stock et contenu au même endroit.", adminPortal: "Espace administrateur", backToStore: "← Retour à la boutique", welcomeBack: "BON RETOUR", signIn: "Connectez-vous à votre espace", signInHint: "Saisissez votre identifiant et votre mot de passe.", username: "Identifiant ou e-mail", password: "Mot de passe", signInButton: "Se connecter", privacyNote: "La gestion est réservée aux administrateurs autorisés.", allRights: "Tous droits réservés" },
    ar: { secureWorkspace: "مساحة آمنة", manageStore: "أدر متجرك بكل سهولة وثقة.", dashboardIntro: "المنتجات والطلبات والمخزون ومحتوى المتجر في مكان واحد.", adminPortal: "بوابة الإدارة", backToStore: "العودة إلى المتجر ←", welcomeBack: "مرحباً بعودتك", signIn: "سجّل الدخول إلى لوحة التحكم", signInHint: "أدخل اسم المستخدم وكلمة مرور الإدارة.", username: "اسم المستخدم أو البريد", password: "كلمة المرور", signInButton: "تسجيل الدخول", privacyNote: "إدارة المتجر متاحة للمسؤولين المصرح لهم فقط.", allRights: "جميع الحقوق محفوظة" }
  };
  const select = document.getElementById("loginLanguage");
  const form = document.getElementById("loginForm");
  const errorBox = document.getElementById("loginError");
  let csrfToken = "";
  const langKey = "probal_admin_language";
  function setLanguage(lang) {
    const selected = words[lang] ? lang : "en";
    document.documentElement.lang = selected;
    document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", selected === "ar");
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const value = words[selected][element.dataset.i18n];
      if (value) element.textContent = value;
    });
    localStorage.setItem(langKey, selected);
    if (select) select.value = selected;
  }
  async function readCsrf() {
    const response = await fetch("/api/auth/csrf", { credentials: "same-origin" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not start a secure login session.");
    csrfToken = data.csrfToken;
  }
  select?.addEventListener("change", () => setLanguage(select.value));
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    errorBox.textContent = "";
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    try {
      if (!csrfToken) await readCsrf();
      const fields = new FormData(form);
      const response = await fetch("/api/auth/login", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken }, body: JSON.stringify({ username: fields.get("username"), password: fields.get("password") }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Sign-in failed.");
      location.assign("/admin");
    } catch (error) { errorBox.textContent = error.message || "Sign-in failed. Try again."; }
    finally { button.disabled = false; }
  });
  setLanguage(localStorage.getItem(langKey) || "en");
  readCsrf().catch(error => { errorBox.textContent = error.message; });
})();
(() => {
  const form = document.getElementById("loginForm");
  const errorBox = document.getElementById("loginError");
  const passwordInput = form?.querySelector("input[name=password]");
  const toggleButton = document.getElementById("togglePassword");
  toggleButton?.addEventListener("click", () => {
    if (!passwordInput) return;
    const reveal = passwordInput.type === "password";
    passwordInput.type = reveal ? "text" : "password";
    toggleButton.textContent = reveal ? "Hide" : "Show";
    toggleButton.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
  });
  form?.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", () => {
      if (errorBox?.textContent) errorBox.textContent = "";
    });
  });
})();
