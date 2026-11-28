// Slider hero beranda
(function () {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const slides = Array.from(hero.querySelectorAll('.slide'));
  const dotsWrap = hero.querySelector('.hero-dots');
  const prevBtn = hero.querySelector('.hero-prev');
  const nextBtn = hero.querySelector('.hero-next');
  const total = slides.length;
  const delay = 6000; // jeda antar slide (ms)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let current = 0;
  let timer = null;

  // buat titik navigasi sesuai jumlah slide
  const dots = slides.map(function (_, i) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hero-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', function () { goTo(i); restart(); });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function goTo(i) {
    current = (i + total) % total;
    slides.forEach(function (slide, k) {
      const on = k === current;
      slide.classList.toggle('active', on);
      slide.setAttribute('aria-hidden', on ? 'false' : 'true');
      slide.setAttribute('aria-label', (k + 1) + ' dari ' + total);
    });
    // slide bertanda data-overlay -> background hero ditutup warna #245B60 semi transparan
    hero.classList.toggle('has-overlay', slides[current].hasAttribute('data-overlay'));
    dots.forEach(function (dot, k) {
      const on = k === current;
      dot.classList.toggle('active', on);
      dot.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function start() {
    if (reduceMotion || total < 2) return;
    stop();
    timer = setInterval(function () { goTo(current + 1); }, delay);
  }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  prevBtn.addEventListener('click', function () { goTo(current - 1); restart(); });
  nextBtn.addEventListener('click', function () { goTo(current + 1); restart(); });

  // berhenti sementara saat kursor di atas slider atau tombol difokuskan
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', start);
  hero.addEventListener('focusin', stop);
  hero.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });

  goTo(0);
  start();
})();
