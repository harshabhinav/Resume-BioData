/* =========================================================
   Harsh Abhinav — shared site script
   Mix of vanilla JS and jQuery (loaded on each page).
   Each block is labelled so it can be explained in the viva.
   ========================================================= */

/* ---------- 1. Theme toggle (vanilla JS + localStorage) ---------- */
(function initTheme() {
  const KEY = "ha-theme";
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }
  const prefersLight = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches;
  const theme = saved || (prefersLight ? "light" : "dark");
  document.documentElement.setAttribute("data-theme", theme);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
  });
})();

/* ---------- 2. Active page link highlight (jQuery) ---------- */
$(function () {
  const path = location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    const href = $(this).attr("href");
    if (href === path) $(this).addClass("active");
  });
});

/* ---------- 3. Mobile nav toggle (jQuery) ---------- */
$(function () {
  $(".hamburger").on("click", function () {
    const open = $(".nav-links").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", String(open));
  });
  // Close menu when a link is tapped
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".hamburger").attr("aria-expanded", "false");
  });
});

/* ---------- 4. Footer year (vanilla JS) ---------- */
(function () {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
})();

/* ---------- 5. Back-to-top button (jQuery animate scrollTop) ---------- */
$(function () {
  const $btn = $("#backtop");
  $(window).on("scroll", function () {
    $btn.toggleClass("show", window.scrollY > 500);
  });
  $btn.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});

/* ---------- 6. Scroll-reveal (IntersectionObserver, vanilla JS) ---------- */
(function () {
  const items = document.querySelectorAll(".reveal");
  if (!items.length || !("IntersectionObserver" in window)) {
    items.forEach(i => i.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(i => io.observe(i));
})();

/* ---------- 7. Typed-text role rotator (vanilla JS) ---------- */
(function () {
  const el = document.getElementById("rotator");
  if (!el) return;
  const roles = (el.dataset.roles || "").split("|").map(s => s.trim()).filter(Boolean);
  if (!roles.length) return;

  let ri = 0, ci = 0, deleting = false;
  function tick() {
    const full = roles[ri];
    if (!deleting) {
      ci++;
      if (ci === full.length + 1) { deleting = true; setTimeout(tick, 1400); return; }
    } else {
      ci--;
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    el.textContent = full.substring(0, ci);
    setTimeout(tick, deleting ? 40 : 90);
  }
  tick();
})();

/* ---------- 8. Count-up numbers (jQuery .animate) ---------- */
$(function () {
  const $nums = $(".count-up");
  if (!$nums.length) return;
  const startedFor = new Set();
  function run(el) {
    const $t = $(el);
    const target = parseFloat($t.data("target")) || 0;
    const decimals = parseInt($t.data("decimals") || "0", 10);
    $({ v: 0 }).animate({ v: target }, {
      duration: 1400, easing: "swing",
      step: function (now) { $t.text(now.toFixed(decimals)); },
      complete: function () { $t.text(target.toFixed(decimals)); }
    });
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !startedFor.has(e.target)) {
          startedFor.add(e.target); run(e.target); io.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    $nums.each(function () { io.observe(this); });
  } else { $nums.each(function () { run(this); }); }
});

/* ---------- 9. Resume page: scroll-spy section menu (jQuery) ---------- */
$(function () {
  const $links = $(".resume-nav a");
  if (!$links.length) return;
  const sections = $links.map(function () {
    const id = $(this).attr("href");
    return { id, $a: $(this), $el: $(id) };
  }).get();

  function onScroll() {
    const y = window.scrollY + 120;
    let current = sections[0];
    for (const s of sections) {
      if (s.$el.length && s.$el.offset().top <= y) current = s;
    }
    $links.removeClass("active");
    current.$a.addClass("active");
  }
  $(window).on("scroll", onScroll);
  onScroll();

  $links.on("click", function (e) {
    const target = $($(this).attr("href"));
    if (!target.length) return;
    e.preventDefault();
    $("html, body").animate({ scrollTop: target.offset().top - 84 }, 500);
  });
});

/* ---------- 10. Print buttons (vanilla JS) ---------- */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-print]");
  if (b) { e.preventDefault(); window.print(); }
});

/* ---------- 11. Bio-data tabs (jQuery) ---------- */
$(function () {
  const $tabs = $(".tabs");
  if (!$tabs.length) return;
  $tabs.on("click", "button", function () {
    const $btn = $(this);
    const target = $btn.data("tab");
    $tabs.find("button").attr("aria-selected", "false");
    $btn.attr("aria-selected", "true");
    $(".tab-panel").removeClass("active");
    $("#" + target).addClass("active");
  });
});

/* ---------- 12. Bio-data: auto-fill declaration date (vanilla JS) ---------- */
(function () {
  const el = document.getElementById("decl-date");
  if (!el) return;
  el.textContent = new Date().toLocaleDateString(undefined, { day: "2-digit", month: "long", year: "numeric" });
})();

/* ---------- 13. Contact: live char counter (jQuery) ---------- */
$(function () {
  const $msg = $("#msg");
  const $c = $("#counter");
  if (!$msg.length) return;
  const max = parseInt($msg.attr("maxlength") || "500", 10);
  function update() { $c.text($msg.val().length + " / " + max); }
  $msg.on("input", update); update();
});

/* ---------- 14. Contact: form validation + real submission (jQuery) ---------- */
$(function () {
  const $form = $("#contact-form");
  if (!$form.length) return;

  // Validation rules — applied client-side before the native submit fires.
  const rules = {
    name: v => v.trim().length >= 2 || "Please enter your name (2+ characters).",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Please enter a valid email address.",
    subject: v => !!v || "Please choose a subject.",
    message: v => v.trim().length >= 10 || "Please write at least 10 characters.",
  };
  function validateField(name) {
    const $field = $form.find("[name='" + name + "']");
    if (!$field.length) return true;
    const $wrap = $field.closest(".field");
    const res = rules[name]($field.val());
    if (res === true) { $wrap.removeClass("error"); return true; }
    $wrap.addClass("error").find(".err-msg").text(res);
    return false;
  }
  // Only re-validate named user fields (skip FormSubmit hidden _* inputs)
  Object.keys(rules).forEach(name => {
    $form.find("[name='" + name + "']").on("blur input change", () => validateField(name));
  });

  $form.on("submit", function (e) {
    let ok = true;
    for (const k of Object.keys(rules)) if (!validateField(k)) ok = false;
    if (!ok) {
      e.preventDefault();
      showToast("Please fix the highlighted fields.", "error");
      return;
    }
    // Valid — let the browser POST to FormSubmit; it will redirect to ?sent=1.
  });

  // On successful return from FormSubmit (?sent=1), show the thank-you toast.
  if (new URLSearchParams(location.search).get("sent") === "1") {
    showToast("Thanks — your message is on its way to my inbox.");
    history.replaceState(null, "", location.pathname);
  }

  function showToast(msg, kind) {
    const $t = $("#toast").text(msg).removeClass("show error");
    if (kind === "error") $t.css("border-color", "var(--danger)");
    else $t.css("border-color", "var(--accent)");
    $t.addClass("show");
    clearTimeout(window.__toastT);
    window.__toastT = setTimeout(() => $t.removeClass("show"), 4000);
  }
});

/* ---------- 15. Accordion (jQuery slideToggle, one open at a time) ---------- */
$(function () {
  $(".accordion").on("click", ".ac-head", function () {
    const $item = $(this).closest(".ac-item");
    const wasOpen = $item.hasClass("open");
    $(".ac-item.open").removeClass("open").find(".ac-body").slideUp(200);
    if (!wasOpen) { $item.addClass("open").find(".ac-body").slideDown(200); }
  });
});

/* ---------- 16. Modal dialog (jQuery, closes on Esc + backdrop) ---------- */
$(function () {
  const $backdrop = $("#modal");
  if (!$backdrop.length) return;
  function openWith(html) {
    $backdrop.find(".modal-body").html(html);
    $backdrop.addClass("open").attr("aria-hidden", "false");
  }
  function close() { $backdrop.removeClass("open").attr("aria-hidden", "true"); }

  // Open from a project card
  $(document).on("click", "[data-modal]", function (e) {
    e.preventDefault();
    const html = $(this).find(".modal-source").html() || $(this).data("modal-html") || "";
    openWith(html);
  });
  $backdrop.on("click", function (e) { if (e.target === this) close(); });
  $backdrop.on("click", ".modal-close", close);
  $(document).on("keydown", function (e) { if (e.key === "Escape") close(); });
});

/* ---------- 17. Projects: category filter (jQuery) ---------- */
$(function () {
  const $bar = $(".filter-bar");
  if (!$bar.length) return;
  $bar.on("click", "button", function () {
    const cat = $(this).data("cat");
    $bar.find("button").removeClass("active");
    $(this).addClass("active");
    $(".project-card").each(function () {
      const cats = ($(this).data("cats") || "").toString();
      const show = cat === "all" || cats.split(" ").includes(cat);
      $(this).prop("hidden", !show);
    });
  });
});
