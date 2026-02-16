/* ================================================
   DUSO ECOM THEME - MAIN JAVASCRIPT
   Shopify Online Store 2.0
   ================================================ */

(function() {
  'use strict';

  // DOM Ready
  document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSmoothScroll();
    initScrollToTop();
    initCounterAnimation();
    initIntersectionObserver();
    initServicesTabs();
    initMarquee();
  });

  // ==========================================
  // Mobile Menu
  // ==========================================
  function initMobileMenu() {
    const toggle = document.querySelector('.header__mobile-toggle');
    const nav = document.querySelector('.header__nav');
    
    if (!toggle || !nav) return;
    
    toggle.addEventListener('click', function() {
      nav.classList.toggle('active');
      this.classList.toggle('active');
      
      const icon = this.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }

  // ==========================================
  // Smooth Scroll
  // ==========================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ==========================================
  // Scroll to Top
  // ==========================================
  function initScrollToTop() {
    const button = document.querySelector('.scroll-to-top');
    if (!button) return;
    
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 500) {
        button.classList.add('visible');
      } else {
        button.classList.remove('visible');
      }
    });
    
    button.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // Counter Animation
  // ==========================================
  function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');
    
    counters.forEach(function(counter) {
      const updateCount = function() {
        const target = parseInt(counter.getAttribute('data-counter'));
        const suffix = counter.getAttribute('data-suffix') || '';
        const prefix = counter.getAttribute('data-prefix') || '';
        const duration = 2000;
        const steps = 60;
        const stepDuration = duration / steps;
        const increment = target / steps;
        let current = 0;
        
        const timer = setInterval(function() {
          current += increment;
          if (current >= target) {
            counter.textContent = prefix + formatNumber(target) + suffix;
            clearInterval(timer);
          } else {
            counter.textContent = prefix + formatNumber(Math.floor(current)) + suffix;
          }
        }, stepDuration);
      };
      
      // Observe when counter comes into view
      const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            updateCount();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      
      observer.observe(counter);
    });
  }

  // ==========================================
  // Format Number
  // ==========================================
  function formatNumber(num) {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + 'B';
    }
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
  }

  // ==========================================
  // Intersection Observer for Animations
  // ==========================================
  function initIntersectionObserver() {
    const elements = document.querySelectorAll('[data-aos]');
    
    if (!elements.length) return;
    
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(function(element) {
      observer.observe(element);
    });
  }

  // ==========================================
  // Services Tabs
  // ==========================================
  function initServicesTabs() {
    const tabs = document.querySelectorAll('.services-tab');
    const contents = document.querySelectorAll('.service-content');
    
    if (!tabs.length || !contents.length) return;
    
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        // Remove active class from all tabs
        tabs.forEach(function(t) {
          t.classList.remove('active');
        });
        
        // Add active class to clicked tab
        this.classList.add('active');
        
        // Get target content
        const target = this.getAttribute('data-tab');
        
        // Hide all contents
        contents.forEach(function(content) {
          content.style.display = 'none';
        });
        
        // Show target content
        const targetContent = document.querySelector('[data-content="' + target + '"]');
        if (targetContent) {
          targetContent.style.display = 'grid';
        }
      });
    });
    
    // Show first tab content by default
    if (contents[0]) {
      contents[0].style.display = 'grid';
    }
  }

  // ==========================================
  // Marquee
  // ==========================================
  function initMarquee() {
    const marquees = document.querySelectorAll('.marquee__track, .clients-carousel__track, .trust-marquee__track');
    
    marquees.forEach(function(marquee) {
      // Clone content for seamless loop
      const content = marquee.querySelector('.marquee__content, .clients-carousel__content, .trust-marquee__content');
      if (content) {
        const clone = content.cloneNode(true);
        marquee.appendChild(clone);
      }
    });
  }

  // ==========================================
  // Sticky Header
  // ==========================================
  let lastScrollTop = 0;
  const header = document.querySelector('.header');
  
  if (header) {
    window.addEventListener('scroll', function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > lastScrollTop && scrollTop > 100) {
        header.style.transform = 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }
      
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, { passive: true });
  }

  // ==========================================
  // Lazy Load Images
  // ==========================================
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });
    
    lazyImages.forEach(function(img) {
      imageObserver.observe(img);
    });
  }

  // ==========================================
  // Form Validation
  // ==========================================
  window.validateForm = function(form) {
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;
    
    inputs.forEach(function(input) {
      if (!input.value.trim()) {
        isValid = false;
        input.classList.add('error');
      } else {
        input.classList.remove('error');
      }
      
      // Email validation
      if (input.type === 'email' && input.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
          isValid = false;
          input.classList.add('error');
        }
      }
    });
    
    return isValid;
  };

  // ==========================================
  // Accessibility: Focus Trap for Modals
  // ==========================================
  window.trapFocus = function(element) {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', function(e) {
      if (e.key !== 'Tab') return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          lastFocusable.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          firstFocusable.focus();
          e.preventDefault();
        }
      }
    });
    
    firstFocusable.focus();
  };

})();
