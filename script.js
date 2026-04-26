document.addEventListener('DOMContentLoaded', () => {

  /* NAVBAR — Scroll & Hamburger */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  
  /*CONTACT FORM*/
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn   = document.getElementById('submitBtn');
  const resetBtn    = document.getElementById('resetBtn');
  const senderName  = document.getElementById('senderName');

  if (contactForm) {

    // ---- Validation helpers ----
    function getField(id)     { return document.getElementById(id); }
    function getError(id)     { return document.getElementById(id + 'Error'); }

    function showError(id, msg) {
      const field = getField(id);
      const error = getError(id);
      if (field)  field.classList.add('error');
      if (error)  error.textContent = msg;
    }

    function clearError(id) {
      const field = getField(id);
      const error = getError(id);
      if (field)  field.classList.remove('error');
      if (error)  error.textContent = '';
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    }

    // Live validation on blur
    ['name', 'email', 'subject', 'message'].forEach(id => {
      const field = getField(id);
      if (field) {
        field.addEventListener('input', () => clearError(id));
        field.addEventListener('blur',  () => validateField(id));
      }
    });

    function validateField(id) {
      const field = getField(id);
      if (!field) return true;
      const val = field.value.trim();

      if (id === 'name') {
        if (!val)            { showError(id, 'Please enter your name.'); return false; }
        if (val.length < 2)  { showError(id, 'Name must be at least 2 characters.'); return false; }
      }
      if (id === 'email') {
        if (!val)               { showError(id, 'Please enter your email.'); return false; }
        if (!isValidEmail(val)) { showError(id, 'Please enter a valid email address.'); return false; }
      }
      if (id === 'subject') {
        if (!val)            { showError(id, 'Please enter a subject.'); return false; }
        if (val.length < 3)  { showError(id, 'Subject must be at least 3 characters.'); return false; }
      }
      if (id === 'message') {
        if (!val)             { showError(id, 'Please write a message.'); return false; }
        if (val.length < 10)  { showError(id, 'Message must be at least 10 characters.'); return false; }
      }
      clearError(id);
      return true;
    }

    function validateAll() {
      const fields  = ['name', 'email', 'subject', 'message'];
      let   allGood = true;
      fields.forEach(id => {
        if (!validateField(id)) allGood = false;
      });
      return allGood;
    }

    // ---- Submit ----
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!validateAll()) return;

      // Loading state
      submitBtn.classList.add('loading');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnIcon = submitBtn.querySelector('.btn-icon');
      if (btnText) btnText.textContent = 'Sending…';
      if (btnIcon) btnIcon.className = 'fas fa-spinner fa-spin btn-icon';

      // Simulate async send
      setTimeout(() => {
        const nameVal = getField('name').value.trim();

        // Show success
        contactForm.classList.add('hidden');
        if (senderName) senderName.textContent = nameVal;
        if (formSuccess) {
          formSuccess.classList.add('show');
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Reset button state
        submitBtn.classList.remove('loading');
        if (btnText) btnText.textContent = 'Send Message';
        if (btnIcon) btnIcon.className = 'fas fa-paper-plane btn-icon';
      }, 1600);
    });

    // ---- Reset / Send Another ----
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        contactForm.reset();
        ['name', 'email', 'subject', 'message'].forEach(id => clearError(id));
        contactForm.classList.remove('hidden');
        if (formSuccess) formSuccess.classList.remove('show');
      });
    }
  }*/
