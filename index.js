document.addEventListener('DOMContentLoaded', () => {

  // 1. Sticky Navigation Header Transition
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  });

  // 2. Hero Headline Text Carousel (Sync with video loop visual)
  const headlines = document.querySelectorAll('.hero-headline');
  let currentIndex = 0;
  
  setInterval(() => {
    // Fade out current active
    headlines[currentIndex].classList.remove('active');
    
    // Increment index
    currentIndex = (currentIndex + 1) % headlines.length;
    
    // Fade in next active
    headlines[currentIndex].classList.add('active');
  }, 3500);

  // 3. Fullscreen Menu Overlay Drawer Toggle
  const menuDrawer = document.getElementById('menu-drawer');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');

  menuOpenBtn.addEventListener('click', () => {
    menuDrawer.classList.add('open');
  });

  menuCloseBtn.addEventListener('click', () => {
    menuDrawer.classList.remove('open');
  });

  // Close menu if a nav link is clicked
  const menuLinks = document.querySelectorAll('.menu-link, .menu-sub-link');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuDrawer.classList.remove('open');
    });
  });

  // 4. Scroll Reveal Trigger using IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal-fade-in, .reveal-slide-up');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // Once animated, we don't need to observe it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters fully
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 5. Interactive Yolk Scale Data and Events (Nutrifresh Rebranded)
  const yolkScaleNodes = document.querySelectorAll('.scale-node-wrapper');
  const yolkColorTarget = document.getElementById('yolk-color-target');
  const yolkDescTitle = document.getElementById('yolk-desc-title');
  const yolkDescText = document.getElementById('yolk-desc-text');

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
      // Remove active class from all nodes
      yolkScaleNodes.forEach(n => n.classList.remove('active'));
      
      // Add active to clicked
      node.classList.add('active');
      
      // Retrieve key val
      const val = node.getAttribute('data-val');
      const data = yolkData[val];
      
      if (data) {
        // Smoothly transition fill color of yolk SVG representation
        yolkColorTarget.setAttribute('fill', data.color);
        
        // Update texts
        yolkDescTitle.textContent = data.title;
        yolkDescText.textContent = data.desc;
      }
    });
  });

  // 6. Interactive FAQ Accordion Trigger
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    
    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other open panels in the same category for clean accordion layout
      const siblingItems = item.parentElement.querySelectorAll('.faq-item');
      siblingItems.forEach(sibling => {
        if (sibling !== item) {
          sibling.classList.remove('active');
          sibling.querySelector('.faq-panel').style.maxHeight = null;
        }
      });
      
      // Toggle current panel
      if (!isActive) {
        item.classList.add('active');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      } else {
        item.classList.remove('active');
        panel.style.maxHeight = null;
      }
    });
  });

});
