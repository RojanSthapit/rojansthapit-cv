(function () {
  // 1. Theme toggle
  var root = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('rs-theme', next);
      } catch (e) {}
    });
  }

  // 2. Print / Save as PDF
  var printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // 3. Live Kathmandu time (Asia/Kathmandu)
  var timeEl = document.getElementById('nepalTime');
  function updateTime() {
    if (!timeEl) return;
    try {
      var fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      timeEl.textContent = fmt.format(new Date()) + ' NPT';
    } catch (e) {
      timeEl.textContent = 'UTC+5:45';
    }
  }
  updateTime();
  setInterval(updateTime, 30000);

  // 4. Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 5. Copy buttons with toast feedback
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2200);
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy') || '';
      if (!value) return;

      function onDone() {
        var orig = btn.textContent;
        btn.textContent = 'Copied';
        showToast('Copied to clipboard: ' + value);
        setTimeout(function () {
          btn.textContent = orig;
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(onDone).catch(function () {
          fallbackCopy(value, onDone);
        });
      } else {
        fallbackCopy(value, onDone);
      }
    });
  });

  function fallbackCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      cb();
    } catch (e) {}
    document.body.removeChild(ta);
  }
})();
