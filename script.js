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
