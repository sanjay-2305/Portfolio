/* ==========================================================================
   J SANJAY – CREATIVE UI/UX DESIGNER PORTFOLIO
   Main Interactive Script (Vanilla JS)
   ========================================================================== */

/**
 * BEGINNER-FRIENDLY SITE CONFIGURATION
 * Edit these values to customize your resume download, phone visibility,
 * or live contact form submission endpoint without touching the HTML.
 */
const SITE_CONFIG = {
  // Set to 'assets/J-Sanjay-Resume.pdf' once you place your PDF in assets/.
  // Leave empty ('') to show the helpful Resume Placeholder modal instead of a 404.
  resumePdfUrl: '',

  // Set to false if you want to hide your phone number from the public site.
  showPhoneNumber: true,

  // Optional: Paste a real Formspree or Web3Forms endpoint URL here
  // (e.g. 'https://formspree.io/f/your_form_id').
  // When empty, submitting opens a pre-filled email draft via mailto: rather
  // than displaying a false success message.
  contactFormEndpoint: '',

  email: 'chintusanjay23@gmail.com'
};

document.addEventListener('DOMContentLoaded', () => {
  initPhoneVisibility();
  initHeaderAndBackToTop();
  initMobileNavigation();
  initScrollReveal();
  initActiveSectionNav();
  initLightboxModal();
  initResumeButtons();
  initContactForm();
  initCaseStudyToc();
  initDemoPhoneInteractions();
  initFoodDemoInteractions();
  initEcomDemoInteractions();
});

/* --------------------------------------------------------------------------
   1. Optional Phone Number Toggle
   -------------------------------------------------------------------------- */
function initPhoneVisibility() {
  if (SITE_CONFIG.showPhoneNumber) return;
  document.querySelectorAll('[data-phone-block]').forEach((el) => {
    el.style.display = 'none';
  });
}

/* --------------------------------------------------------------------------
   2. Sticky Header State & Back-to-Top Button
   -------------------------------------------------------------------------- */
function initHeaderAndBackToTop() {
  const header = document.querySelector('.site-header');
  const backToTop = document.getElementById('back-to-top');

  const onScroll = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 18);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 420);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   3. Responsive Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNavigation() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  const openDrawer = () => {
    drawer.classList.add('is-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawer.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
      toggleBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal Animations (Graceful Fallback Included)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Active Navigation Highlight on Scroll (Homepage)
   -------------------------------------------------------------------------- */
function initActiveSectionNav() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.site-header .nav-link');
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const href = link.getAttribute('href') || '';
          const matches = href === `#${id}`;
          link.classList.toggle('is-active', matches);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   10. Smart Irrigation Demo Phone Interactive Controls
   -------------------------------------------------------------------------- */
function initDemoPhoneInteractions() {
  document.querySelectorAll('[data-demo-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      const next = !pressed;
      btn.setAttribute('aria-pressed', String(next));

      const targetId = btn.getAttribute('data-demo-status-target');
      if (targetId) {
        const label = document.getElementById(targetId);
        if (label) {
          label.textContent = next
            ? btn.getAttribute('data-on-text') || 'Active'
            : btn.getAttribute('data-off-text') || 'Paused';
        }
      }
    });
  });

  document.querySelectorAll('[data-cal-day]').forEach((dayBtn) => {
    dayBtn.addEventListener('click', () => {
      const row = dayBtn.closest('.phone-calendar-row');
      if (!row) return;
      row.querySelectorAll('[data-cal-day]').forEach((b) => b.classList.remove('is-selected'));
      dayBtn.classList.add('is-selected');
    });
  });
}

/* --------------------------------------------------------------------------
   11. Food Delivery Demo Phone Interactive Controls
   -------------------------------------------------------------------------- */
function initFoodDemoInteractions() {
  document.querySelectorAll('[data-food-seg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.food-segment');
      if (!group) return;
      group.querySelectorAll('[data-food-seg]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const authCta = document.getElementById('food-auth-cta');
      if (authCta) {
        authCta.textContent = btn.getAttribute('data-food-seg') === 'register' ? 'Create Account' : 'Sign In';
      }
    });
  });

  document.querySelectorAll('[data-food-cat]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const row = chip.closest('.food-cat-row');
      if (!row) return;
      row.querySelectorAll('[data-food-cat]').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
    });
  });

  const qtyDisplay = document.getElementById('food-demo-qty');
  const addCartBtn = document.getElementById('food-add-cart-btn');
  if (qtyDisplay) {
    let qty = 1;
    document.querySelectorAll('[data-food-qty-step]').forEach((stepBtn) => {
      stepBtn.addEventListener('click', () => {
        const delta = Number(stepBtn.getAttribute('data-food-qty-step')) || 0;
        qty = Math.max(1, Math.min(9, qty + delta));
        qtyDisplay.textContent = String(qty);
      });
    });

    if (addCartBtn) {
      addCartBtn.addEventListener('click', () => {
        addCartBtn.textContent = `Added (${qty}) to Cart`;
      });
    }
  }
}

/* --------------------------------------------------------------------------
   12. E-Commerce Demo Browser Interactive Controls
   -------------------------------------------------------------------------- */
function initEcomDemoInteractions() {
  document.querySelectorAll('[data-ecom-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const parent = chip.parentElement;
      if (!parent) return;
      parent.querySelectorAll('[data-ecom-filter]').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
    });
  });

  document.querySelectorAll('[data-ecom-size]').forEach((sizeBtn) => {
    sizeBtn.addEventListener('click', () => {
      const parent = sizeBtn.parentElement;
      if (!parent) return;
      parent.querySelectorAll('[data-ecom-size]').forEach((b) => b.classList.remove('is-active'));
      sizeBtn.classList.add('is-active');
    });
  });

  const ecomAddBtn = document.getElementById('ecom-add-btn');
  if (ecomAddBtn) {
    ecomAddBtn.addEventListener('click', () => {
      ecomAddBtn.textContent = 'Added to Bag';
    });
  }

  const ecomCartQty = document.getElementById('ecom-cart-qty');
  const ecomSubtotal = document.getElementById('ecom-cart-subtotal');
  if (ecomCartQty && ecomSubtotal) {
    let count = 1;
    document.querySelectorAll('[data-ecom-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const step = Number(btn.getAttribute('data-ecom-qty')) || 0;
        count = Math.max(1, Math.min(9, count + step));
        ecomCartQty.textContent = String(count);
        ecomSubtotal.textContent = `$${count * 148 + 85}.00`;
      });
    });
  }

  document.querySelectorAll('[data-ecom-pay]').forEach((payBtn) => {
    payBtn.addEventListener('click', () => {
      const box = payBtn.closest('.store-card');
      if (!box) return;
      box.querySelectorAll('[data-ecom-pay]').forEach((b) => b.classList.remove('is-active'));
      payBtn.classList.add('is-active');
    });
  });
}

/* --------------------------------------------------------------------------
   6. Lightbox Modal for Certificate & Case Study Screens
   -------------------------------------------------------------------------- */
function initLightboxModal() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-image');
  const modalTitle = document.getElementById('lightbox-title');
  const modalCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!modal || !modalImg) return;

  let lastTrigger = null;

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-lightbox-src');
      const alt = trigger.getAttribute('data-lightbox-alt') || 'Preview image';
      const title = trigger.getAttribute('data-lightbox-title') || 'Image Preview';
      const caption = trigger.getAttribute('data-lightbox-caption') || '';

      lastTrigger = trigger;
      modalImg.src = src;
      modalImg.alt = alt;
      if (modalTitle) modalTitle.textContent = title;
      if (modalCaption) modalCaption.textContent = caption;

      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   7. Download Resume Handler (Honest Placeholder vs. Configured PDF)
   -------------------------------------------------------------------------- */
function initResumeButtons() {
  const buttons = document.querySelectorAll('[data-resume-trigger]');
  const resumeModal = document.getElementById('resume-modal');
  const resumeClose = document.getElementById('resume-close');
  if (!buttons.length) return;

  const isCaseStudyPage = window.location.pathname.includes('/projects/');

  const closeResumeModal = () => {
    if (!resumeModal) return;
    resumeModal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();

      // If a real PDF path is configured in SITE_CONFIG, download it directly.
      if (SITE_CONFIG.resumePdfUrl) {
        const resolvedUrl =
          isCaseStudyPage && !SITE_CONFIG.resumePdfUrl.startsWith('http')
            ? `../${SITE_CONFIG.resumePdfUrl}`
            : SITE_CONFIG.resumePdfUrl;
        const link = document.createElement('a');
        link.href = resolvedUrl;
        link.download = 'J-Sanjay-UI-UX-Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }

      // Otherwise display a clear, honest setup modal (no broken link or fake PDF).
      if (resumeModal) {
        resumeModal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        if (resumeClose) resumeClose.focus();
      }
    });
  });

  if (resumeClose) {
    resumeClose.addEventListener('click', closeResumeModal);
  }

  document.querySelectorAll('[data-close-resume]').forEach((el) => {
    el.addEventListener('click', closeResumeModal);
  });

  if (resumeModal) {
    resumeModal.addEventListener('click', (event) => {
      if (event.target === resumeModal) closeResumeModal();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && resumeModal.classList.contains('is-open')) {
        closeResumeModal();
      }
    });
  }
}

/* --------------------------------------------------------------------------
   8. Honest Contact Form Validation & Submission
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusBox = document.getElementById('form-status');
  const fields = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    subject: document.getElementById('contact-subject'),
    message: document.getElementById('contact-message')
  };

  const setFieldError = (key, msg) => {
    const errEl = document.getElementById(`error-${key}`);
    if (errEl) errEl.textContent = msg;
    if (fields[key]) {
      fields[key].setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
  };

  const clearStatus = () => {
    if (!statusBox) return;
    statusBox.className = 'form-status';
    statusBox.innerHTML = '';
  };

  const showStatus = (type, html) => {
    if (!statusBox) return;
    statusBox.className = `form-status is-visible form-status--${type}`;
    statusBox.innerHTML = html;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearStatus();

    const values = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      subject: fields.subject.value.trim(),
      message: fields.message.value.trim()
    };

    let hasErrors = false;
    if (!values.name) {
      setFieldError('name', 'Please enter your name.');
      hasErrors = true;
    } else {
      setFieldError('name', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email || !emailRegex.test(values.email)) {
      setFieldError('email', 'Please enter a valid email address.');
      hasErrors = true;
    } else {
      setFieldError('email', '');
    }

    if (!values.subject) {
      setFieldError('subject', 'Please add a short subject.');
      hasErrors = true;
    } else {
      setFieldError('subject', '');
    }

    if (!values.message || values.message.length < 10) {
      setFieldError('message', 'Please enter a message (at least 10 characters).');
      hasErrors = true;
    } else {
      setFieldError('message', '');
    }

    if (hasErrors) return;

    // Case A: Real external endpoint configured in SITE_CONFIG.contactFormEndpoint
    if (SITE_CONFIG.contactFormEndpoint) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      try {
        const response = await fetch(SITE_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(values)
        });

        if (response.ok) {
          showStatus(
            'success',
            'Thank you! Your message was delivered via the configured form service.'
          );
          form.reset();
        } else {
          showStatus(
            'error',
            `The form endpoint returned status ${response.status}. Please email ${SITE_CONFIG.email} directly.`
          );
        }
      } catch (err) {
        showStatus(
          'error',
          `Could not reach the form endpoint. Please contact ${SITE_CONFIG.email} directly.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
      return;
    }

    // Case B: No backend endpoint configured yet — do NOT fake a success message!
    const formattedBody = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      '',
      values.message
    ].join('\n');

    const mailtoHref = `mailto:${encodeURIComponent(
      SITE_CONFIG.email
    )}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
      formattedBody
    )}`;

    showStatus(
      'info',
      `<strong>No automated form backend is connected yet.</strong> To avoid a false confirmation, your message was not transmitted automatically. Use your email app below to send it directly to <strong>${SITE_CONFIG.email}</strong>:`
    );

    const actions = document.createElement('div');
    actions.className = 'form-status-actions';

    const mailtoLink = document.createElement('a');
    mailtoLink.href = mailtoHref;
    mailtoLink.className = 'btn btn--primary btn--sm';
    mailtoLink.textContent = 'Open in Email App';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn--secondary btn--sm';
    copyBtn.textContent = 'Copy Message Text';
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(
          `To: ${SITE_CONFIG.email}\nSubject: ${values.subject}\n\n${formattedBody}`
        );
        copyBtn.textContent = 'Copied!';
      } catch {
        copyBtn.textContent = 'Copy Manually';
      }
    });

    actions.appendChild(mailtoLink);
    actions.appendChild(copyBtn);
    statusBox.appendChild(actions);
  });
}

/* --------------------------------------------------------------------------
   9. Case Study Sticky Table of Contents Highlight
   -------------------------------------------------------------------------- */
function initCaseStudyToc() {
  const tocLinks = document.querySelectorAll('.case-toc-link');
  const sections = document.querySelectorAll('.case-section-card[id]');
  if (!tocLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        tocLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-25% 0px -65% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   10. Smart Irrigation Demo Phone Interactive Controls
   -------------------------------------------------------------------------- */
function initDemoPhoneInteractions() {
  document.querySelectorAll('[data-demo-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      const next = !pressed;
      btn.setAttribute('aria-pressed', String(next));

      const targetId = btn.getAttribute('data-demo-status-target');
      if (targetId) {
        const label = document.getElementById(targetId);
        if (label) {
          label.textContent = next
            ? btn.getAttribute('data-on-text') || 'Active'
            : btn.getAttribute('data-off-text') || 'Paused';
        }
      }
    });
  });

  document.querySelectorAll('[data-cal-day]').forEach((dayBtn) => {
    dayBtn.addEventListener('click', () => {
      const row = dayBtn.closest('.phone-calendar-row');
      if (!row) return;
      row.querySelectorAll('[data-cal-day]').forEach((b) => b.classList.remove('is-selected'));
      dayBtn.classList.add('is-selected');
    });
  });
}

/* --------------------------------------------------------------------------
   11. Food Delivery Demo Phone Interactive Controls
   -------------------------------------------------------------------------- */
function initFoodDemoInteractions() {
  document.querySelectorAll('[data-food-seg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.food-segment');
      if (!group) return;
      group.querySelectorAll('[data-food-seg]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const authCta = document.getElementById('food-auth-cta');
      if (authCta) {
        authCta.textContent = btn.getAttribute('data-food-seg') === 'register' ? 'Create Account' : 'Sign In';
      }
    });
  });

  document.querySelectorAll('[data-food-cat]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const row = chip.closest('.food-cat-row');
      if (!row) return;
      row.querySelectorAll('[data-food-cat]').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
    });
  });

  const qtyDisplay = document.getElementById('food-demo-qty');
  const addCartBtn = document.getElementById('food-add-cart-btn');
  if (qtyDisplay) {
    let qty = 1;
    document.querySelectorAll('[data-food-qty-step]').forEach((stepBtn) => {
      stepBtn.addEventListener('click', () => {
        const delta = Number(stepBtn.getAttribute('data-food-qty-step')) || 0;
        qty = Math.max(1, Math.min(9, qty + delta));
        qtyDisplay.textContent = String(qty);
      });
    });

    if (addCartBtn) {
      addCartBtn.addEventListener('click', () => {
        addCartBtn.textContent = `Added (${qty}) to Cart`;
      });
    }
  }
}

/* --------------------------------------------------------------------------
   12. E-Commerce Demo Browser Interactive Controls
   -------------------------------------------------------------------------- */
function initEcomDemoInteractions() {
  document.querySelectorAll('[data-ecom-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const parent = chip.parentElement;
      if (!parent) return;
      parent.querySelectorAll('[data-ecom-filter]').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
    });
  });

  document.querySelectorAll('[data-ecom-size]').forEach((sizeBtn) => {
    sizeBtn.addEventListener('click', () => {
      const parent = sizeBtn.parentElement;
      if (!parent) return;
      parent.querySelectorAll('[data-ecom-size]').forEach((b) => b.classList.remove('is-active'));
      sizeBtn.classList.add('is-active');
    });
  });

  const ecomAddBtn = document.getElementById('ecom-add-btn');
  if (ecomAddBtn) {
    ecomAddBtn.addEventListener('click', () => {
      ecomAddBtn.textContent = 'Added to Bag';
    });
  }

  const ecomCartQty = document.getElementById('ecom-cart-qty');
  const ecomSubtotal = document.getElementById('ecom-cart-subtotal');
  if (ecomCartQty && ecomSubtotal) {
    let count = 1;
    document.querySelectorAll('[data-ecom-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const step = Number(btn.getAttribute('data-ecom-qty')) || 0;
        count = Math.max(1, Math.min(9, count + step));
        ecomCartQty.textContent = String(count);
        ecomSubtotal.textContent = `$${count * 148 + 85}.00`;
      });
    });
  }

  document.querySelectorAll('[data-ecom-pay]').forEach((payBtn) => {
    payBtn.addEventListener('click', () => {
      const box = payBtn.closest('.store-card');
      if (!box) return;
      box.querySelectorAll('[data-ecom-pay]').forEach((b) => b.classList.remove('is-active'));
      payBtn.classList.add('is-active');
    });
  });
}
