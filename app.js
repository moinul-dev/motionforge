(function () {
  "use strict";
  /* ---------- theme: stored choice wins, else system preference ---------- */
  var themeBtn = document.getElementById("themeToggle");
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function paintThemeBtn() {
    if (!themeBtn) return;
    var dark = currentTheme() === "dark";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeBtn.title = dark ? "Light mode" : "Dark mode";
  }
  function applyTheme(t, animate) {
    var root = document.documentElement;
    if (animate) {
      root.classList.add("theme-anim");
      setTimeout(function () { root.classList.remove("theme-anim"); }, 320);
    }
    root.setAttribute("data-theme", t);
    root.style.colorScheme = t;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#171410" : "#f2ede1");
    paintThemeBtn();
  }
  paintThemeBtn();
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    try { localStorage.setItem("mf_theme", next); } catch (e) {}
    applyTheme(next, true);
  });
  /* follow the OS live only while the visitor has made no explicit choice */
  try {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystem = function (e) {
      var stored = null;
      try { stored = localStorage.getItem("mf_theme"); } catch (err) {}
      if (stored !== "dark" && stored !== "light") applyTheme(e.matches ? "dark" : "light", true);
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystem);
    else if (mq.addListener) mq.addListener(onSystem);
  } catch (e) {}
  var PROMPTS = window.MF_PROMPTS || [];
  var PAY = window.MF_PAYMENT || {};
  var LS_CODE = "mf_unlock_code";
  var proPrompts = {}; // id -> prompt text, filled after unlock
  var activeCat = "All";
  var query = "";
  var current = null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isUnlocked(p) { return p.free || Boolean(proPrompts[p.id]); }
  function promptText(p) { return p.free ? p.prompt : proPrompts[p.id] || ""; }

  /* ---------- live preview mini-hero ---------- */
  function previewHTML(p, big) {
    var pal = p.palette || {};
    var bg = pal.bg || "#14141d", accent = pal.accent || "#ff7a18",
        accent2 = pal.accent2 || "#ffd166", ink = pal.ink || "#f4f1ea";
    var center = p.layout === "center" || p.layout === "stacked";
    var words = p.name.split(" ");
    var title = esc(words.slice(0, -1).join(" ") || p.name) +
      (words.length > 1 ? ' <em style="color:' + accent + '">' + esc(words[words.length - 1]) + "</em>" : "");
    var locked = !isUnlocked(p);
    return '<div class="preview' + (center ? " pv-center" : "") + '" style="background:' + bg + ";color:" + ink + '" data-preview="' + esc(p.id) + '" role="img" aria-label="Live animated preview of ' + esc(p.name) + '">' +
      '<div class="pv-orb" style="width:220px;height:220px;background:' + accent + ';top:-90px;right:-40px"></div>' +
      '<div class="pv-orb" style="width:180px;height:180px;background:' + accent2 + ';bottom:-100px;left:-30px;animation-delay:-4s"></div>' +
      '<div class="pv-grid"></div>' +
      '<div class="pv-inner">' +
        '<span class="pv-tag">' + esc(p.category) + " · " + esc(p.style || "animated") + "</span>" +
        '<div class="pv-title">' + title + "</div>" +
        '<div class="pv-line" style="width:56%"></div>' +
        '<div class="pv-line" style="width:38%"></div>' +
        '<span class="pv-cta" style="background:' + accent + ";color:" + bg + '">Get started →</span>' +
      "</div>" +
      '<div class="pv-cards">' +
        '<i style="background:' + accent + '33;border:1px solid ' + accent + '88"></i>' +
        '<i style="background:' + accent2 + '2e;border:1px solid ' + accent2 + '77"></i>' +
        '<i style="background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.25)"></i>' +
      "</div>" +
      (locked && !big ? '<div class="pv-lock"><span>PRO PROMPT</span></div>' : "") +
    "</div>";
  }

  /* ---------- library grid ---------- */
  var grid = document.getElementById("grid");
  var chipsBox = document.getElementById("chips");
  var resultCount = document.getElementById("resultCount");
  var emptyState = document.getElementById("emptyState");

  function categories() {
    var seen = [], map = {};
    PROMPTS.forEach(function (p) { if (!map[p.category]) { map[p.category] = 1; seen.push(p.category); } });
    return ["All", "Free"].concat(seen);
  }
  function renderChips() {
    chipsBox.innerHTML = categories().map(function (c) {
      return '<button type="button" class="chip' + (c === activeCat ? " active" : "") + '" data-cat="' + esc(c) + '" aria-pressed="' + (c === activeCat) + '">' + esc(c) + "</button>";
    }).join("");
  }
  function filtered() {
    return PROMPTS.filter(function (p) {
      if (activeCat === "Free" && !p.free) return false;
      if (activeCat !== "All" && activeCat !== "Free" && p.category !== activeCat) return false;
      if (query) {
        var hay = (p.name + " " + p.category + " " + p.tagline + " " + (p.style || "") + " " + (p.motion || []).join(" ")).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });
  }
  function stamp(p) {
    if (p.free) return '<span class="stamp free">Free</span>';
    if (proPrompts[p.id]) return '<span class="stamp unlocked">Unlocked</span>';
    return '<span class="stamp pro">Pro</span>';
  }
  function renderGrid() {
    var list = filtered();
    resultCount.textContent = list.length + " of " + PROMPTS.length + " prompts" +
      (activeCat !== "All" ? " · " + activeCat : "") + (query ? ' · "' + query + '"' : "");
    emptyState.hidden = list.length > 0;
    grid.innerHTML = list.map(function (p) {
      var unlocked = isUnlocked(p);
      return '<article class="card">' + previewHTML(p) +
        '<div class="card-body"><div class="card-top"><span class="card-cat">' + esc(p.category) + "</span>" + stamp(p) + "</div>" +
        "<h3>" + esc(p.name) + '</h3><p class="tagline">' + esc(p.tagline) + "</p>" +
        '<div class="motion-tags">' + (p.motion || []).map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</div>" +
        '<div class="card-actions">' +
          '<button type="button" class="btn ghost" data-open="' + esc(p.id) + '">Live preview</button>' +
          (unlocked
            ? '<button type="button" class="btn primary" data-copy="' + esc(p.id) + '">Copy prompt</button>'
            : '<button type="button" class="btn primary" data-unlock-open>Unlock — $19</button>') +
        "</div></div></article>";
    }).join("");
  }

  chipsBox.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (!b) return;
    activeCat = b.getAttribute("data-cat"); renderChips(); renderGrid();
  });
  document.getElementById("searchInput").addEventListener("input", function (e) {
    query = e.target.value.trim().toLowerCase(); renderGrid();
  });

  /* ---------- copy ---------- */
  function copyText(text, btn) {
    function done() {
      if (!btn) return;
      var old = btn.textContent; btn.textContent = "Copied ✓";
      setTimeout(function () { btn.textContent = old; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove(); done();
    }
  }
  function byId(id) { return PROMPTS.filter(function (p) { return p.id === id; })[0]; }

  /* ---------- preview modal ---------- */
  var modal = document.getElementById("previewModal");
  var unlockModal = document.getElementById("unlockModal");
  function openPreview(p) {
    current = p;
    document.getElementById("demoStage").innerHTML = previewHTML(p, true);
    document.getElementById("modalTitle").textContent = p.name;
    document.getElementById("modalTagline").textContent = p.tagline;
    var b = document.getElementById("modalStamp");
    b.className = "stamp " + (p.free ? "free" : proPrompts[p.id] ? "unlocked" : "pro");
    b.textContent = p.free ? "Free" : proPrompts[p.id] ? "Unlocked" : "Pro";
    document.getElementById("modalMotion").innerHTML =
      (p.motion || []).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("");
    var pre = document.getElementById("promptText");
    var btn = document.getElementById("copyPromptBtn");
    var msg = document.getElementById("modalMsg"); msg.textContent = ""; msg.className = "form-msg";
    if (isUnlocked(p)) {
      pre.textContent = promptText(p); pre.classList.remove("locked");
      btn.textContent = "Copy prompt"; btn.disabled = false;
    } else {
      pre.textContent = "This is a MotionForge Pro prompt. The full design spec — layout, typography, exact colors, motion system, sections and responsive rules — unlocks with your Pro code.\n\n" +
        "Style: " + (p.style || "") + "\nCategory: " + p.category + "\nMotion: " + (p.motion || []).join(", ") +
        "\n\nGet Pro for $19 lifetime, or paste your unlock code to reveal it instantly.";
      pre.classList.add("locked");
      btn.textContent = "Unlock to copy"; btn.disabled = false;
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal(m) { m.hidden = true; document.body.style.overflow = ""; }
  document.getElementById("copyPromptBtn").addEventListener("click", function () {
    if (!current) return;
    if (isUnlocked(current)) copyText(promptText(current), this);
    else { closeModal(modal); openUnlock(); }
  });
  modal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModal(modal); });
  unlockModal.addEventListener("click", function (e) { if (e.target.closest("[data-close-unlock]")) closeModal(unlockModal); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeModal(modal); closeModal(unlockModal); }
  });
  grid.addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    var copy = e.target.closest("[data-copy]");
    var prev = e.target.closest("[data-preview]");
    if (e.target.closest("[data-unlock-open]")) { openUnlock(); return; }
    if (copy) { var p = byId(copy.getAttribute("data-copy")); if (p) copyText(promptText(p), copy); return; }
    if (open) { var p2 = byId(open.getAttribute("data-open")); if (p2) openPreview(p2); return; }
    if (prev) { var p3 = byId(prev.getAttribute("data-preview")); if (p3) openPreview(p3); }
  });

  /* ---------- unlock ---------- */
  function openUnlock() { unlockModal.hidden = false; document.body.style.overflow = "hidden"; }
  document.getElementById("unlockBtn").addEventListener("click", openUnlock);

  function applyUnlock(prompts) {
    proPrompts = prompts || {};
    renderGrid();
    var btn = document.getElementById("unlockBtn");
    btn.textContent = "Pro unlocked ✓";
  }
  function tryUnlock(code, silent) {
    return fetch("/api/unlock", {
      method: "POST", headers: { "content-type": "application/json", "x-mf": "1" },
      body: JSON.stringify({ code: code })
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (res.ok && res.d.prompts) {
          try { localStorage.setItem(LS_CODE, code); } catch (e) {}
          applyUnlock(res.d.prompts);
          return true;
        }
        if (!silent) throw new Error(res.d.error || "That code did not work. Check it and try again.");
        return false;
      });
  }
  document.getElementById("unlockForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = document.getElementById("unlockMsg");
    var code = e.target.code.value.trim();
    msg.textContent = "Checking your code…"; msg.className = "form-msg";
    tryUnlock(code, false).then(function () {
      msg.textContent = "Unlocked ✓ Every Pro prompt is now open on this device.";
      msg.className = "form-msg ok";
      setTimeout(function () { closeModal(unlockModal); }, 900);
    }).catch(function (err) {
      msg.textContent = err.message; msg.className = "form-msg err";
    });
  });
  try {
    var saved = localStorage.getItem(LS_CODE);
    if (saved) tryUnlock(saved, true).catch(function () {});
  } catch (e) {}

  /* ---------- payment methods + claim ---------- */
  var payBox = document.getElementById("payMethods");
  payBox.innerHTML =
    '<div class="pay"><b>Binance USDT — ' + PAY.priceUsd + ' USDT</b><br>Network: <b>' + esc(PAY.binanceNetwork) + " only</b>" +
      "<code>" + esc(PAY.binanceUsdtAddress) + '</code><button type="button" class="copy-mini" data-copy-text="' + esc(PAY.binanceUsdtAddress) + '">Copy address</button>' +
      "<br>⚠️ Wrong network = funds lost. Double-check before sending.</div>" +
    '<div class="pay"><b>bKash / Nagad / Rocket / Upay</b> (Bangladesh, Personal — Send Money)' +
      "<code>" + esc(PAY.bkashNumber) + '</code><button type="button" class="copy-mini" data-copy-text="' + esc(PAY.bkashNumber) + '">Copy number</button>' +
      '<br>Email <a href="mailto:' + esc(PAY.supportEmail) + '">' + esc(PAY.supportEmail) + "</a> first to confirm the exact ৳ amount for the $19 Pro, then Send Money and paste the TrxID below.</div>" +
    '<div class="pay"><b>Payoneer</b><br>Contact-first: email <a href="mailto:' + esc(PAY.supportEmail) + '">' + esc(PAY.supportEmail) + "</a> and we will send payment details. Then paste the transaction reference below.</div>";
  payBox.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy-text]");
    if (b) copyText(b.getAttribute("data-copy-text"), b);
  });

  document.getElementById("claimForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, msg = document.getElementById("claimMsg");
    msg.textContent = "Sending your claim…"; msg.className = "form-msg";
    fetch("/api/claim", {
      method: "POST", headers: { "content-type": "application/json", "x-mf": "1" },
      body: JSON.stringify({
        name: f.name.value, email: f.email.value, method: f.method.value,
        reference: f.reference.value, website: f.website.value
      })
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.d.error || "Something went wrong. Please email us instead.");
        msg.textContent = res.d.message; msg.className = "form-msg ok"; f.reset();
      }).catch(function (err) {
        msg.textContent = err.message + " You can also email " + PAY.supportEmail + " with your transaction ID.";
        msg.className = "form-msg err";
      });
  });

  /* ---------- owner admin (#owner) ---------- */
  function ownerMode() {
    if (location.hash !== "#owner") return;
    var box = document.getElementById("owner");
    box.hidden = false;
    box.scrollIntoView();
    var key = "";
    document.getElementById("ownerForm").addEventListener("submit", function (e) {
      e.preventDefault();
      key = e.target.key.value;
      fetch("/api/admin/claims", { headers: { "x-admin-key": key } })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          var out = document.getElementById("ownerClaims");
          if (!res.ok) { out.innerHTML = '<p class="form-msg err">' + esc(res.d.error || "Failed") + "</p>"; return; }
          document.getElementById("ownerCodeForm").hidden = false;
          out.innerHTML = res.d.claims.length
            ? res.d.claims.map(function (c) {
                return '<div class="claim-row"><b>' + esc(c.name) + "</b> · " + esc(c.email) + "<br>" +
                  esc(c.method) + " · ref <b>" + esc(c.reference) + "</b> · " + esc(c.status) + " · " + esc(c.createdAt) + "</div>";
              }).join("")
            : "<p>No claims yet.</p>";
        });
    });
    document.getElementById("ownerCodeForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("ownerMsg");
      fetch("/api/admin/codes", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-key": key },
        body: JSON.stringify({ email: e.target.email.value })
      }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          msg.textContent = res.ok
            ? "Unlock code for " + res.d.email + ": " + res.d.code + " — email it to the buyer."
            : (res.d.error || "Failed");
          msg.className = "form-msg " + (res.ok ? "ok" : "err");
        });
    });
  }
  ownerMode();
  window.addEventListener("hashchange", ownerMode);

  /* ---------- marquee, counters, reveal ---------- */
  var cats = categories().slice(2);
  var track = document.getElementById("marqueeTrack");
  var seq = cats.map(function (c) { return "<span>" + esc(c) + " <b>✦</b></span>"; }).join("");
  track.innerHTML = seq + seq;

  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10), start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });

  renderChips();
  renderGrid();
})();
