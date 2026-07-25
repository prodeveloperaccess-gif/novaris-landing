/**
 * NOVARIS LANDING PAGE - INTERACTIVE JAVASCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Scroll Effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Contact Modal Handling
  const contactModal = document.getElementById('contactModal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeContactModal = document.getElementById('closeContactModal');
  const contactForm = document.getElementById('contactForm');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      contactModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function hideContactModal() {
    contactModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeContactModal) {
    closeContactModal.addEventListener('click', hideContactModal);
  }

  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
      hideContactModal();
    }
  });

  // Form Submit Handler
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Enviando...</span>';

      setTimeout(() => {
        alert('Obrigado! Sua solicitação foi enviada com sucesso. Um especialista entrará em contato em breve.');
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        hideContactModal();
      }, 1200);
    });
  }

  // 3. Video Modal Handling
  const videoModal = document.getElementById('videoModal');
  const openVideoBtn = document.getElementById('openVideoModal');
  const closeVideoModal = document.getElementById('closeVideoModal');

  if (openVideoBtn && videoModal) {
    openVideoBtn.addEventListener('click', () => {
      videoModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  function hideVideoModal() {
    videoModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeVideoModal) {
    closeVideoModal.addEventListener('click', hideVideoModal);
  }

  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
      hideVideoModal();
    }
  });

  // 4. Cases Carousel Navigation
  const casesGrid = document.getElementById('casesGrid');
  const casePrevBtn = document.getElementById('casePrevBtn');
  const caseNextBtn = document.getElementById('caseNextBtn');

  if (casesGrid && casePrevBtn && caseNextBtn) {
    caseNextBtn.addEventListener('click', () => {
      casesGrid.scrollBy({ left: 320, behavior: 'smooth' });
    });

    casePrevBtn.addEventListener('click', () => {
      casesGrid.scrollBy({ left: -320, behavior: 'smooth' });
    });
  }

  // 5. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      if (isVisible) {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.backgroundColor = '#faf9f6';
        navLinks.style.padding = '1.5rem';
        navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
      }
    });
  }
});
