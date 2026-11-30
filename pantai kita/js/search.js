(function () {
  "use strict";
  var PANTAI = [
    { nama: "Pantai Baron", lokasi: "Kapanewon Tanjungsari, Gunungkidul", file: "pantai-baron.html" },
    { nama: "Pantai Drini", lokasi: "Kapanewon Tepus, Gunungkidul", file: "pantai-drini.html" },
    { nama: "Pantai Gesing", lokasi: "Kapanewon Panggang, Gunungkidul", file: "pantai-gesing.html" },
    { nama: "Pantai Indrayanti", lokasi: "Kapanewon Tanjungsari, Gunungkidul", file: "pantai-indrayanti.html" },
    { nama: "Pantai Jogan", lokasi: "Kapanewon Tepus, Gunungkidul", file: "pantai-jogan.html" },
    { nama: "Pantai Jungwok", lokasi: "Kapanewon Girisubo, Gunungkidul", file: "pantai-jungwok.html" },
    { nama: "Pantai Kesirat", lokasi: "Kapanewon Panggang, Gunungkidul", file: "pantai-kesirat.html" },
    { nama: "Pantai Krakal", lokasi: "Kapanewon Saptosari, Gunungkidul", file: "pantai-krakal.html" },
    { nama: "Pantai Kukup", lokasi: "Kapanewon Tanjungsari, Gunungkidul", file: "pantai-kukup.html" },
    { nama: "Pantai Nglambor", lokasi: "Kapanewon Tepus, Gunungkidul", file: "pantai-nglambor.html", alias: "snorkeling" },
    { nama: "Pantai Ngobaran", lokasi: "Kapanewon Saptosari, Gunungkidul", file: "pantai-ngobaran.html" },
    { nama: "Pantai Ngrenehan", lokasi: "Kapanewon Saptosari, Gunungkidul", file: "pantai-ngrenehan.html" },
    { nama: "Pantai Nguyahan", lokasi: "Kapanewon Saptosari, Gunungkidul", file: "pantai-nguyahan.html" },
    { nama: "Pantai Pok Tunggal", lokasi: "Kapanewon Tanjungsari, Gunungkidul", file: "pantai-poktunggal.html", alias: "poktunggal pok tunggal" },
    { nama: "Pantai Sadranan", lokasi: "Kapanewon Tanjungsari, Gunungkidul", file: "pantai-sadranan.html", alias: "snorkeling" },
    { nama: "Pantai Sepanjang", lokasi: "Kapanewon Tanjungsari, Gunungkidul", file: "pantai-sepanjang.html" },
    { nama: "Pantai Siung", lokasi: "Kapanewon Tepus, Gunungkidul", file: "pantai-siung.html", alias: "panjat tebing" },
    { nama: "Pantai Slili", lokasi: "Kapanewon Tepus, Gunungkidul", file: "pantai-slili.html" },
    { nama: "Pantai Timang", lokasi: "Kapanewon Tepus, Gunungkidul", file: "pantai-timang.html", alias: "gondola" },
    { nama: "Pantai Wediombo", lokasi: "Kapanewon Girisubo, Gunungkidul", file: "pantai-wediombo.html", alias: "wedi ombo" }
  ];
  var scriptEl = document.currentScript;
  var ROOT = scriptEl && scriptEl.src ? new URL("../", scriptEl.src) : new URL("./", location.href);
  function urlPantai(file) { return new URL("pantai/" + file, ROOT).href; }
  var css = "\n" +
    ".pk-search-panel{position:fixed;z-index:9999;width:min(380px,calc(100vw - 24px));background:#DAF6F6;border:1px solid rgba(25,136,127,.6);border-radius:12px;box-shadow:0 10px 30px rgba(36,91,96,.25);padding:12px;font-family:'Poppins',sans-serif;color:#245B60;display:none}\n" +
    ".pk-search-panel.is-open{display:block}\n" +
    ".pk-search-input{width:100%;box-sizing:border-box;padding:10px 14px;border:1px solid rgba(25,136,127,.6);border-radius:999px;background:#fff;color:#245B60;font-family:'Poppins',sans-serif;font-weight:600;font-size:1rem;outline:none}\n" +
    ".pk-search-input:focus{border-color:#19887F;box-shadow:0 0 0 3px rgba(25,136,127,.2)}\n" +
    ".pk-search-input::placeholder{color:rgba(36,91,96,.6)}\n" +
    ".pk-search-list{list-style:none;margin:8px 0 0;padding:0;max-height:min(320px,50vh);overflow-y:auto}\n" +
    ".pk-search-list a{display:block;padding:8px 12px;border-radius:8px;text-decoration:none;color:#245B60}\n" +
    ".pk-search-list a:hover,.pk-search-list a.is-active{background:rgba(25,136,127,.18)}\n" +
    ".pk-search-name{display:block;font-family:'Mali',cursive;font-weight:700;font-size:1.1rem;line-height:1.25}\n" +
    ".pk-search-loc{display:block;font-weight:500;font-size:.85rem;opacity:.85}\n" +
    ".pk-search-empty{padding:10px 12px;font-weight:600;font-size:.95rem}\n";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
  var panel = document.createElement("div");
  panel.className = "pk-search-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Cari pantai");
  panel.innerHTML =
    '<input class="pk-search-input" type="search" placeholder="Cari pantai..." aria-label="Cari pantai" autocomplete="off">' +
    '<ul class="pk-search-list" role="listbox"></ul>';
  document.body.appendChild(panel);
  var input = panel.querySelector(".pk-search-input");
  var list = panel.querySelector(".pk-search-list");
  var buttons = Array.prototype.slice.call(
    document.querySelectorAll(".search-btn, .pk-search, [aria-label='Cari']")
  );
  if (!buttons.length) return;
  var activeBtn = null;
  var results = [];
  var activeIndex = -1;
  function norm(s) { return s.toLowerCase().replace(/\s+/g, " ").trim(); }
  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function filter(q) {
    q = norm(q).replace(/^pantai\s*/, "");
    if (!q) return PANTAI.slice();
    return PANTAI.filter(function (p) {
      return norm(p.nama + " " + p.lokasi + " " + (p.alias || "")).indexOf(q) !== -1 ||
             norm(p.nama).replace(/\s/g, "").indexOf(q.replace(/\s/g, "")) !== -1;
    });
  }
  function render() {
    results = filter(input.value);
    activeIndex = results.length && input.value.trim() ? 0 : -1;
    if (!results.length) {
      list.innerHTML = '<li class="pk-search-empty">Pantai tidak ditemukan.</li>';
      return;
    }
    list.innerHTML = results.map(function (p, i) {
      return '<li role="option"><a href="' + urlPantai(p.file) + '" data-i="' + i + '"' +
        (i === activeIndex ? ' class="is-active"' : "") + '>' +
        '<span class="pk-search-name">' + escapeHtml(p.nama) + '</span>' +
        '<span class="pk-search-loc">' + escapeHtml(p.lokasi) + '</span></a></li>';
    }).join("");
  }
  function setActive(i) {
    var links = list.querySelectorAll("a");
    if (!links.length) return;
    activeIndex = (i + links.length) % links.length;
    links.forEach(function (a, n) { a.classList.toggle("is-active", n === activeIndex); });
    links[activeIndex].scrollIntoView({ block: "nearest" });
  }
  function position() {
    if (!activeBtn) return;
    var nav = activeBtn.closest("header, nav") || activeBtn;
    var navRect = (activeBtn.closest("header") || nav).getBoundingClientRect();
    var btnRect = activeBtn.getBoundingClientRect();
    var top = Math.max(navRect.bottom, btnRect.bottom) + 8;
    var panelW = panel.offsetWidth || 380;
    var left = Math.min(btnRect.right - panelW + 40, window.innerWidth - panelW - 12);
    panel.style.top = top + "px";
    panel.style.left = Math.max(12, left) + "px";
  }
  function open(btn) {
    activeBtn = btn;
    panel.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    input.value = "";
    render();
    position();
    input.focus();
  }
  function close() {
    if (!panel.classList.contains("is-open")) return;
    panel.classList.remove("is-open");
    if (activeBtn) {
      activeBtn.setAttribute("aria-expanded", "false");
      activeBtn.focus();
    }
    activeBtn = null;
  }

  buttons.forEach(function (btn) {
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (panel.classList.contains("is-open")) close(); else open(btn);
    });
  });

  input.addEventListener("input", render);

  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(activeIndex + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(activeIndex - 1); }
    else if (e.key === "Enter") {
      e.preventDefault();
      var target = results[activeIndex >= 0 ? activeIndex : 0];
      if (target) location.href = urlPantai(target.file);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

  document.addEventListener("click", function (e) {
    if (panel.classList.contains("is-open") && !panel.contains(e.target)) close();
  });

  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, { passive: true });
})();
