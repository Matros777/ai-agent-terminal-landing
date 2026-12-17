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
