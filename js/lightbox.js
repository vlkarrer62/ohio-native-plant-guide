/* Plate lightbox: click a field-guide plate to open it full screen.
   Works on plant pages (img inside .botanical-plate-frame) and wildlife
   pages (inline svg inside .plate-wrap). Self-contained: injects its own CSS. */
(function () {
  "use strict";

  var css = [
    ".plate-zoom-btn{position:absolute;top:.6rem;right:.6rem;z-index:2;display:inline-flex;align-items:center;gap:.4rem;",
    "padding:.4rem .7rem;font:500 .75rem/1 system-ui,sans-serif;letter-spacing:.04em;color:#fff;background:rgba(0,0,0,.6);",
    "border:1px solid rgba(255,255,255,.35);border-radius:999px;cursor:zoom-in;backdrop-filter:blur(4px)}",
    ".plate-zoom-btn:hover,.plate-zoom-btn:focus-visible{background:rgba(0,0,0,.85);outline:2px solid #fff;outline-offset:2px}",
    ".plate-zoomable{cursor:zoom-in}",
    ".plate-zoom-host{position:relative}",
    ".plate-lb{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;background:rgba(0,0,0,.92)}",
    ".plate-lb[hidden]{display:none}",
    ".plate-lb-bar{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.6rem 1rem;color:#ddd;",
    "font:400 .85rem/1.3 system-ui,sans-serif}",
    ".plate-lb-bar button{font:inherit;color:#fff;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.4);",
    "border-radius:6px;padding:.4rem .9rem;cursor:pointer}",
    ".plate-lb-bar button:hover,.plate-lb-bar button:focus-visible{background:rgba(255,255,255,.28);outline:2px solid #fff;outline-offset:2px}",
    ".plate-lb-stage{flex:1;overflow:auto;display:flex;padding:0 1rem 1rem;-webkit-overflow-scrolling:touch}",
    ".plate-lb-stage>*{margin:auto;display:block;width:min(96vw,calc((100vh - 4rem) * var(--plate-ratio,1.5)));height:auto;",
    "max-width:none;cursor:zoom-in;flex:none}",
    ".plate-lb-stage.is-zoomed>*{width:max(190vw,1800px);cursor:zoom-out}",
    "body.plate-lb-open{overflow:hidden}"
  ].join("");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var overlay, stage, label, closeBtn, lastFocus;

  function build() {
    if (overlay) return;
    overlay = document.createElement("div");
    overlay.className = "plate-lb";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Enlarged plate");
    overlay.innerHTML =
      '<div class="plate-lb-bar"><span class="plate-lb-label"></span>' +
      '<span><span style="opacity:.7;margin-right:1rem">Click the plate to zoom. Esc to close.</span>' +
      '<button type="button" class="plate-lb-close">Close</button></span></div>' +
      '<div class="plate-lb-stage"></div>';
    document.body.appendChild(overlay);
    stage = overlay.querySelector(".plate-lb-stage");
    label = overlay.querySelector(".plate-lb-label");
    closeBtn = overlay.querySelector(".plate-lb-close");

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (e) {
      // Click on the dark margin closes; click on the plate toggles zoom.
      if (e.target === overlay || e.target === stage) { close(); return; }
      if (stage.contains(e.target) && e.target !== stage) {
        stage.classList.toggle("is-zoomed");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (overlay.hidden) return;
      if (e.key === "Escape") { close(); }
      else if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); } // only control in the dialog
    });
  }

  function open(source, title) {
    build();
    var node;
    if (source.tagName.toLowerCase() === "svg") {
      node = source.cloneNode(true);
      var vb = (source.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
      if (vb.length === 4 && vb[3]) overlay.style.setProperty("--plate-ratio", vb[2] / vb[3]);
    } else {
      node = document.createElement("img");
      node.src = source.currentSrc || source.src;
      node.alt = source.alt || "";
      if (source.naturalWidth && source.naturalHeight) {
        overlay.style.setProperty("--plate-ratio", source.naturalWidth / source.naturalHeight);
      }
    }
    stage.className = "plate-lb-stage";
    stage.innerHTML = "";
    stage.appendChild(node);
    label.textContent = title || "";
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add("plate-lb-open");
    closeBtn.focus();
  }

  function close() {
    overlay.hidden = true;
    stage.innerHTML = "";
    document.body.classList.remove("plate-lb-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function titleFor(el) {
    var t = el.getAttribute("aria-label") || el.getAttribute("alt") || "";
    return t.split(":").pop().split(".")[0].trim();
  }

  function attach(source, host) {
    if (!host || host.querySelector(".plate-zoom-btn")) return;
    host.classList.add("plate-zoom-host");
    source.classList.add("plate-zoomable");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "plate-zoom-btn";
    btn.setAttribute("aria-label", "Enlarge plate");
    btn.textContent = "⤢ Enlarge";
    host.appendChild(btn);
    function go() { open(source, titleFor(source)); }
    btn.addEventListener("click", go);
    source.addEventListener("click", go);
  }

  function init() {
    // Wildlife: inline SVG plates
    document.querySelectorAll(".plate-wrap > svg").forEach(function (svg) {
      attach(svg, svg.parentElement);
    });
    // Plants: PNG plates, only once the image has actually loaded
    document.querySelectorAll(".botanical-plate-frame > img").forEach(function (img) {
      function ready() {
        if (img.naturalWidth > 0 && getComputedStyle(img).display !== "none") {
          attach(img, img.parentElement);
        }
      }
      if (img.complete) ready(); else img.addEventListener("load", ready, { once: true });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
