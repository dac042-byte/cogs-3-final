(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initSmoothScroll();
    initWorkItemReveal();
    removeLoadingState();
  });

  function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const header = document.querySelector('.site-header');
        const headerHeight = header ? header.offsetHeight : 0;

        const targetPosition =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          headerHeight -
          20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      });
    });
  }

  /* Work item reveal (IntersectionObserver) */
  function initWorkItemReveal() {
    const workItems = document.querySelectorAll('.work-item');

    if (!workItems.length) return;

    if ('IntersectionObserver' in window) {
      const observerOptions = {
        threshold: 0.15
      };

      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.aosDelay || 0;
            setTimeout(function () {
              entry.target.classList.add('revealed');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      workItems.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      workItems.forEach(function (item) {
        item.classList.add('revealed');
      });
    }
  }

  function removeLoadingState() {
    document.body.classList.remove('loading');
  }

  function debounce(func, wait) {
    let timeout;
    return function () {
      const context = this;
      const args = arguments;
      clearTimeout(timeout);
      timeout = setTimeout(function () {
        func.apply(context, args);
      }, wait);
    };
  }

  function throttle(func, limit) {
    let inThrottle;
    return function () {
      const context = this;
      const args = arguments;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(function () {
          inThrottle = false;
        }, limit);
      }
    };
  }

})();