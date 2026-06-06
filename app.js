document.addEventListener('DOMContentLoaded', () => {

  // Navbar
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  }, { passive: true });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const open = navLinksEl.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = open ? 'translateY(6.5px) rotate(45deg)' : '';
    spans[1].style.opacity = open ? '0' : '';
    spans[2].style.transform = open ? 'translateY(-6.5px) rotate(-45deg)' : '';
  });

  navLinksEl.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // Counters
  const counters = document.querySelectorAll('.stat-num[data-count]');
  let started = false;

  function runCounters() {
    if (started) return;
    const bar = document.querySelector('.stats-bar');
    if (!bar || bar.getBoundingClientRect().top > window.innerHeight) return;
    started = true;

    counters.forEach(el => {
      const target = +el.dataset.count;
      const t0 = performance.now();
      (function tick(now) {
        const p = Math.min((now - t0) / 1800, 1);
        el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      })(t0);
    });
  }

  window.addEventListener('scroll', runCounters, { passive: true });
  runCounters();

  // AOS
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const d = e.target.dataset.aosDelay || 0;
        setTimeout(() => e.target.classList.add('aos-animate'), +d);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('[data-aos]').forEach(el => obs.observe(el));

  // Testimonial slider
  const track = document.getElementById('testi-track');
  const dots = document.querySelectorAll('.dot');
  const cards = track.querySelectorAll('.testi-card');
  let cur = 0, timer;

  function go(i) {
    cur = ((i % cards.length) + cards.length) % cards.length;
    track.style.transform = 'translateX(-' + cur * 100 + '%)';
    dots.forEach((d, j) => d.classList.toggle('active', j === cur));
  }

  function auto() { timer = setInterval(() => go(cur + 1), 5500); }
  function stop() { clearInterval(timer); }

  document.getElementById('testi-prev').addEventListener('click', () => { stop(); go(cur - 1); auto(); });
  document.getElementById('testi-next').addEventListener('click', () => { stop(); go(cur + 1); auto(); });
  dots.forEach(d => d.addEventListener('click', () => { stop(); go(+d.dataset.index); auto(); }));

  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = tx - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 50) { stop(); go(dx > 0 ? cur + 1 : cur - 1); auto(); }
  });

  auto();

  // Form
  const form = document.getElementById('booking-form');
  const success = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const req = ['name', 'phone', 'car', 'service'];
      let ok = true;

      req.forEach(id => {
        const f = document.getElementById(id);
        if (!f.value.trim()) {
          ok = false;
          f.style.borderColor = '#444';
          f.style.animation = 'shake .35s ease';
          setTimeout(() => { f.style.animation = ''; f.style.borderColor = ''; }, 400);
        }
      });

      if (!ok) return;

      const btn = document.getElementById('submit-booking-btn');
      btn.querySelector('.btn-text').textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        form.style.display = 'none';
        success.classList.add('show');
      }, 1200);
    });
  }

  // Back to top
  const btt = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => btt.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Smooth anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' }); }
    });
  });

  // Hero parallax
  const himg = document.getElementById('hero-img');
  window.addEventListener('scroll', () => {
    if (himg && window.scrollY < window.innerHeight)
      himg.style.transform = 'scale(1.02) translateY(' + window.scrollY * .1 + 'px)';
  }, { passive: true });

});

// Shake keyframes
const s = document.createElement('style');
s.textContent = '@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}';
document.head.appendChild(s);
