/* OverAllSuite site app — language toggle, skill grid rendering, copy buttons.
   Classic script (no modules) so the page also works from file://. */

(function () {
  "use strict";

  var I18N = window.OA_I18N || { en: {}, de: {} };
  var DATA = window.OA_DATA || { areas: [], skills: [] };
  var lang = "en";

  function t(key) {
    var dict = I18N[lang] || {};
    if (dict[key] != null) return dict[key];
    return (I18N.en && I18N.en[key]) || key;
  }

  /* ---------- language ---------- */

  function applyLanguage(next) {
    lang = next === "de" ? "de" : "en";
    document.documentElement.lang = lang;
    try { localStorage.setItem("oa-lang", lang); } catch (e) { /* private mode */ }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var val = I18N[lang][key];
      if (val != null) nodes[i].textContent = val;
    }
    var rich = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < rich.length; j++) {
      var rkey = rich[j].getAttribute("data-i18n-html");
      var rval = I18N[lang][rkey];
      if (rval != null) rich[j].innerHTML = rval;
    }

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = lang === "de" ? "English" : "Deutsch";
      toggle.setAttribute(
        "aria-label",
        lang === "de" ? "Switch to English" : "Zu Deutsch wechseln"
      );
    }

    renderSkills();
  }

  function initialLanguage() {
    var saved = null;
    try { saved = localStorage.getItem("oa-lang"); } catch (e) { /* ignore */ }
    if (saved === "de" || saved === "en") return saved;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("de") === 0 ? "de" : "en";
  }

  /* ---------- skills grid ---------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderSkills() {
    var root = document.getElementById("skills-root");
    if (!root) return;
    root.textContent = "";

    DATA.areas.forEach(function (area) {
      var skills = DATA.skills.filter(function (s) { return s.area === area.id; });
      if (!skills.length) return;

      var block = el("div", "area-block");
      var head = el("div", "area-head");
      head.appendChild(el("h3", null, area[lang] || area.en));
      head.appendChild(
        el("span", "area-count", skills.length + " " + t("ui.count"))
      );
      block.appendChild(head);

      var grid = el("div", "skills-grid");
      skills.forEach(function (skill) {
        var card = el("article", "skill-card");
        card.appendChild(el("span", "skill-name", skill.name));
        card.appendChild(
          el("p", "skill-blurb", skill[lang] || skill.en)
        );
        var link = el(
          "a",
          "skill-link",
          t("ui.view")
        );
        link.href = DATA.skillsRoot + "/" + area.id + "/" + skill.name;
        link.rel = "noopener";
        card.appendChild(link);
        grid.appendChild(card);
      });

      block.appendChild(grid);
      root.appendChild(block);
    });
  }

  /* ---------- copy buttons ---------- */

  function flashCopied(btn) {
    var original = btn.textContent;
    btn.textContent = t("common.copied");
    setTimeout(function () { btn.textContent = original; }, 1600);
  }

  function copyText(text, btn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { flashCopied(btn); },
        function () { fallbackCopy(text); flashCopied(btn); }
      );
    } else {
      fallbackCopy(text);
      flashCopied(btn);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  var copyButtons = document.querySelectorAll(".copy-btn");
  for (var c = 0; c < copyButtons.length; c++) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var block = btn.closest(".codeblock");
        var code = block && block.querySelector("pre");
        if (code) copyText(code.textContent, btn);
      });
    })(copyButtons[c]);
  }

  var pageLinkBtn = document.getElementById("copy-page-link");
  if (pageLinkBtn) {
    pageLinkBtn.addEventListener("click", function () {
      copyText(window.location.href, pageLinkBtn);
    });
  }

  /* ---------- init ---------- */

  var toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      applyLanguage(lang === "de" ? "en" : "de");
    });
  }

  applyLanguage(initialLanguage());
})();