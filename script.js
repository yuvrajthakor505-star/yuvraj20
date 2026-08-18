/**
 * NICK'S SALON MAKEUP STUDIO & ACADEMY
 * Ultra-Premium Interactive Script
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. Header Scroll State & Scroll Progress Bar
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress-bar');
  const backToTopBtn = document.querySelector('.back-to-top');

  function handleWindowScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;

    // Progress Bar
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, scrollPercentage))}%`;
    }

    // Header Blur & Border State
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Back to Top Button
    if (backToTopBtn) {
      if (scrollTop > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Update active nav link on scroll
    updateActiveNavLink(scrollTop);
  }

  window.addEventListener('scroll', handleWindowScroll, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     2. Active Nav Link Tracking
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function updateActiveNavLink(scrollPos) {
    const offset = 140;
    sections.forEach(section => {
      const top = section.offsetTop - offset;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  /* ==========================================================================
     3. Mobile Drawer Navigation
     ========================================================================== */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const drawerBackdrop = document.querySelector('.drawer-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu(forceClose = false) {
    if (!menuToggle || !mobileDrawer) return;
    const isOpen = forceClose ? true : mobileDrawer.classList.contains('open');

    if (isOpen) {
      menuToggle.classList.remove('active');
      mobileDrawer.classList.remove('open');
      if (drawerBackdrop) drawerBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      menuToggle.classList.add('active');
      mobileDrawer.classList.add('open');
      if (drawerBackdrop) drawerBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => toggleMobileMenu());
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => toggleMobileMenu(true));
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMobileMenu(true);
      closeLightboxModal();
    }
  });

  /* ==========================================================================
     4. Floating Champagne Gold Particles Canvas
     ========================================================================== */
  const canvas = document.getElementById('heroParticlesCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    function resizeCanvas() {
      if (!canvas) return;
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
      initParticles();
    }

    function initParticles() {
      particles = [];
      const particleCount = Math.floor((canvas.width * canvas.height) / 25000);
      const colors = ['rgba(212, 175, 55, ', 'rgba(231, 201, 105, ', 'rgba(207, 163, 154, '];

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.6 + 0.4,
          colorPrefix: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.5 + 0.1,
          speedY: -(Math.random() * 0.35 + 0.1),
          speedX: (Math.random() - 0.5) * 0.25,
          pulse: Math.random() * 0.02 + 0.005,
          pulseDir: 1
        });
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;

        // Alpha pulse
        p.alpha += p.pulse * p.pulseDir;
        if (p.alpha > 0.65 || p.alpha < 0.1) {
          p.pulseDir *= -1;
        }

        // Reset when out of bounds
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.colorPrefix}${Math.max(0, p.alpha)})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animateParticles();
  }

  /* ==========================================================================
     5. Signature Services Filter Tabs
     ========================================================================== */
  const serviceTabBtns = document.querySelectorAll('.service-tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  serviceTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      serviceTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCategory = btn.getAttribute('data-service-category');

      serviceCards.forEach(card => {
        const cardCat = card.getAttribute('data-service-category');
        if (targetCategory === 'all' || cardCat === targetCategory) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  /* ==========================================================================
     6. Before & After Interactive Slider
     ========================================================================== */
  const baContainer = document.querySelector('.ba-slider-container');
  const baAfterLayer = document.querySelector('.ba-after');
  const baHandle = document.querySelector('.ba-handle');
  const baTabBtns = document.querySelectorAll('.ba-tab-btn');

  // Transformation Data Sets
  const transformations = {
    color: {
      before: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=900&auto=format&fit=crop',
      after: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=900&auto=format&fit=crop',
      beforeLabel: 'Before: Dull Tone',
      afterLabel: 'After: Golden Balayage'
    },
    bridal: {
      before: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=900&auto=format&fit=crop',
      after: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=900&auto=format&fit=crop',
      beforeLabel: 'Before: Base Look',
      afterLabel: 'After: Royal Bridal Glam'
    },
    keratin: {
      before: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=900&auto=format&fit=crop',
      after: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=900&auto=format&fit=crop',
      beforeLabel: 'Before: Frizzy Texture',
      afterLabel: 'After: Mirror Keratin Shine'
    }
  };

  if (baTabBtns.length > 0 && baContainer) {
    baTabBtns.forEach(tab => {
      tab.addEventListener('click', () => {
        baTabBtns.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const key = tab.getAttribute('data-ba-target');
        const data = transformations[key];
        if (data) {
          const beforeImg = baContainer.querySelector('.ba-before img');
          const afterImg = baContainer.querySelector('.ba-after img');
          const beforeBadge = baContainer.querySelector('.ba-badge-before');
          const afterBadge = baContainer.querySelector('.ba-badge-after');

          if (beforeImg) beforeImg.src = data.before;
          if (afterImg) afterImg.src = data.after;
          if (beforeBadge) beforeBadge.textContent = data.beforeLabel;
          if (afterBadge) afterBadge.textContent = data.afterLabel;

          // Reset handle to center
          setBaPosition(50);
        }
      });
    });
  }

  let isDraggingBa = false;

  function setBaPosition(percent) {
    if (!baAfterLayer || !baHandle) return;
    const clamped = Math.max(0, Math.min(100, percent));
    baAfterLayer.style.width = `${clamped}%`;
    baHandle.style.left = `${clamped}%`;
  }

  function handleBaMove(e) {
    if (!isDraggingBa || !baContainer) return;
    const rect = baContainer.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const offsetX = clientX - rect.left;
    const percent = (offsetX / rect.width) * 100;
    setBaPosition(percent);
  }

  if (baContainer) {
    baContainer.addEventListener('mousedown', (e) => {
      isDraggingBa = true;
      handleBaMove(e);
    });

    window.addEventListener('mouseup', () => {
      isDraggingBa = false;
    });

    window.addEventListener('mousemove', handleBaMove);

    baContainer.addEventListener('touchstart', (e) => {
      isDraggingBa = true;
      handleBaMove(e);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDraggingBa = false;
    });

    window.addEventListener('touchmove', handleBaMove, { passive: true });
  }

  /* ==========================================================================
     7. Multi-Category Gallery Filtering
     ========================================================================== */
  const galleryNavBtns = document.querySelectorAll('.gallery-nav-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryNavBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCategory = btn.getAttribute('data-gallery-filter');

      galleryItems.forEach(item => {
        const itemCat = item.getAttribute('data-gallery-category');
        if (targetCategory === 'all' || itemCat === targetCategory) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  /* ==========================================================================
     8. Premium Lightbox Modal
     ========================================================================== */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxSubtitle = document.getElementById('lightboxSubtitle');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryElements = [];
  let currentLightboxIndex = 0;

  function openLightbox(elements, index) {
    if (!lightboxModal || !lightboxImg) return;
    currentGalleryElements = Array.from(elements).filter(el => el.offsetParent !== null); // visible only
    currentLightboxIndex = index;
    updateLightboxContent();
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function updateLightboxContent() {
    if (!currentGalleryElements.length) return;
    const currentEl = currentGalleryElements[currentLightboxIndex];
    if (!currentEl) return;

    const img = currentEl.querySelector('img');
    const title = currentEl.getAttribute('data-title') || (currentEl.querySelector('.gallery-item-title, .color-card-name, .makeup-title, .style-card-title') ? currentEl.querySelector('.gallery-item-title, .color-card-name, .makeup-title, .style-card-title').textContent : "Nick's Masterpiece");
    const category = currentEl.getAttribute('data-category') || (currentEl.querySelector('.gallery-item-cat, .color-card-badge, .makeup-tag, .style-card-meta') ? currentEl.querySelector('.gallery-item-cat, .color-card-badge, .makeup-tag, .style-card-meta').textContent : "Salon Artistry");

    if (img && lightboxImg) {
      lightboxImg.src = img.getAttribute('data-highres') || img.src;
      lightboxImg.alt = title;
    }
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxSubtitle) lightboxSubtitle.textContent = category;
  }

  function closeLightboxModal() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightboxModal);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightboxModal();
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      currentLightboxIndex = (currentLightboxIndex - 1 + currentGalleryElements.length) % currentGalleryElements.length;
      updateLightboxContent();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      currentLightboxIndex = (currentLightboxIndex + 1) % currentGalleryElements.length;
      updateLightboxContent();
    });
  }

  // Bind clickable images for lightbox
  const clickableItems = document.querySelectorAll('.gallery-item, .color-card, .makeup-card, .style-card');
  clickableItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      const parentContainer = item.closest('.gallery-grid, .color-masonry-grid, .makeup-cards-row, .style-editorial-grid');
      const siblings = parentContainer ? parentContainer.querySelectorAll('.gallery-item, .color-card, .makeup-card, .style-card') : clickableItems;
      const siblingArr = Array.from(siblings);
      const clickedIdx = siblingArr.indexOf(item);
      openLightbox(siblings, clickedIdx >= 0 ? clickedIdx : 0);
    });
  });

  /* ==========================================================================
     9. Testimonials Carousel
     ========================================================================== */
  const testimonialTrack = document.querySelector('.testimonial-track');
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const testPrevBtn = document.getElementById('testPrev');
  const testNextBtn = document.getElementById('testNext');
  const testDotsContainer = document.getElementById('testDots');

  let currentTestimonial = 0;
  const totalTestimonials = testimonialCards.length;
  let testimonialAutoSlideTimer = null;

  // Create dot indicators
  if (testDotsContainer && totalTestimonials > 0) {
    testDotsContainer.innerHTML = '';
    for (let i = 0; i < totalTestimonials; i++) {
      const dot = document.createElement('button');
      dot.className = `test-dot ${i === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => {
        goToTestimonial(i);
      });
      testDotsContainer.appendChild(dot);
    }
  }

  function updateTestimonials() {
    if (!testimonialTrack) return;
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;

    const dots = document.querySelectorAll('.test-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentTestimonial);
    });
  }

  function goToTestimonial(index) {
    currentTestimonial = (index + totalTestimonials) % totalTestimonials;
    updateTestimonials();
    resetTestimonialTimer();
  }

  function nextTestimonial() {
    goToTestimonial(currentTestimonial + 1);
  }

  function prevTestimonial() {
    goToTestimonial(currentTestimonial - 1);
  }

  if (testNextBtn) testNextBtn.addEventListener('click', nextTestimonial);
  if (testPrevBtn) testPrevBtn.addEventListener('click', prevTestimonial);

  function startTestimonialTimer() {
    if (totalTestimonials <= 1) return;
    testimonialAutoSlideTimer = setInterval(nextTestimonial, 5000);
  }

  function resetTestimonialTimer() {
    clearInterval(testimonialAutoSlideTimer);
    startTestimonialTimer();
  }

  // Pause on hover
  const testWrap = document.querySelector('.testimonials-slider-wrap');
  if (testWrap) {
    testWrap.addEventListener('mouseenter', () => clearInterval(testimonialAutoSlideTimer));
    testWrap.addEventListener('mouseleave', startTestimonialTimer);
  }

  startTestimonialTimer();

  /* ==========================================================================
     10. Pricing Table Category Filter
     ========================================================================== */
  const priceFilterBtns = document.querySelectorAll('.pricing-filter-btn');
  const priceCategoryBlocks = document.querySelectorAll('.pricing-category-block');

  priceFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      priceFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.getAttribute('data-price-filter');

      priceCategoryBlocks.forEach(block => {
        const cat = block.getAttribute('data-price-category');
        if (target === 'all' || cat === target) {
          block.style.display = 'block';
        } else {
          block.style.display = 'none';
        }
      });
    });
  });

  /* ==========================================================================
     11. Intersection Observer Scroll Reveal Animations
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    revealElements.forEach(el => el.classList.add('active'));
  }

  /* ==========================================================================
     12. General Contact Inquiry Form Handling
     ========================================================================== */
  const contactForm = document.getElementById('salonInquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Inquiry...';
      }

      // Simulate instantaneous client-side handling
      setTimeout(() => {
        if (formFeedback) {
          formFeedback.style.display = 'block';
          formFeedback.textContent = 'Thank you. Your message has been received. Our salon concierges will attend to your inquiry shortly.';
        }
        contactForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
      }, 700);
    });
  }

  /* ==========================================================================
     13. Image Fallback Handling
     ========================================================================== */
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      // Fallback to high quality beauty portrait if any remote asset fails
      if (!this.getAttribute('data-has-failed')) {
        this.setAttribute('data-has-failed', 'true');
        this.src = 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=900&auto=format&fit=crop';
      }
    });
  });

});
