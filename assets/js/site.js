/* Legacy Portfolio Planner site — small, dependency-free behaviour. */
(function () {
  "use strict";

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  // Screen tabs (home + demo)
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var img = root.querySelector("[data-shot-img]");
    var title = root.querySelector("[data-shot-title]");
    var text = root.querySelector("[data-shot-text]");
    var url = root.querySelector("[data-shot-url]");
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", on ? "true" : "false");
        x.tabIndex = on ? 0 : -1;
      });
      if (img) { img.src = t.dataset.src; img.alt = t.dataset.alt; }
      if (title) title.textContent = t.dataset.title;
      if (text) text.textContent = t.dataset.text;
      if (url) url.textContent = t.dataset.url || "";
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t, false); });
      t.addEventListener("keydown", function (e) {
        var j = null;
        if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") j = 0;
        if (e.key === "End") j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
    // warm the cache for the other screens after load
    window.addEventListener("load", function () {
      setTimeout(function () { tabs.forEach(function (t) { var i = new Image(); i.src = t.dataset.src; }); }, 1500);
    });
  });

  // Copy e-mail address
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy");
      var done = function () { var o = b.textContent; b.textContent = "Copied"; setTimeout(function () { b.textContent = o; }, 1800); };
      var fallback = function () {
        var code = b.parentNode.querySelector("code");
        if (!code) return;
        var r = document.createRange(); r.selectNodeContents(code);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        b.textContent = "Selected — press Ctrl+C";
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, fallback);
        } else { fallback(); }
      } catch (e) { fallback(); }
    });
  });

  // Support form: GitHub Pages has no server, so the form prepares an e-mail
  // in the visitor's own mail app. Nothing is stored or sent by this website.
  var form = document.getElementById("support-form");
  if (form) {
    var msg = document.getElementById("form-msg");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var missing = [];
      ["name", "email", "topic", "message"].forEach(function (k) { if (!f[k].value.trim()) missing.push(f[k]); });
      if (!f.noSensitive.checked) missing.push(f.noSensitive);
      if (missing.length) {
        msg.hidden = false; msg.className = "form-msg err";
        msg.textContent = "Please fill in your name, e-mail, topic and message, and tick the box to confirm you have not included passwords or licence keys.";
        missing[0].focus();
        return;
      }
      var subject = "[LPP Support] " + f.topic.value + " — " + f.name.value.trim();
      var body = "Name: " + f.name.value.trim() +
        "\nReply e-mail: " + f.email.value.trim() +
        "\nTopic: " + f.topic.value +
        "\nVersion / device: " + (f.device.value.trim() || "not given") +
        "\n\n" + f.message.value.trim() +
        "\n\n— Sent from the Legacy Portfolio Planner website contact form";
      var href = "mailto:support@legacyportfolioplanner.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      msg.hidden = false; msg.className = "form-msg";
      msg.textContent = "Your e-mail app should now open with the message ready. Press Send there to reach support. If nothing opens, copy the address above and e-mail us directly.";
      window.location.href = href;
    });
  }

  // WhatsApp click-to-chat button (WhatsApp Business, Mon-Sat 8 AM-8 PM)
  if (!document.querySelector(".wa-float")) {
    var wa = document.createElement("a");
    wa.className = "wa-float";
    wa.href = "https://wa.me/2348064169798?text=" + encodeURIComponent("Hi, I saw Legacy Portfolio Planner on your website and I'd like the free demo.");
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.setAttribute("aria-label", "Chat with us on WhatsApp (Mon to Sat, 8 AM to 8 PM)");
    wa.innerHTML = '<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.1 19.7L3 29l6.5-1.8A13 13 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z"/></svg><span>Chat on WhatsApp</span>';
    document.body.appendChild(wa);
  }


  // Android visitors: a small, dismissible "Get the app" bar linking to Google Play
  (function () {
    var ua = navigator.userAgent || "";
    if (!/Android/i.test(ua) || /; wv\)|LegacyPlanner/i.test(ua)) return;
    var KEY = "lpp-android-bar-hidden", now = Date.now();
    try { var until = Number(localStorage.getItem(KEY) || 0); if (until > now) return; } catch (e) {}
    var bar = document.createElement("div");
    bar.className = "android-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Get the Android app");
    bar.innerHTML = '<img class="ic" src="icon-192.png" width="42" height="42" alt="">' +
      '<div class="t"><b>Legacy Portfolio Planner</b><span>Now on Google Play · free demo</span></div>' +
      '<a class="get" href="https://play.google.com/store/apps/details?id=com.legacyportfolioplanner.app&referrer=utm_source%3Dwebsite%26utm_medium%3Dandroid_bar%26utm_campaign%3Dplay_launch" rel="noopener">Get app</a>' +
      '<button type="button" aria-label="Close">×</button>';
    bar.querySelector("button").addEventListener("click", function () {
      bar.remove(); document.body.classList.remove("has-android-bar");
      try { localStorage.setItem(KEY, String(now + 14 * 864e5)); } catch (e) {}
    });
    document.body.appendChild(bar);
    document.body.classList.add("has-android-bar");
  })();

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
