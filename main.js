/* ==========================================================================
   DEXOR AGENCY - INTERACTIVE LOGIC & ANIMATIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initGlowSpotlight();
  initMagneticButtons();
  initCanvasParticles();
  initLaptopCarousel();
  initScrollReveal();
  initStatsCounter();
  initTestimonialSlider();
  initContactForm();
  initHeaderScroll();
  initMobileMenu();
});

/**
 * Custom Cursor Logic with Inertia
 */
function initCustomCursor() {
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('customCursorFollower');
  
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Set immediate position for core dot
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });

  // Animating the follower with interpolation (inertia)
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;
    
    requestAnimationFrame(animateFollower);
  }
  requestAnimationFrame(animateFollower);

  // Show/Hide cursor
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
  });

  // Hover triggers on interactive items
  const hoverElements = document.querySelectorAll('a, button, input, select, textarea, .service-card, .project-card, .menu-toggle');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });
}

/**
 * Custom Spotlight Tracker
 */
function initGlowSpotlight() {
  const glow = document.getElementById('cursorGlow');
  const serviceCards = document.querySelectorAll('.service-card');
  
  document.addEventListener('mousemove', (e) => {
    if (glow) {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }
    
    // Feed mouse coordinates to service cards for radial border highlights
    serviceCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/**
 * Interactive Magnetic Buttons
 */
function initMagneticButtons() {
  const magnets = document.querySelectorAll('.magnetic');
  
  magnets.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Pull button slightly toward mouse
      btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      // Return to center
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

/**
 * Canvas Floating Particles (Hero Background)
 */
function initCanvasParticles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  
  const particles = [];
  const particleCount = 60;
  
  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139, 92, 246, ${this.alpha})`;
      ctx.fill();
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      // Boundary check
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
  }
  
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist/120) * 0.08})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

/**
 * Laptop Screenshot Carousel
 */
function initLaptopCarousel() {
  const screens = document.querySelectorAll('.laptop-screen-content');
  if (screens.length === 0) return;
  
  let currentIdx = 0;
  
  setInterval(() => {
    screens[currentIdx].classList.remove('active');
    currentIdx = (currentIdx + 1) % screens.length;
    screens[currentIdx].classList.add('active');
  }, 3500);
}

/**
 * Scroll Reveal Intersections & Connected Timeline drawing
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-fade, .reveal-fade-up');
  const path = document.getElementById('timelineProgressPath');
  const processSection = document.getElementById('process');
  const timelineSteps = document.querySelectorAll('.timeline-step');
  
  // 1. Reveal Animation Intersection
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  revealElements.forEach(el => observer.observe(el));
  
  // 2. Timeline connected line scroll path animation
  if (path && processSection && timelineSteps.length > 0) {
    const handleScroll = () => {
      const rect = processSection.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      // Calculate scroll progress percentage through the process section
      const totalDist = rect.height + viewHeight;
      const currentScroll = viewHeight - rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalDist));
      
      // Update connected line stroke offset
      const length = 1000; // matching stroke-dasharray
      path.style.strokeDashoffset = length - (progress * length);
      
      // Activate step markers sequentially based on scroll progress
      timelineSteps.forEach((step, idx) => {
        const triggerPoint = (idx + 1) / (timelineSteps.length + 1);
        if (progress > triggerPoint) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
  }
  
  // 3. Scroll spy navigation active state (only active on the main dark homepage)
  const isHomepage = document.getElementById('hero') && !document.body.classList.contains('light-theme');
  if (isHomepage) {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 250;
      
      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    };
    window.addEventListener('scroll', handleScrollSpy);
  }
}

/**
 * Statistics Count-Up Animation
 */
function initStatsCounter() {
  const counters = document.querySelectorAll('.counter');
  if (counters.length === 0) return;
  
  const speed = 200; // Counter velocity modifier
  
  const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const increment = target / speed;
    
    const updateCount = () => {
      count += increment;
      if (count < target) {
        counter.textContent = Math.ceil(count);
        setTimeout(updateCount, 1);
      } else {
        counter.textContent = target;
      }
    };
    updateCount();
  };
  
  const statsSection = document.getElementById('why');
  if (statsSection) {
    let triggered = false;
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !triggered) {
          triggered = true;
          counters.forEach(c => animateCounter(c));
        }
      });
    }, { threshold: 0.2 });
    
    statsObserver.observe(statsSection);
  }
}

/**
 * Testimonial Slider Controls
 */
function initTestimonialSlider() {
  const slider = document.getElementById('testimonialSlider');
  const track = document.getElementById('testimonialTrack');
  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  
  if (!slider || !track || cards.length === 0 || !prevBtn || !nextBtn) return;
  
  let currentSlide = 0;
  
  const updateSlide = () => {
    const width = slider.offsetWidth;
    track.style.transform = `translateX(-${currentSlide * width}px)`;
  };
  
  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % cards.length;
    updateSlide();
  });
  
  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + cards.length) % cards.length;
    updateSlide();
  });
  
  window.addEventListener('resize', updateSlide);
}

/**
 * Header Scroll Transition
 */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  
  const checkScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', checkScroll);
  checkScroll();
}

/**
 * Mobile Hamburger Menu Toggle
 */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  const links = document.querySelectorAll('.mobile-nav-link, #mobBtnContact');

  if (!toggle || !menu) return;

  const toggleMenu = () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  };

  toggle.addEventListener('click', toggleMenu);

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });
}

/**
 * Contact Form Validation & Submission Handler
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('formName');
  const emailInput = document.getElementById('formEmail');
  const serviceInput = document.getElementById('formService');
  const messageInput = document.getElementById('formMessage');
  
  const submitBtn = document.getElementById('btnSubmitForm');
  const btnText = document.getElementById('submitBtnText');
  const spinner = document.getElementById('formSpinner');
  const successOverlay = document.getElementById('formSuccess');

  const clearError = (inputEl) => {
    const parent = inputEl.closest('.form-group');
    if (parent) parent.classList.remove('has-error');
  };

  [nameInput, emailInput, serviceInput, messageInput].forEach(input => {
    if (input) {
      input.addEventListener('input', () => clearError(input));
    }
  });

  const validateInput = (inputEl) => {
    if (!inputEl) return true;
    const parent = inputEl.closest('.form-group');
    let isValid = true;

    if (inputEl.required && !inputEl.value.trim()) {
      isValid = false;
    }

    if (inputEl.type === 'email' && inputEl.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(inputEl.value)) {
        isValid = false;
      }
    }

    if (!isValid && parent) {
      parent.classList.add('has-error');
    }

    return isValid;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateInput(nameInput);
    const isEmailValid = validateInput(emailInput);
    const isServiceValid = validateInput(serviceInput);
    const isMessageValid = validateInput(messageInput);

    if (!isNameValid || !isEmailValid || !isServiceValid || !isMessageValid) return;

    submitBtn.disabled = true;
    spinner.style.display = 'inline-block';
    
    // Simulate network submission delay (1.5 seconds)
    setTimeout(() => {
      spinner.style.display = 'none';
      successOverlay.classList.add('active');
      form.reset();
      
      setTimeout(() => {
        successOverlay.classList.remove('active');
        submitBtn.disabled = false;
      }, 4000);
      
    }, 1500);
  });
}
