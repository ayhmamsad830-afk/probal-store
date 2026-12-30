(() => {
  const supported = ["ar", "fr", "en"];
  const langKey = "propal_language_v1";
  const saved = (() => { try { return localStorage.getItem(langKey); } catch { return null; } })();
  let current = supported.includes(saved) ? saved : "ar";
  const locales = {ar:"ar-MA",fr:"fr-MA",en:"en-MA"};
  const dictionary = () => window.PROPAL_TRANSLATIONS?.[current] || window.PROPAL_TRANSLATIONS?.ar || {};
  function t(path, variables={}) {
    const value = path.split(".").reduce((node,key)=>node && node[key]!==undefined?node[key]:undefined,dictionary());
    return String(value ?? path).replace(/\{(\w+)\}/g,(_,key)=>String(variables[key] ?? `{${key}}`));
  }
  function applyDocumentLanguage() {
    document.documentElement.lang=current;
    document.documentElement.dir=current==="ar"?"rtl":"ltr";
    document.body?.setAttribute("lang",current);
    document.body?.setAttribute("dir",current==="ar"?"rtl":"ltr");
  }
  function setLanguage(language) {
    if(!supported.includes(language))return false;
    current=language;
    try { localStorage.setItem(langKey,current); } catch {}
    applyDocumentLanguage();
    return true;
  }
  function number(value, options={}) {
    return new Intl.NumberFormat(locales[current],{maximumFractionDigits:0,...options}).format(value);
  }
  function money(value) {
    return new Intl.NumberFormat(locales[current],{style:"currency",currency:"MAD",maximumFractionDigits:0}).format(value);
  }
  window.PROPAL_I18N={t,setLanguage,get lang(){return current;},get locale(){return locales[current];},number,money,applyDocumentLanguage};
  applyDocumentLanguage();
})();
