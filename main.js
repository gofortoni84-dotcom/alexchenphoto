// Mobile nav toggle
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// Scroll-reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      siblings.forEach((el, i) => {
        el.style.transitionDelay = (i * 0.08) + 's';
      });
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form
function handleSubmit(e) {
  e.preventDefault();
  const form   = document.getElementById('contactForm');
  const notice = document.getElementById('formSuccess');
  const btn    = form.querySelector('.btn-submit');

  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();
  if (!name || !email || !message) {
    alert('Please fill in your name, email, and message.');
    return;
  }

  btn.textContent = 'Sending…';
  btn.disabled    = true;

  setTimeout(() => {
    form.reset();
    btn.style.display    = 'none';
    notice.style.display = 'block';
  }, 1200);
}
