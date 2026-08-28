document.addEventListener('DOMContentLoaded', () => {

  // 1. Sticky Navigation Header Transition
  const header = document.getElementById('main-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    });
  }

  // 2. Hero Headline Text Carousel (Only if present)
  const headlines = document.querySelectorAll('.hero-headline');
  if (headlines.length > 0) {
    let currentIndex = 0;
    setInterval(() => {
      headlines[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % headlines.length;
      headlines[currentIndex].classList.add('active');
    }, 3500);
  }

  // 3. Fullscreen Menu Overlay Drawer Toggle
  const menuDrawer = document.getElementById('menu-drawer');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');

  if (menuOpenBtn && menuDrawer) {
    menuOpenBtn.addEventListener('click', () => {
      menuDrawer.classList.add('open');
    });
  }

  if (menuCloseBtn && menuDrawer) {
    menuCloseBtn.addEventListener('click', () => {
      menuDrawer.classList.remove('open');
    });
  }

  const menuLinks = document.querySelectorAll('.menu-link, .menu-sub-link');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (menuDrawer) menuDrawer.classList.remove('open');
    });
  });

  // 4. Scroll Reveal Trigger using IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal-fade-in, .reveal-slide-up');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // 5. Interactive Yolk Scale Data and Events (Homepage & Eggs Page)
  const yolkScaleNodes = document.querySelectorAll('.scale-node-wrapper');
  const yolkColorTarget = document.getElementById('yolk-color-target');
  const yolkDescTitle = document.getElementById('yolk-desc-title');
  const yolkDescText = document.getElementById('yolk-desc-text');

  if (yolkScaleNodes.length > 0 && yolkColorTarget && yolkDescTitle && yolkDescText) {
    const yolkData = {
      '4': {
        color: '#ffe875',
        title: 'Factory Caged Yolks',
        desc: 'Pale yellow, fragile yolks from hens kept in tightly packed wire cages, denied all natural movement.'
      },
      '6': {
        color: '#ffd84d',
        title: 'Standard Barn Yolks',
        desc: 'Dull yellow yolks from cage-free hens living indoors in crowded pens under high stress.'
      },
      '7': {
        color: '#ffc926',
        title: 'Grain-Fed Free Range',
        desc: 'Average yellow yolk color typical of hens fed standard commercial grain diets.'
      },
      '8': {
        color: '#ffb600',
        title: 'Foraging Range Yolks',
        desc: 'Golden-yellow yolk showing limited outdoor pasture foraging of grasses.'
      },
      '9': {
        color: '#ffa300',
        title: 'Pasture-Raised Standard',
        desc: 'Rich golden yolk from healthy flocks enjoying fresh air and sunshine.'
      },
      '10': {
        color: '#ff8b00',
        title: 'Organic Feed Yolks',
        desc: 'Deep golden-orange yolk representing sustainable organic diets and grass foraging.'
      },
      '11': {
        color: '#ff7200',
        title: 'Yellow Carton Yolks',
        desc: 'Vibrant rich orange yolk, indicating pasture-raised premium quality, herbal diets, and humane care.'
      },
      '13': {
        color: '#ff5400',
        title: 'Blue Carton Yolks',
        desc: 'Stunning rich amber-orange yolk, our flagship heritage breed quality hallmark.'
      }
    };

    yolkScaleNodes.forEach(node => {
      node.addEventListener('click', () => {
        yolkScaleNodes.forEach(n => n.classList.remove('active'));
        node.classList.add('active');
        
        const val = node.getAttribute('data-val');
        const data = yolkData[val];
        
        if (data) {
          yolkColorTarget.setAttribute('fill', data.color);
          yolkDescTitle.textContent = data.title;
          yolkDescText.textContent = data.desc;
        }
      });
    });
  }

  // 6. Interactive FAQ Accordion Trigger
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length > 0) {
    faqItems.forEach(item => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      if (trigger && panel) {
        trigger.addEventListener('click', () => {
          const isActive = item.classList.contains('active');
          const siblingItems = item.parentElement.querySelectorAll('.faq-item');
          siblingItems.forEach(sibling => {
            if (sibling !== item) {
              sibling.classList.remove('active');
              const siblingPanel = sibling.querySelector('.faq-panel');
              if (siblingPanel) siblingPanel.style.maxHeight = null;
            }
          });
          
          if (!isActive) {
            item.classList.add('active');
            panel.style.maxHeight = panel.scrollHeight + 'px';
          } else {
            item.classList.remove('active');
            panel.style.maxHeight = null;
          }
        });
      }
    });
  }

  // 7. Animated Number Counter for Nutrition Metrics
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const endValue = parseFloat(target.getAttribute('data-count'));
          const isFloat = target.getAttribute('data-float') === 'true';
          const prefix = target.getAttribute('data-prefix') || '';
          const suffix = target.getAttribute('data-suffix') || '';
          let startValue = 0;
          const duration = 2000;
          const stepTime = 30;
          const steps = duration / stepTime;
          const increment = endValue / steps;

          const timer = setInterval(() => {
            startValue += increment;
            if (startValue >= endValue) {
              startValue = endValue;
              clearInterval(timer);
            }
            target.textContent = prefix + (isFloat ? startValue.toFixed(1) : Math.floor(startValue)) + suffix;
          }, stepTime);

          counterObserver.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  // 8. Blog Filtering Handler
  const filterChips = document.querySelectorAll('.filter-btn-chip');
  const blogCards = document.querySelectorAll('.blog-card-item');

  if (filterChips.length > 0 && blogCards.length > 0) {
    filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');

        const filter = chip.getAttribute('data-filter');
        blogCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 9. Farmer Application Form Interactive Feedback
  const farmerForm = document.getElementById('farmer-app-form');
  if (farmerForm) {
    farmerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = farmerForm.querySelector('.form-submit-btn');
      if (submitBtn) {
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Submitting Application...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
          submitBtn.textContent = 'Application Received! We will call you soon.';
          submitBtn.style.backgroundColor = 'var(--organic-green)';
          submitBtn.style.color = '#fff';
          farmerForm.reset();
        }, 1500);
      }
    });
  }

});
