class GenshinLanding {
    constructor() {
      this.init();
    }
  
    init() {
      this.setupEventListeners();
      this.handleScroll();
      this.animateOnScroll();
      this.setupMobileMenu();
    }
  
    setupEventListeners() {
      // Scroll events
      window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16));
      
      // Resize events
      window.addEventListener('resize', this.throttle(this.handleResize.bind(this), 250));
      
      // Load event
      window.addEventListener('load', this.onPageLoad.bind(this));
  
      // Smooth scroll for navigation links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', this.smoothScroll.bind(this));
      });
    }
  
    handleScroll() {
      const scrollY = window.scrollY;
      const header = document.querySelector('.header');
      
      // Header background on scroll
      if (scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
  
      // Parallax effect for hero
      const hero = document.querySelector('.hero__background');
      if (hero) {
        const scrolled = scrollY * 0.5;
        hero.style.transform = `translateY(${scrolled}px)`;
      }
  
      // Update active navigation
      this.updateActiveNav();
    }
  
    updateActiveNav() {
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('.header__menu-link');
      
      let currentSection = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          currentSection = section.getAttribute('id');
        }
      });
  
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });
    }
  
    animateOnScroll() {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };
  
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);
  
      // Observe elements for animation
      const animatedElements = document.querySelectorAll(
        '.character-card, .feature, .hero__content, .characters__title, .features__title, .download__title'
      );
  
      animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
      });
    }
  
    setupMobileMenu() {
      const toggle = document.querySelector('.header__toggle');
      const menu = document.querySelector('.header__menu');
      const menuLinks = document.querySelectorAll('.header__menu-link');
  
      if (toggle && menu) {
        toggle.addEventListener('click', () => {
          toggle.classList.toggle('is-active');
          menu.classList.toggle('is-active');
          document.body.classList.toggle('menu-open');
        });
  
        // Close menu when clicking on a link
        menuLinks.forEach(link => {
          link.addEventListener('click', () => {
            toggle.classList.remove('is-active');
            menu.classList.remove('is-active');
            document.body.classList.remove('menu-open');
          });
        });
  
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
          if (!e.target.closest('.header__nav')) {
            toggle.classList.remove('is-active');
            menu.classList.remove('is-active');
            document.body.classList.remove('menu-open');
          }
        });
      }
    }
  
    smoothScroll(e) {
      const href = e.target.getAttribute('href');
      
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    }
  
    handleResize() {
      // Handle any resize-specific logic
      const width = window.innerWidth;
      
      if (width >= 768) {
        // Reset mobile menu on desktop
        const toggle = document.querySelector('.header__toggle');
        const menu = document.querySelector('.header__menu');
        
        if (toggle && menu) {
          toggle.classList.remove('is-active');
          menu.classList.remove('is-active');
          document.body.classList.remove('menu-open');
        }
      }
    }
  
    onPageLoad() {
      // Add loaded class to body
      document.body.classList.add('loaded');
      
      // Initialize any components that need the page to be fully loaded
      this.initializeComponents();
    }
  
    initializeComponents() {
      // Character cards hover effect
      this.setupCharacterCards();
      
      // Download button tracking
      this.setupDownloadTracking();
      
      // Form handling (if any)
      this.setupForms();
    }
  
    setupCharacterCards() {
      const cards = document.querySelectorAll('.character-card');
      
      cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
          card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }
  
    setupDownloadTracking() {
      const downloadButtons = document.querySelectorAll('.download__button, .download__platform');
      
      downloadButtons.forEach(button => {
        button.addEventListener('click', (e) => {
          // Add analytics tracking here
          console.log('Download clicked:', e.target.textContent);
          
          // Add loading state
          button.classList.add('loading');
          
          setTimeout(() => {
            button.classList.remove('loading');
          }, 2000);
        });
      });
    }
  
    setupForms() {
      const forms = document.querySelectorAll('form');
      
      forms.forEach(form => {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleFormSubmission(form);
        });
      });
    }
  
    handleFormSubmission(form) {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      
      // Add form validation
      if (this.validateForm(form)) {
        // Submit form
        console.log('Form submitted:', data);
        
        // Show success message
        this.showNotification('Formulário enviado com sucesso!', 'success');
      }
    }
  
    validateForm(form) {
      const inputs = form.querySelectorAll('input[required], textarea[required]');
      let isValid = true;
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.classList.add('error');
          isValid = false;
        } else {
          input.classList.remove('error');
        }
      });
      
      return isValid;
    }
  
    showNotification(message, type = 'info') {
      const notification = document.createElement('div');
      notification.className = `notification notification--${type}`;
      notification.textContent = message;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.classList.add('show');
      }, 100);
      
      setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 300);
      }, 3000);
    }
  
    // Utility functions
    throttle(func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    }
  
    debounce(func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    }
  }
  
  // Initialize the landing page
  document.addEventListener('DOMContentLoaded', () => {
    new GenshinLanding();
  });
  
  // Service Worker registration (for PWA)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    });
  }  