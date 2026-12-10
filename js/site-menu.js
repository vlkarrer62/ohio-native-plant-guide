// Hamburger menu for the top site navigation on small screens.
// Adds a toggle button to each nav[aria-label="Site navigation"] that has a
// .nav-links list. Styles live in css/site-menu.css; above 700px wide the
// button is hidden and the links show as a normal row.
(function () {
  document.querySelectorAll('nav[aria-label="Site navigation"]').forEach(function (nav, i) {
    var list = nav.querySelector(':scope > .nav-links');
    if (!list) return;
    if (!list.id) list.id = 'site-menu' + (i ? '-' + i : '');

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'nav-toggle';
    button.setAttribute('aria-controls', list.id);
    button.innerHTML = '<span class="nav-toggle-bars" aria-hidden="true"></span>';

    // Match the bars to the color of the links on this page's header.
    var firstLink = list.querySelector('a:not(.active)') || list.querySelector('a');
    if (firstLink) button.style.color = getComputedStyle(firstLink).color;

    nav.insertBefore(button, list);
    nav.classList.add('has-menu');

    // While open, make the header background solid so the page behind
    // doesn't show through the list of links.
    var savedBackground = null;
    function solidify(open) {
      if (open) {
        savedBackground = nav.style.backgroundColor;
        var m = getComputedStyle(nav).backgroundColor.match(/rgba?\(([^)]+)\)/);
        if (m) {
          var c = m[1].split(',').slice(0, 3).join(',');
          nav.style.backgroundColor = 'rgb(' + c + ')';
        }
      } else if (savedBackground !== null) {
        nav.style.backgroundColor = savedBackground;
        savedBackground = null;
      }
    }

    function setOpen(open) {
      if (open !== nav.classList.contains('is-open')) solidify(open);
      nav.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    setOpen(false);

    button.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });
    // Close after choosing a link (needed for in-page links like #why).
    list.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        button.focus();
      }
    });
    var wide = window.matchMedia('(min-width: 701px)');
    var onWide = function (m) { if (m.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
  });
})();
