// script.js

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
  '.skill-card, .project-card, .info-card, .hero-right, .hero-left'
);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach(el => revealObserver.observe(el));

// Contact Form Alert (Demo)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your message has been sent (demo only).');
    contactForm.reset();
  });
}

// Floating Mouse Scroll Animation
const mouseScroll = document.querySelector('.scroll-mouse span');
if (mouseScroll) {
  mouseScroll.style.animation = 'scroll 1.2s infinite ease-in-out';
}

// Navbar active state on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-list li a');

window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 100;

  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      const id = sec.getAttribute('id');
      const activeLink = document.querySelector(`.nav-list li a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
});
