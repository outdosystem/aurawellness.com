/* Contact page interactions */

// Reveal-on-scroll (in case script.js observer hasn't bound)
(() => {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 });
  els.forEach(e => io.observe(e));
})();

// Header scroll state
(() => {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Map skeleton: hide on iframe load
document.querySelectorAll('.map-iframe').forEach((iframe) => {
  const skeleton = iframe.parentElement.querySelector('.map-skeleton');
  const done = () => { iframe.classList.add('loaded'); if (skeleton) skeleton.classList.add('hidden'); };
  if (iframe.complete) done();
  iframe.addEventListener('load', done);
  // Safety fallback
  setTimeout(done, 6000);
});

// Form validation + success state
(() => {
  const form = document.getElementById('contactForm');
  const wrap = document.getElementById('formWrap');
  const success = document.getElementById('formSuccess');
  const reset = document.getElementById('resetForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    wrap.classList.add('d-none');
    success.classList.remove('d-none');
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  reset?.addEventListener('click', () => {
    form.reset();
    form.classList.remove('was-validated');
    success.classList.add('d-none');
    wrap.classList.remove('d-none');
    wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
