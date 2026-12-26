  document.documentElement.classList.add('js');

  // Reveal on scroll
  (function () {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    var markVisible = function () {
      els.forEach(function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < (window.innerHeight || 0) + 60 && r.bottom > -40) {
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    };
    els.forEach(function (el) { io.observe(el); });
    markVisible();
    window.addEventListener('load', markVisible);
    setTimeout(markVisible, 300);
  })();

  // Copy buttons
  (function () {
    var copiedLabel = /^ru\b/i.test(document.documentElement.lang || '') ? 'Скопировано' : 'Copied';
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      var origLabel = btn.textContent;
      var timer = null;
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy') || '';
        var done = function () {
          if (timer) clearTimeout(timer);
          btn.textContent = copiedLabel;
          btn.classList.add('done');
          timer = setTimeout(function () {
            btn.textContent = origLabel;
            btn.classList.remove('done');
            timer = null;
          }, 1800);
        };
        var fallback = function () {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {}
          document.body.removeChild(ta);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallback);
        } else {
          fallback();
        }
      });
    });
  })();


  // Click-to-zoom screenshots (gallery, article figures, covers)
  (function () {
    var imgs = document.querySelectorAll('.gallery img, .article-figure img, .article-cover img, .hero-shot img');
    if (!imgs.length) return;
    var ov = document.createElement('div');
    ov.className = 'zoom-ov';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<button class="zoom-x" type="button" aria-label="Close">\u00d7</button><img alt="">';
    document.body.appendChild(ov);
    var zi = ov.querySelector('img');
    var opener = null;
    function closeZoom() {
      ov.classList.remove('on');
      document.documentElement.style.overflow = '';
      zi.removeAttribute('src');
      if (opener && opener.focus) { try { opener.focus(); } catch (e) {} }
      opener = null;
    }
    function openZoom(img) {
      opener = img;
      zi.src = img.currentSrc || img.src;
      zi.alt = img.alt || '';
      ov.classList.add('on');
      document.documentElement.style.overflow = 'hidden';
    }
    imgs.forEach(function (img) {
      img.classList.add('zoomable');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.addEventListener('click', function (e) { e.preventDefault(); openZoom(img); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZoom(img); }
      });
    });
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target === zi || (e.target && e.target.classList && e.target.classList.contains('zoom-x'))) closeZoom();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ov.classList.contains('on')) closeZoom();
    });
  })();

  // Yandex Metrika goals: all CTA buttons, copy buttons and outbound links (JS events)
  (function () {
    var MID = 115216436;
    var GUIDES = /^\/(?:ru\/)?(ollama|mcp|telegram|cron|coding|windows|vs-cloud|local-llm|hiveos|hiveos-nvtool|how-it-works|api)\/?$/;
    function send(goal, params) {
      try { window.ym(MID, 'reachGoal', goal, params || {}); } catch (e) {}
    }
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      var a = t && t.closest ? t.closest('a[href],button') : null;
      if (!a) return;
      if (typeof window.ym !== 'function') return;
      var href = a.getAttribute('href') || '';
      var cls = (typeof a.className === 'string') ? a.className : '';
      var isGitHub = a.tagName === 'A' && /^https?:\/\/(www\.)?github\.com\//i.test(href);
      var isTelegram = a.tagName === 'A' && /^https?:\/\/t\.me\//i.test(href);
      // outbound links anywhere on the site: GitHub / Telegram (@BotFather)
      if (isGitHub) send('gh_click');
      else if (isTelegram) send('tg_click');
      // Copy buttons inside code blocks
      if (/(^|\s)copy-btn(\s|$)/.test(cls)) { send('copy_click', { page: location.pathname }); return; }
      // CTA buttons: .btn (primary / ghost / sm) and links inside .article-cta
      var isBtn = /(^|\s)btn(\s|$)/.test(cls) || !!(a.closest && a.closest('.article-cta'));
      if (!isBtn) return;
      var label = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48);
      send('btn_click', { btn: label, href: href.slice(0, 80), page: location.pathname });
      if (isGitHub || isTelegram) return;
      var path = '', hash = '';
      try { var u = new URL(href || '', location.href); path = u.pathname; hash = u.hash; } catch (e) {}
      if (hash === '#install') send('install_click');
      else if (GUIDES.test(path)) send('guide_open_click');
    }, true);
  })();
