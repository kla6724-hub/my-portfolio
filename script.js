/* ── Nav: active link + mobile toggle ──────────────────────── */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Highlight active nav link based on scroll position
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.id;
  });
  allNavLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });

/* ── Typed text effect ─────────────────────────────────────── */
const roles = ['Cybersecurity Engineer & ISSO', 'RMF & STIG Specialist', 'CISSP · CySA+ · Security+', 'TS/SCI Cleared Professional'];
let roleIndex = 0;
let charIndex  = 0;
let deleting   = false;
const typedEl  = document.querySelector('.typed-text');

function type() {
  const current = roles[roleIndex];
  typedEl.textContent = deleting
    ? current.slice(0, charIndex--)
    : current.slice(0, charIndex++);

  let delay = deleting ? 60 : 100;

  if (!deleting && charIndex === current.length + 1) {
    delay = 1800;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(type, delay);
}

type();

/* ── Scroll-reveal ─────────────────────────────────────────── */
document.querySelectorAll(
  '.about-grid, .skill-category, .project-card, .contact-info, .contact-form'
).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${i * 0.08}s`;
});

const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── Skill bars ────────────────────────────────────────────── */
const barObserver = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.level + '%';
      });
      barObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.3 }
);

document.querySelectorAll('.skill-category').forEach(el => barObserver.observe(el));

/* ── Contact form ──────────────────────────────────────────── */
const form   = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', e => {
  e.preventDefault();
  status.className = 'form-status';
  status.textContent = '';

  let valid = true;
  ['name','email','message'].forEach(id => {
    const field = document.getElementById(id);
    const empty = !field.value.trim();
    const badEmail = id === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
    field.classList.toggle('error', empty || badEmail);
    if (empty || badEmail) valid = false;
  });

  if (!valid) {
    status.classList.add('error');
    status.textContent = 'Please fill in all fields correctly.';
    return;
  }

  // Simulate send (wire up a real backend/EmailJS/Formspree as needed)
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    status.classList.add('success');
    status.textContent = "Message sent! I'll get back to you soon.";
    form.reset();
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }, 1200);
});

/* ── Footer year ───────────────────────────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();
