/* "What's Blooming Now" for the home page.
   Reads bloomMonths / bloomKind from data/plants.json and shows what is in bloom
   (or in seed, or evergreen) for the visitor's current month. Visitors can switch
   months. The section stays hidden if the data can't be loaded. */
(function () {
  "use strict";

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];
  var KIND_LABEL = { bloom: "In bloom", seed: "Seed heads", evergreen: "Evergreen" };
  var KIND_ORDER = { bloom: 0, seed: 1, evergreen: 2 };
  var INITIAL_SHOWN = 8;

  var section = document.getElementById("blooming-now");
  if (!section) return;
  var eyebrow = document.getElementById("bloom-now-eyebrow");
  var lede = document.getElementById("bloom-now-lede");
  var monthsEl = document.getElementById("bloom-months");
  var grid = document.getElementById("bloom-grid");
  var toggle = document.getElementById("bloom-toggle");
  var foot = document.getElementById("bloom-foot");

  var plants = [];
  var today = new Date().getMonth() + 1;
  var current = today;
  var expanded = false;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // 0 = at the peak of its range, 1 = at an edge. Used to list peak plants first.
  function edgeness(p, month) {
    var i = p.bloomMonths.indexOf(month);
    if (p.bloomMonths.length < 2) return 0;
    return Math.abs(i / (p.bloomMonths.length - 1) - 0.5) * 2;
  }

  function forMonth(month) {
    return plants
      .filter(function (p) { return p.bloomMonths.indexOf(month) !== -1; })
      .sort(function (a, b) {
        return (KIND_ORDER[a.bloomKind] - KIND_ORDER[b.bloomKind]) ||
               (edgeness(a, month) - edgeness(b, month)) ||
               a.commonName.localeCompare(b.commonName);
      });
  }

  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  function card(p) {
    var a = el("a", "bloom-card");
    a.href = "plants/" + p.url;
    a.style.setProperty("--bloom-from", p.accentFrom || "#edeadc");
    a.style.setProperty("--bloom-to", p.accentTo || "#e6e0d0");
    a.appendChild(el("span", "bloom-card-swatch"));
    var body = el("span", "bloom-card-body");
    body.appendChild(el("span", "bloom-card-kind bloom-kind-" + p.bloomKind, KIND_LABEL[p.bloomKind]));
    body.appendChild(el("span", "bloom-card-name", p.commonName));
    body.appendChild(el("span", "bloom-card-latin", p.scientificName));
    if (p.native === false) body.appendChild(el("span", "bloom-card-nn", "Non-native garden plant"));
    var value = (p.wildlifeRole || []).filter(function (r) {
      return /Nectar|Pollen|Host|Seed/.test(r);
    }).slice(0, 2).join(" · ");
    if (value) body.appendChild(el("span", "bloom-card-value", value));
    a.appendChild(body);
    return a;
  }

  function nextBusy(from) {
    for (var i = 1; i <= 12; i++) {
      var m = ((from - 1 + i) % 12) + 1;
      var n = plants.filter(function (p) {
        return p.bloomKind === "bloom" && p.bloomMonths.indexOf(m) !== -1;
      }).length;
      if (n) return { month: m, count: n };
    }
    return null;
  }

  function render() {
    var list = forMonth(current);
    var bloomers = list.filter(function (p) { return p.bloomKind === "bloom"; });
    var others = list.length - bloomers.length;
    var name = MONTHS[current - 1];
    var isNow = current === today;

    eyebrow.textContent = isNow ? "In the Garden · " + name : "Bloom Calendar · " + name;

    if (bloomers.length) {
      lede.textContent = (isNow ? "Right now in " + name + ", " : "In " + name + ", ") +
        plural(bloomers.length, "plant in the guide is", "plants in the guide are") + " in bloom" +
        (others ? ", and " + plural(others, "more is", "more are") + " still earning their place with seed heads or evergreen leaves." : ".");
    } else {
      var nb = nextBusy(current);
      lede.textContent = "A quiet month: nothing native is showy in " + name + ", but " +
        plural(list.length, "plant is", "plants are") + " still feeding and sheltering wildlife with seed heads or evergreen leaves." +
        (nb ? " Blooms return in " + MONTHS[nb.month - 1] + "." : "");
    }

    Array.prototype.forEach.call(monthsEl.children, function (b, i) {
      b.setAttribute("aria-pressed", String(i + 1 === current));
      b.classList.toggle("is-today", i + 1 === today);
    });

    grid.innerHTML = "";
    var shown = expanded ? list : list.slice(0, INITIAL_SHOWN);
    shown.forEach(function (p) { grid.appendChild(card(p)); });

    if (list.length > INITIAL_SHOWN) {
      toggle.hidden = false;
      toggle.textContent = expanded ? "Show fewer" : "Show all " + list.length;
      toggle.setAttribute("aria-expanded", String(expanded));
    } else {
      toggle.hidden = true;
    }
    foot.hidden = false;
  }

  function buildMonths() {
    MONTHS.forEach(function (m, i) {
      var b = el("button", "bloom-month", m.slice(0, 3));
      b.type = "button";
      b.setAttribute("aria-label", m);
      b.addEventListener("click", function () {
        current = i + 1;
        expanded = false;
        render();
      });
      monthsEl.appendChild(b);
    });
  }

  toggle.addEventListener("click", function () { expanded = !expanded; render(); });

  fetch("data/plants.json")
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (data) {
      plants = data.filter(function (p) {
        return Array.isArray(p.bloomMonths) && p.bloomMonths.length && KIND_LABEL[p.bloomKind];
      });
      if (!plants.length) return;
      buildMonths();
      render();
      section.hidden = false;
    })
    .catch(function (err) { console.warn("What's Blooming Now unavailable:", err); });
})();
