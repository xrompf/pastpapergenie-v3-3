// Applies the saved look (same ppg_prefs key as the main pastpapergenie site) before the page paints.
window.ppgApply = function () {
  var d = document.documentElement, p = {};
  try { p = JSON.parse(localStorage.getItem('ppg_prefs')) || {}; } catch (e) {}
  var F = { tahoma: 'Tahoma,Verdana,sans-serif', verdana: 'Verdana,Geneva,sans-serif', georgia: 'Georgia,"Times New Roman",serif', system: 'system-ui,sans-serif' };
  d.dataset.theme = p.theme || 'aero'; d.dataset.size = p.size || 'm';
  d.dataset.width = p.width || 'm'; d.dataset.corners = p.corners || 'rd';
  d.style.setProperty('--font', F[p.font] || F.tahoma);
};
ppgApply();

// Global Cookie Consent Popup
(function () {
  function initCookieBanner() {
    try {
      if (localStorage.getItem('ppg_cookies_accepted')) return;
    } catch (e) { return; }

    var banner = document.createElement('div');
    banner.id = 'ppg-cookie-popup';
    banner.style.cssText = 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);width:calc(100% - 28px);max-width:540px;padding:12px 16px;background:var(--page,#fff);color:var(--ink,#111);border:1px solid var(--line,#ccc);border-radius:8px;box-shadow:0 4px 18px rgba(0,0,0,.2);z-index:9999;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;font:13px var(--font,Arial,sans-serif);';

    var msg = document.createElement('div');
    msg.style.cssText = 'flex:1 1 280px;line-height:1.4;';
    msg.innerHTML = '<strong>Cookie Notice:</strong> We use cookies and local storage to remember your theme, game progress, and account settings.';

    var btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

    var btnAccept = document.createElement('button');
    btnAccept.className = 'go';
    btnAccept.type = 'button';
    btnAccept.textContent = 'Accept All';
    btnAccept.style.cssText = 'padding:5px 14px;cursor:pointer;font-weight:bold;';
    btnAccept.onclick = function () {
      try { localStorage.setItem('ppg_cookies_accepted', 'all'); } catch (e) {}
      banner.remove();
    };

    var btnEssential = document.createElement('button');
    btnEssential.className = 'btn';
    btnEssential.type = 'button';
    btnEssential.textContent = 'Essential Only';
    btnEssential.style.cssText = 'padding:5px 12px;cursor:pointer;';
    btnEssential.onclick = function () {
      try { localStorage.setItem('ppg_cookies_accepted', 'essential'); } catch (e) {}
      banner.remove();
    };

    btnGroup.appendChild(btnEssential);
    btnGroup.appendChild(btnAccept);
    banner.appendChild(msg);
    banner.appendChild(btnGroup);

    document.body.appendChild(banner);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieBanner);
  } else {
    initCookieBanner();
  }
})();

// Add the requested Monetag tags only to the ten pages in the site's navigation.
(function () {
  var pages = ['start.html', 'select.html', 'anime.html', 'movies.html', 'chat.html', 'search.html', 'tools.html', 'ai.html', 'settings.html', 'about-us.html'];
  var currentPage = window.location.pathname.split('/').pop();
  if (pages.indexOf(currentPage) === -1) return;

  ['6e1f45fcf62100edceb6840e1b18b350', '060ddc4332db8af41a517b49e6af45cd', 'feb82c9202ba87c1473316862ae4a5a9'].forEach(function (content) {
    var meta = document.createElement('meta');
    meta.name = 'monetag';
    meta.content = content;
    document.head.appendChild(meta);
  });

  var script = document.createElement('script');
  script.src = 'https://quge5.com/88/tag.min.js';
  script.setAttribute('data-zone', '316868');
  script.async = true;
  script.setAttribute('data-cfasync', 'false');
  document.head.appendChild(script);

  function loadZoneTag(src, zone) {
    if (document.querySelector('script[data-zone="' + zone + '"]')) return;
    var tag = document.createElement('script');
    tag.dataset.zone = zone;
    tag.src = src;
    (document.body || document.documentElement).appendChild(tag);
  }

  // Load only when not already present in the page markup.
  loadZoneTag('https://n6wxm.com/vignette.min.js', '12204850');
  loadZoneTag('https://nap5k.com/tag.min.js', '12204855');
})();

// Keep the navigation links and order consistent across the main site pages.
(function () {
  var pages = ['start.html', 'select.html', 'anime.html', 'movies.html', 'chat.html', 'search.html', 'tools.html', 'ai.html', 'settings.html', 'about-us.html'];
  var currentPage = window.location.pathname.split('/').pop() || 'start.html';
  if (pages.indexOf(currentPage) === -1) return;

  function normalizeNavigation() {
    document.querySelectorAll('nav').forEach(function (nav) {
      nav.innerHTML = pages.map(function (page) {
        var labels = {
          'start.html': 'Home',
          'select.html': 'Games',
          'anime.html': 'Anime',
          'movies.html': 'Movies/Series',
          'chat.html': 'Chatrooms',
          'search.html': 'Search',
          'tools.html': 'Tools',
          'ai.html': 'AI',
          'settings.html': 'Settings',
          'about-us.html': 'About us'
        };
        var active = page === currentPage;
        return '<a href="' + page + '"' + (active ? ' class="start" aria-current="page"' : '') + '>' + labels[page] + '</a>';
      }).join('\n');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', normalizeNavigation);
  } else {
    normalizeNavigation();
  }
})();
