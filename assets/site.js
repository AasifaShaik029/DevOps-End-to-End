// Shared helpers for every page of the blog: mobile menu and copy buttons.

(function () {
  // Mobile sidebar menu
  var btn = document.querySelector(".menu-btn");
  var sidebar = document.getElementById("sidebar");
  if (btn && sidebar) {
    btn.addEventListener("click", function () {
      var open = sidebar.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    sidebar.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        sidebar.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Copy a command to the clipboard. Falls back to a hidden textarea if the
  // Clipboard API is not available (for example when opened from a file).
  window.copyText = function (text, button) {
    function done() {
      var old = button.textContent;
      button.textContent = "Copied";
      setTimeout(function () { button.textContent = old; }, 1200);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (err) { /* ignore */ }
      document.body.removeChild(ta);
    }
  };

  // Build a command block: <div class="cmd"><pre>..</pre><button>Copy</button></div>
  window.makeCmd = function (text) {
    var wrap = document.createElement("div");
    wrap.className = "cmd";
    var pre = document.createElement("pre");
    pre.textContent = text;
    var b = document.createElement("button");
    b.className = "copy";
    b.type = "button";
    b.textContent = "Copy";
    b.setAttribute("aria-label", "Copy command");
    b.addEventListener("click", function () { window.copyText(text, b); });
    wrap.appendChild(pre);
    wrap.appendChild(b);
    return wrap;
  };

  // Add copy buttons to any static <pre class="static-cmd"> blocks.
  document.querySelectorAll("pre.static-cmd").forEach(function (pre) {
    var text = pre.textContent.replace(/\n$/, "");
    var wrap = window.makeCmd(text);
    pre.parentNode.replaceChild(wrap, pre);
  });
})();
