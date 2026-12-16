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

const inView = (el, cb, threshold = 0.5) => {
  if (!('IntersectionObserver' in window)) return cb(true);
  new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting)), { threshold }).observe(el);
};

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

// Reels: autoplay (tanpa suara), berhenti saat keluar layar
document.querySelectorAll('video[data-autoplay]').forEach(v => {
  const m = v.parentElement.querySelector('.mute');
  inView(v, on => on ? v.play().catch(() => {}) : v.pause());
  if (m) m.addEventListener('click', () => { v.muted = !v.muted; m.textContent = v.muted ? '🔇 Nyalakan suara' : '🔊 Matikan suara'; });
  v.addEventListener('click', () => (v.paused ? v.play() : v.pause()));
});

// Carousel: geser otomatis tiap 3,5 detik, berhenti saat disentuh/hover atau keluar layar
document.querySelectorAll('.slider[data-autoplay]').forEach(sl => {
  const box = sl.querySelector('.slides'), dots = sl.querySelector('.dots');
  const imgs = box.querySelectorAll('img'), n = imgs.length;
  let idx = 0, timer = null, visible = false;
  imgs.forEach((_, i) => {
    const b = document.createElement('button'); b.setAttribute('aria-label', `Slide ${i + 1}`);
    b.addEventListener('click', () => go(i)); dots.appendChild(b);
  });
  const mark = () => [...dots.children].forEach((d, i) => d.classList.toggle('on', i === idx));
  const go = i => { idx = (i + n) % n; box.scrollTo({ left: idx * box.clientWidth, behavior: 'smooth' }); mark(); };
  const stop = () => { clearInterval(timer); timer = null; };
  const start = () => { stop(); if (visible) timer = setInterval(() => go(idx + 1), 3500); };
  box.addEventListener('scroll', () => { const i = Math.round(box.scrollLeft / box.clientWidth); if (i !== idx) { idx = i; mark(); } });
  sl.addEventListener('mouseenter', stop); sl.addEventListener('mouseleave', start);
  sl.addEventListener('touchstart', stop, { passive: true }); sl.addEventListener('touchend', () => setTimeout(start, 4000));
  inView(sl, on => { visible = on; on ? start() : stop(); });
  mark();
});
