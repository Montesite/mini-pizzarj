// Header scroll shadow
const header = document.getElementById('header');
const onScrollHeader = () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
};
window.addEventListener('scroll', onScrollHeader);
onScrollHeader();

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuClose = document.getElementById('menuClose');

const openMenu = () => mobileMenu.classList.add('open');
const closeMenu = () => mobileMenu.classList.remove('open');

menuToggle.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);
mobileMenu.querySelectorAll('a, .btn').forEach((el) => {
  el.addEventListener('click', closeMenu);
});

// Scroll reveal animations
const animatedElements = document.querySelectorAll('.animate-on-scroll');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);
animatedElements.forEach((el) => revealObserver.observe(el));

// Product image carousel (Para Pessoas Físicas)
const carouselImages = document.querySelectorAll('#produtoFisicasMedia img');
if (carouselImages.length) {
  const dots = document.querySelectorAll('#produtoFisicasDots button');
  let currentIndex = 0;

  const showImage = (index) => {
    carouselImages.forEach((img, i) => img.classList.toggle('hidden', i !== index));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    currentIndex = index;
  };

  dots.forEach((dot, i) => dot.addEventListener('click', () => showImage(i)));

  setInterval(() => {
    showImage((currentIndex + 1) % carouselImages.length);
  }, 3000);
}

// WhatsApp floating button
const waWrap = document.getElementById('waWrap');
const waFab = document.getElementById('waFab');
const waPopup = document.getElementById('waPopup');
const waClose = document.getElementById('waClose');
const waStart = document.getElementById('waStart');

const WA_NUMBER = '5521970612407';
const waLink = (message) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

const onScrollWhatsApp = () => {
  if (window.scrollY > 300) {
    waWrap.classList.add('visible');
  } else {
    waWrap.classList.remove('visible');
    waPopup.classList.remove('open');
  }
};
window.addEventListener('scroll', onScrollWhatsApp);
onScrollWhatsApp();

waFab.addEventListener('click', () => waPopup.classList.toggle('open'));
waClose.addEventListener('click', () => waPopup.classList.remove('open'));
waStart.addEventListener('click', () => {
  window.open(waLink('Olá! Gostaria de saber mais sobre as mini pizzas da Mini Pizza RJ.'), '_blank');
  waPopup.classList.remove('open');
});

document.querySelectorAll('[data-wa-message]').forEach((el) => {
  el.addEventListener('click', () => {
    window.open(waLink(el.getAttribute('data-wa-message')), '_blank');
  });
});

// Back to top
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll progress bar
const scrollProgress = document.getElementById('scrollProgress');
const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${pct}%`;
};
window.addEventListener('scroll', updateScrollProgress);
updateScrollProgress();

// Scrollspy: highlight nav link for the section in view
const spySections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');
const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
);
spySections.forEach((section) => spyObserver.observe(section));

// Stagger reveal delays for grouped cards
document.querySelectorAll('.about-grid, .char-grid, .product-grid, .testimonials-grid').forEach((group) => {
  group.querySelectorAll(':scope > .animate-on-scroll').forEach((item, i) => {
    item.style.transitionDelay = `${i * 120}ms`;
  });
});

// Count-up animation for hero stats
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count-to'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1400;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        el.textContent = `${Math.round(target * progress)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll('[data-count-to]').forEach((el) => countObserver.observe(el));

// 3D tilt on hero card and product cards
document.querySelectorAll('.tilt').forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${y * -8}deg)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
});

// Button ripple effect
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});
