(function () {
  // 滚动渐入
  var reveals = document.querySelectorAll('.reveal');
  // 首屏内元素立即显示，避免等待观察器
  reveals.forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add('visible');
  });
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  // 移动端菜单
  var menu = document.getElementById('mobileMenu');
  var burger = document.querySelector('.hamburger');
  if (burger && menu) {
    burger.addEventListener('click', function () { menu.classList.toggle('open'); });
    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !burger.contains(e.target)) menu.classList.remove('open');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  // 导航滚动阴影
  var nav = document.querySelector('nav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 12) nav.style.boxShadow = '0 8px 24px rgba(44,36,22,.06)';
    else nav.style.boxShadow = 'none';
  }, { passive: true });

  // 图片灯箱
  var zoomables = document.querySelectorAll('[data-zoom]');
  if (zoomables.length) {
    var overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = '<button class="lb-close" aria-label="关闭">✕</button><img alt="">';
    document.body.appendChild(overlay);
    var lbImg = overlay.querySelector('img');

    function closeLb() { overlay.classList.remove('open'); document.body.style.overflow = ''; }
    zoomables.forEach(function (el) {
      var img = el.tagName === 'IMG' ? el : el.querySelector('img');
      if (!img) return;
      el.style.cursor = 'zoom-in';
      el.addEventListener('click', function (e) {
        e.preventDefault();
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.classList.contains('lb-close')) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLb();
    });
  }
})();
