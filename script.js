// FemBoyGamerTechGuy — Services site script.
// Builds the contact email from split parts (spam precaution), wires the
// "Request a job" mailto links with a prefilled checklist, adds a
// "Copy email" button, an EN/RO language toggle and a light/dark theme
// toggle. No external requests, no tracking.
(function () {
  "use strict";

  // Email address split into parts so it never appears whole in the HTML.
  var user = "FemBoyGamerTechGuy";
  var user2 = "Work1";
  var domain = "proton";
  var tld = "me";
  var EMAIL = user + user2 + "@" + domain + "." + tld; // FemBoyGamerTechGuyWork1@proton.me

  var SUBJECTS = {
    en: "Job request for FemBoyGamerTechGuy",
    ro: "Cerere de proiect pentru FemBoyGamerTechGuy"
  };
  var BODY_LINES = {
    en: [
      "Hi FemBoyGamerTechGuy,",
      "",
      "I'd like to request a job. Details:",
      "",
      "1. What it should do:",
      "2. What platform/browser/OS it runs on:",
      "3. Any files, formats or accounts involved:",
      "4. What is NOT included:",
      "5. Deadline, if any:",
      "",
      "Thanks."
    ],
    ro: [
      "Salut FemBoyGamerTechGuy,",
      "",
      "Aș dori să cer un proiect. Detalii:",
      "",
      "1. Ce ar trebui să facă:",
      "2. Pe ce platformă/browser/sistem de operare rulează:",
      "3. Orice fișiere, formate sau conturi implicate:",
      "4. Ce NU este inclus:",
      "5. Termen limită, dacă există:",
      "",
      "Mulțumesc."
    ]
  };

  var COPY_LABELS = { en: "Copy email", ro: "Copiază e-mailul" };
  var COPY_DONE = { en: "Copied!", ro: "Copiat!" };
  var COPY_FAIL = {
    en: "Copy failed — select the address above",
    ro: "Copierea a eșuat — selectează adresa de mai sus"
  };
  // The theme button shows the mode it switches TO.
  var THEME_LABELS = {
    en: { dark: "Light mode", light: "Dark mode" },
    ro: { dark: "Mod luminos", light: "Mod întunecat" }
  };
  var LANG_LABELS = { en: "RO", ro: "EN" };
  var THEME_ICON_DARK = "🌙";
  var THEME_ICON_LIGHT = "☀️";

  var lang = "en";
  var STORAGE_LANG = "fbgt-lang";
  var STORAGE_THEME = "fbgt-theme";

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  // ---- Language ----

  // Each element keeps its English text in data-en on first swap,
  // so we can translate back and forth any number of times.
  function applyLanguage(newLang) {
    lang = newLang;
    var nodes = document.querySelectorAll("[data-ro]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.hasAttribute("data-en")) {
        // Trim to normalise whitespace around the original text.
        el.setAttribute("data-en", el.textContent.trim());
      }
      el.textContent = (lang === "ro") ? el.getAttribute("data-ro") : el.getAttribute("data-en");
    }
    // aria-label translations live on their own attribute.
    var ariaNodes = document.querySelectorAll("[data-ro-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var a = ariaNodes[j];
      if (!a.hasAttribute("data-en-aria")) {
        a.setAttribute("data-en-aria", a.getAttribute("aria-label"));
      }
      a.setAttribute("aria-label", (lang === "ro") ? a.getAttribute("data-ro-aria") : a.getAttribute("data-en-aria"));
    }
    document.documentElement.setAttribute("lang", lang);

    var langBtn = document.getElementById("langToggle");
    if (langBtn) { langBtn.textContent = LANG_LABELS[lang]; }
    var copyBtn = document.getElementById("copyEmail");
    if (copyBtn) { copyBtn.textContent = COPY_LABELS[lang]; }

    updateMailto();
    updateThemeButton();
  }

  function updateMailto() {
    var mailto = "mailto:" + encodeURIComponent(EMAIL) +
      "?subject=" + encodeURIComponent(SUBJECTS[lang]) +
      "&body=" + encodeURIComponent(BODY_LINES[lang].join("\n"));
    var mailtoLinks = document.querySelectorAll("[data-mailto]");
    for (var i = 0; i < mailtoLinks.length; i++) {
      mailtoLinks[i].href = mailto;
    }
  }

  // ---- Theme ----

  // Initial toggle label reflects the current state: the theme button
  // shows the mode you would switch TO.
  function currentTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") { return attr; }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function updateThemeButton() {
    var themeBtn = document.getElementById("themeToggle");
    if (!themeBtn) { return; }
    var theme = currentTheme();
    var labels = THEME_LABELS[lang] || THEME_LABELS.en;
    // Show the mode the click would switch to.
    themeBtn.textContent = (theme === "dark")
      ? THEME_ICON_LIGHT + " " + labels.dark
      : THEME_ICON_DARK + " " + labels.light;
  }

  function setTheme(theme) {
    if (theme === "dark" || theme === "light") {
      document.documentElement.setAttribute("data-theme", theme);
      storageSet(STORAGE_THEME, theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
      try { window.localStorage.removeItem(STORAGE_THEME); } catch (e) { /* ignore */ }
    }
    updateThemeButton();
  }

  // ---- Init ----

  // Show the email address on the page.
  var emailText = document.getElementById("emailText");
  if (emailText) {
    emailText.textContent = EMAIL;
    var emailBox = document.getElementById("emailBox");
    if (emailBox) { emailBox.hidden = false; }
  }

  var savedLang = storageGet(STORAGE_LANG);
  applyLanguage(savedLang === "ro" ? "ro" : "en");

  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.hidden = false;
    themeBtn.addEventListener("click", function () {
      setTheme(currentTheme() === "dark" ? "light" : "dark");
    });
    updateThemeButton();
  }

  var langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.hidden = false;
    langBtn.addEventListener("click", function () {
      var newLang = (lang === "en") ? "ro" : "en";
      storageSet(STORAGE_LANG, newLang);
      applyLanguage(newLang);
    });
  }

  // If the system theme changes while the visitor has not picked one,
  // keep following the system (and refresh the button label).
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: light)");
    var onSystemTheme = function () {
      if (!storageGet(STORAGE_THEME)) { updateThemeButton(); }
    };
    if (mq.addEventListener) { mq.addEventListener("change", onSystemTheme); }
    else if (mq.addListener) { mq.addListener(onSystemTheme); }
  }

  // "Copy email" button with text feedback.
  var copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var activeLang = lang;
      function done(ok) {
        copyBtn.textContent = ok ? COPY_DONE[activeLang] : COPY_FAIL[activeLang];
        window.setTimeout(function () {
          copyBtn.textContent = COPY_LABELS[activeLang];
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(
          function () { done(true); },
          function () { legacyCopy(); }
        );
      } else {
        legacyCopy();
      }
      function legacyCopy() {
        try {
          var ta = document.createElement("textarea");
          ta.value = EMAIL;
          // Keep it on-screen but out of the way for assistive tech.
          ta.setAttribute("aria-hidden", "true");
          ta.style.position = "fixed";
          ta.style.top = "0";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          done(ok);
        } catch (e) {
          done(false);
        }
      }
    });
  }
})();
