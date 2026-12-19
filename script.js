// Menu mobile
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// Tanggal hari ini (WIB) di bawah header
const dateEl = document.getElementById('today');
if (dateEl) {
  try {
    dateEl.textContent = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta'
    }).format(new Date());
  } catch (e) { /* biarkan teks bawaan */ }
}

// Animasi grafik saat terlihat di layar
const targets = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('inview'); io.unobserve(en.target); } });
  }, { threshold: 0.25 });
  targets.forEach(t => io.observe(t));
} else {
  targets.forEach(t => t.classList.add('inview'));
}

// ---- MEDSOS: autoplay jika file media tersedia (assets/media), jika tidak pakai embed Instagram ----
(function () {
  const exists = url => fetch(url, { method: 'HEAD' }).then(r => r.ok).catch(() => false);
  const inView = (el, cb) => {
    if (!('IntersectionObserver' in window)) return cb(true);
    new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting)), { threshold: 0.5 }).observe(el);
  };

  // REELS: assets/media/reels.mp4 -> autoplay (muted), loop, berhenti saat keluar layar
  const reel = document.getElementById('reel-player');
  if (reel) exists('assets/media/reels.mp4').then(ok => {
    if (!ok) return;
    reel.innerHTML = '<video muted loop playsinline preload="metadata" poster="assets/media/reels-poster.jpg"><source src="assets/media/reels.mp4" type="video/mp4"></video><button class="mute" type="button">🔇 Nyalakan suara</button>';
    const v = reel.querySelector('video'), m = reel.querySelector('.mute');
    inView(reel, on => on ? v.play().catch(() => {}) : v.pause());
    m.addEventListener('click', () => { v.muted = !v.muted; m.textContent = v.muted ? '🔇 Nyalakan suara' : '🔊 Matikan suara'; });
    v.addEventListener('click', () => v.paused ? v.play() : v.pause());
  });

  // CAROUSEL: assets/media/carousel/1.jpg, 2.jpg, ... -> geser otomatis
  const car = document.getElementById('carousel-player');
  if (car) (async () => {
    const urls = [];
    for (let i = 1; i <= 12; i++) { const u = `assets/media/carousel/${i}.jpg`; if (await exists(u)) urls.push(u); else break; }
    if (urls.length < 2) return;
    car.innerHTML = '<div class="slider"><div class="slides"></div><div class="dots"></div></div>';
    const box = car.querySelector('.slides'), dots = car.querySelector('.dots');
    urls.forEach((u, i) => {
      const im = new Image(); im.src = u; im.alt = `Slide ${i + 1} dari ${urls.length}`; box.appendChild(im);
      const b = document.createElement('button'); b.setAttribute('aria-label', `Slide ${i + 1}`);
      b.addEventListener('click', () => go(i)); dots.appendChild(b);
    });
    let idx = 0, timer = null, visible = false;
    const mark = () => [...dots.children].forEach((d, i) => d.classList.toggle('on', i === idx));
    const go = i => { idx = (i + urls.length) % urls.length; box.scrollTo({ left: idx * box.clientWidth, behavior: 'smooth' }); mark(); };
    const start = () => { stop(); if (visible) timer = setInterval(() => go(idx + 1), 3500); };
    const stop = () => { clearInterval(timer); timer = null; };
    box.addEventListener('scroll', () => { const i = Math.round(box.scrollLeft / box.clientWidth); if (i !== idx) { idx = i; mark(); } });
    car.addEventListener('mouseenter', stop); car.addEventListener('mouseleave', start);
    car.addEventListener('touchstart', stop, { passive: true }); car.addEventListener('touchend', () => setTimeout(start, 4000));
    inView(car, on => { visible = on; on ? start() : stop(); });
    mark();
  })();
})();
