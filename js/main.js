/**
 * VELLQORA — Premium Medical Aesthetics Group
 * Main JavaScript Interactions & UI Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroVideo();
  initNavigation();
  initLeaderPortraitSwitcher();
  initAestheticsCategories();
  initContactForm();
  initScrollAnimations();
});

/**
 * Hero Video Autoplay Assurance
 */
function initHeroVideo() {
  const video = document.querySelector('.hero-card-video');
  if (video) {
    video.muted = true;
    const playAttempt = video.play();
    if (playAttempt !== undefined) {
      playAttempt.catch(() => {
        // Autoplay policy handled
      });
    }
  }
}

/**
 * Navigation, Header Scroll Effects & Active Link Spy
 */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta-btn');
  const sections = document.querySelectorAll('section[id]');

  // Header scroll appearance
  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active section spy
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();
}

/**
 * Leadership Portrait Switcher (Tracy Paosini Portrait I & II)
 */
function initLeaderPortraitSwitcher() {
  const portraitImg = document.getElementById('leader-portrait-img');
  const switcherBtns = document.querySelectorAll('.switcher-btn');

  if (!portraitImg || switcherBtns.length === 0) return;

  switcherBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSrc = btn.getAttribute('data-image');
      if (!targetSrc || portraitImg.getAttribute('src') === targetSrc) return;

      switcherBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Smooth fade transition
      portraitImg.style.opacity = '0';
      setTimeout(() => {
        portraitImg.src = targetSrc;
        portraitImg.onload = () => {
          portraitImg.style.opacity = '1';
        };
        // fallback in case cached
        portraitImg.style.opacity = '1';
      }, 250);
    });
  });
}

/**
 * Medical Aesthetics Categories Tab Switcher & Interactive Cards
 */
function initAestheticsCategories() {
  const tabBtns = document.querySelectorAll('.cat-nav-btn');
  const panels = document.querySelectorAll('.category-panel');
  const miniCards = document.querySelectorAll('.aesthetic-card-mini');

  function setActiveCategory(catId) {
    // Update nav buttons
    tabBtns.forEach(btn => {
      if (btn.getAttribute('data-cat') === catId) {
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    });

    // Update panels
    panels.forEach(panel => {
      if (panel.getAttribute('id') === `cat-panel-${catId}`) {
        panel.classList.add('active');
        panel.setAttribute('aria-hidden', 'false');
      } else {
        panel.classList.remove('active');
        panel.setAttribute('aria-hidden', 'true');
      }
    });

    // Update mini cards
    miniCards.forEach(card => {
      if (card.getAttribute('data-cat') === catId) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const catId = btn.getAttribute('data-cat');
      setActiveCategory(catId);
    });
  });

  miniCards.forEach(card => {
    card.addEventListener('click', () => {
      const catId = card.getAttribute('data-cat');
      setActiveCategory(catId);
      // Optional scroll back to categories top if on mobile
      if (window.innerWidth < 860) {
        const topOfCategories = document.querySelector('.categories-nav');
        if (topOfCategories) {
          topOfCategories.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  });
}

/**
 * Corporate Inquiries Form Validation & Modal Dialog
 */
function initContactForm() {
  const form = document.getElementById('corporate-inquiry-form');
  const modal = document.getElementById('inquiry-modal');
  const modalClose = document.getElementById('modal-close-btn');

  if (!form || !modal) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation check
    const nameInput = form.querySelector('input[name="fullName"]');
    const orgInput = form.querySelector('input[name="organization"]');
    const messageInput = form.querySelector('textarea[name="message"]');

    if (!nameInput.value.trim() || !messageInput.value.trim()) {
      alert('Please fill in your full name and inquiry details before submitting.');
      return;
    }

    // Show confirmation modal
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    form.reset();
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    });
  }

  // Close modal when clicking backdrop
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  });

  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  });
}

/**
 * Subtle Scroll Reveal Animation Observer
 */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.about-card, .value-box, .tech-flagship-module, .tech-approach-module, .tech-diagnostic-module, .governance-block, .standards-card, .standards-editorial-row, .bp-image, .bp-pillar-item, .dept-channel-card, .dept-protocol-box, .partnership-pillar-card, .step-card, .team-member-card');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    });

    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      observer.observe(el);
    });
  }
}
