/**
 * SN Sagar Portfolio - Main JavaScript
 * Handles animations, theme, navigation, form, and interactions
 */

(function () {
  'use strict';

  /* ==========================================
     Configuration
     ========================================== */
  const CONFIG = {
    typingTitles: [
      'Python Developer',
      'Full Stack Developer',
      'Data Analytics Enthusiast',
      'Aspiring Software Engineer'
    ],
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2000,
    // Replace with your EmailJS credentials
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',
      serviceId: 'YOUR_SERVICE_ID',
      templateId: 'YOUR_TEMPLATE_ID'
    }
  };

  /* ==========================================
     DOM Elements
     ========================================== */
  const loader = document.getElementById('loader');
  const mainContent = document.getElementById('mainContent');
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const backToTop = document.getElementById('backToTop');
  const typingText = document.getElementById('typingText');
  const contactForm = document.getElementById('contactForm');
  const navLinks = document.querySelectorAll('.nav-link');

  /* ==========================================
     Loading Screen & Page Transition
     ========================================== */
  function initLoader() {
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        mainContent.classList.add('loaded');
        document.body.classList.remove('loading');
      }, 800);
    });
  }

  /* ==========================================
     Theme Toggle (Dark / Light Mode)
     ========================================== */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    setTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
    updateParticlesTheme(theme);
  }

  /* ==========================================
     Scroll Progress Bar
     ========================================== */
  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      scrollProgress.style.width = progress + '%';
      scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
    });
  }

  /* ==========================================
     Sticky Navbar & Back To Top
     ========================================== */
  function initScrollHandlers() {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;

      // Navbar scroll effect
      navbar.classList.toggle('scrolled', scrollY > 50);

      // Back to top visibility
      backToTop.classList.toggle('visible', scrollY > 400);
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================
     Active Navigation Link on Scroll
     ========================================== */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ==========================================
     Smooth Scroll for Anchor Links
     ========================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a.smooth-scroll, .nav-link').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || !href.startsWith('#')) return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });

          // Close mobile menu
          const navCollapse = document.getElementById('navMenu');
          if (navCollapse.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
          }
        }
      });
    });
  }

  /* ==========================================
     Typing Animation
     ========================================== */
  function initTypingEffect() {
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentTitle = CONFIG.typingTitles[titleIndex];

      if (isDeleting) {
        typingText.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingText.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? CONFIG.deletingSpeed : CONFIG.typingSpeed;

      if (!isDeleting && charIndex === currentTitle.length) {
        delay = CONFIG.pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % CONFIG.typingTitles.length;
        delay = 500;
      }

      setTimeout(type, delay);
    }

    type();
  }

  /* ==========================================
     Animated Counter for Statistics
     ========================================== */
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-count'));
    const isDecimal = element.hasAttribute('data-decimal');
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  /* ==========================================
     Animated Skill Progress Bars
     ========================================== */
  function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const width = entry.target.getAttribute('data-width');
            entry.target.style.width = width + '%';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillBars.forEach((bar) => observer.observe(bar));
  }

  /* ==========================================
     Particles.js Hero Background
     ========================================== */
  function initParticles() {
    if (typeof particlesJS === 'undefined') return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: isDark ? '#6366F1' : '#4F46E5' },
        shape: { type: 'circle' },
        opacity: { value: 0.4, random: true },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: isDark ? '#06B6D4' : '#8B5CF6',
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          out_mode: 'out'
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  function updateParticlesTheme(theme) {
    const canvas = document.querySelector('#particles-js canvas');
    if (canvas) {
      canvas.remove();
      initParticles();
    }
  }

  /* ==========================================
     AOS Animations
     ========================================== */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
  }

  /* ==========================================
     EmailJS Contact Form
     ========================================== */
  function initContactForm() {
    if (typeof emailjs !== 'undefined' && CONFIG.emailjs.publicKey !== 'YOUR_PUBLIC_KEY') {
      emailjs.init(CONFIG.emailjs.publicKey);
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById('submitBtn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');
      const formAlert = document.getElementById('formAlert');

      // Basic validation
      if (!contactForm.checkValidity()) {
        contactForm.classList.add('was-validated');
        return;
      }

      // Show loading state
      submitBtn.disabled = true;
      btnText.classList.add('d-none');
      btnLoading.classList.remove('d-none');
      formAlert.classList.add('d-none');

      const formData = {
        name: document.getElementById('formName').value,
        email: document.getElementById('formEmail').value,
        subject: document.getElementById('formSubject').value,
        message: document.getElementById('formMessage').value
      };

      try {
        if (CONFIG.emailjs.publicKey === 'YOUR_PUBLIC_KEY') {
          // Demo mode when EmailJS is not configured
          await new Promise((resolve) => setTimeout(resolve, 1500));
          showFormAlert('success', 'Message sent successfully! (Demo mode — configure EmailJS in js/script.js to send real emails.)');
          contactForm.reset();
        } else {
          await emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateId, formData);
          showFormAlert('success', 'Thank you! Your message has been sent successfully.');
          contactForm.reset();
        }
      } catch (error) {
        console.error('EmailJS Error:', error);
        showFormAlert('danger', 'Something went wrong. Please try again or email me directly.');
      } finally {
        submitBtn.disabled = false;
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
      }
    });
  }

  function showFormAlert(type, message) {
    const formAlert = document.getElementById('formAlert');
    formAlert.className = 'alert mt-3 alert-' + type;
    formAlert.textContent = message;
    formAlert.classList.remove('d-none');
  }

  /* ==========================================
     Lazy Loading Images
     ========================================== */
  function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });

      lazyImages.forEach((img) => imageObserver.observe(img));
    }
  }

  /* ==========================================
     Initialize All Modules
     ========================================== */
  function init() {
    initLoader();
    initTheme();
    initScrollProgress();
    initScrollHandlers();
    initActiveNav();
    initSmoothScroll();
    initTypingEffect();
    initCounters();
    initSkillBars();
    initParticles();
    initAOS();
    initContactForm();
    initLazyLoading();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
