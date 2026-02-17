/* DUSO ECOM - Theme JavaScript */
(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu
    const toggle = document.querySelector('.header__mobile-toggle');
    const nav = document.querySelector('.header__nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        const icon = this.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
          window.scrollTo({
            top: target.offsetTop - headerHeight,
            behavior: 'smooth'
          });
        }
      });
    });

    // Services Tabs
    const tabs = document.querySelectorAll('.services-tab');
    const contents = document.querySelectorAll('.service-content');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        const target = document.querySelector('[data-content="' + this.dataset.tab + '"]');
        if (target) target.classList.add('active');
      });
    });

    // Counter Animation
    const counters = document.querySelectorAll('[data-counter]');
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.dataset.counter);
          let current = 0;
          const increment = target / 60;
          const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
              counter.textContent = target;
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(current);
            }
          }, 30);
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
  });
})();
