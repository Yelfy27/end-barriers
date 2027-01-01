(() => {
  "use strict";
  // The Web3Forms public access key is configured in index.html; test delivery after deployment.
  let language = "en";
  const get = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const set = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* Browsing without storage is fine. */ }
  };
  const status = document.querySelector("#form-status");
  let statusKey = "";
  const messages = {
    setup: {en:"Online form activation is pending. Please email yelfy@endbarriers.org directly.", es:"La activación del formulario está pendiente. Escribe directamente a yelfy@endbarriers.org."},
    sending: {en:"Sending your message…",es:"Enviando tu mensaje…"},
    success: {en:"Thank you! Your message has been sent.",es:"¡Gracias! Tu mensaje ha sido enviado."},
    error: {en:"We couldn't send your message. Please try again or email yelfy@endbarriers.org.",es:"No pudimos enviar tu mensaje. Inténtalo de nuevo o escribe a yelfy@endbarriers.org."}
  };
  function showStatus(key) {
    statusKey = key;
    if (!status) return;
    status.textContent = key ? messages[key][language] : "";
    status.classList.toggle("error", key === "error");
  }
  function changeLanguage(value) {
    language = value === "es" ? "es" : "en";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-en][data-es]").forEach(el => {
      el.textContent = el.dataset[language];
    });
    document.querySelectorAll("[data-alt-en]").forEach(el => {
      el.alt = el.dataset[language === "es" ? "altEs" : "altEn"];
    });
    document.querySelectorAll("[data-language]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.language === language));
    });
    const langField = document.querySelector('input[name="language"]');
    if (langField) langField.value = language;
    document.title = document.body.dataset[language === "es" ? "titleEs" : "titleEn"];
    set("endbarriers-language", language);
    showStatus(statusKey);
  }
  document.querySelectorAll("[data-language]").forEach(btn => btn.addEventListener("click", () => changeLanguage(btn.dataset.language)));
  changeLanguage(get("endbarriers-language") || "en");
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  function closeMenu() { nav?.classList.remove("open"); menu?.setAttribute("aria-expanded", "false"); }
  menu?.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(opened));
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav?.classList.contains("open")) {closeMenu();menu?.focus();}
  });
  const form = document.querySelector("#contact-form");
  if (form) {
    const keyInput = form.querySelector('input[name="access_key"]');
    const button = form.querySelector('button[type="submit"]');
    const topicSelect = form.querySelector("#topic");
    const topic = new URLSearchParams(location.search).get("topic");
    if (topic && [...topicSelect.options].some(opt => opt.value === topic)) topicSelect.value = topic;
    const isConfigured = () => !!keyInput.value.trim() && !keyInput.value.includes("YOUR_WEB3FORMS");
    if (!isConfigured()) showStatus("setup");
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!isConfigured()) { showStatus("setup"); return; }
      if (form.elements.botcheck.checked) return;
      button.disabled = true;
      showStatus("sending");
      try {
        const data = Object.fromEntries(new FormData(form).entries());
        data.topic = topicSelect.options[topicSelect.selectedIndex].textContent;
        const response = await fetch(form.action, {
          method: "POST",
          headers: {"Content-Type":"application/json","Accept":"application/json"},
          body: JSON.stringify(data)
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error("Submission failed");
        form.reset();
        form.elements.language.value = language;
        showStatus("success");
      } catch { showStatus("error"); }
      finally { button.disabled = false; }
    });
  }
})();
