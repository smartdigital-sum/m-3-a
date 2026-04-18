/* ================================================
   Bloom Salon & Spa — script.js
   Simple, beginner-level interactions
   ================================================ */

// Wait for page to load
document.addEventListener('DOMContentLoaded', function () {
  function getCleanContactValue(raw, prefixPattern) {
    return String(raw || '')
      .replace(prefixPattern, '')
      .replace(/\D/g, '');
  }

  function openWhatsAppDraft(phoneHref, lines) {
    var phone = getCleanContactValue(phoneHref, /^tel:/i);
    if (!phone) return;
    var message = encodeURIComponent(lines.filter(Boolean).join('\n'));
    window.open('https://wa.me/' + phone + '?text=' + message, '_blank', 'noopener');
  }

  // ── Mobile Nav Toggle ──
  var navToggle = document.getElementById('navToggle');
  var navLinks  = document.getElementById('navLinks');

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      var icon = navToggle.querySelector('i');
      if (navLinks.classList.contains('open')) {
        icon.className = 'fas fa-times';
      } else {
        icon.className = 'fas fa-bars';
      }
    });
  }

  // Close nav when a link is clicked
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        var icon = navToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  // ── Navbar background on scroll ──
  var navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  // ── Back to Top button ──
  var backTop = document.getElementById('backTop');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  });

  // ── Booking Form ──
  var form = document.getElementById('bookingForm');
  var successMsg = document.getElementById('formSuccess');

  // Set minimum date to today
  var dateInput = document.getElementById('date');
  if (dateInput) {
    var today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  if (form) {
    var fields = {
      name: {
        input: document.getElementById('name'),
        error: document.getElementById('nameError'),
        message: 'Please enter your name.'
      },
      email: {
        input: document.getElementById('email'),
        error: document.getElementById('emailError'),
        message: 'Please enter a valid email address.'
      },
      service: {
        input: document.getElementById('service'),
        error: document.getElementById('serviceError'),
        message: 'Please select a service.'
      }
    };

    function clearFieldError(field) {
      if (!field || !field.input || !field.error) return;
      field.input.parentElement.classList.remove('invalid');
      field.error.textContent = '';
    }

    function showFieldError(field, message) {
      if (!field || !field.input || !field.error) return;
      field.input.parentElement.classList.add('invalid');
      field.error.textContent = message;
    }

    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      if (!field.input) return;
      field.input.addEventListener('input', function () {
        clearFieldError(field);
      });
      field.input.addEventListener('change', function () {
        clearFieldError(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = fields.name.input.value.trim();
      var email = fields.email.input.value.trim();
      var service = fields.service.input.value;
      var phone = document.getElementById('phone').value.trim();
      var date = document.getElementById('date').value;
      var notes = document.getElementById('message').value.trim();
      var isValid = true;

      Object.keys(fields).forEach(function (key) {
        clearFieldError(fields[key]);
      });

      if (!name) {
        showFieldError(fields.name, fields.name.message);
        isValid = false;
      }

      if (!email || !email.includes('@')) {
        showFieldError(fields.email, fields.email.message);
        isValid = false;
      }

      if (!service) {
        showFieldError(fields.service, fields.service.message);
        isValid = false;
      }

      if (!isValid) {
        return;
      }

      openWhatsAppDraft(
        document.querySelector('.info-item a[href^="tel:"]')?.getAttribute('href'),
        [
          'Hello Bloom Salon,',
          '',
          'I would like to request an appointment.',
          'Name: ' + name,
          'Email: ' + email,
          phone ? 'Phone: ' + phone : '',
          'Service: ' + service,
          date ? 'Preferred Date: ' + date : '',
          notes ? 'Notes: ' + notes : ''
        ]
      );

      // Show success message
      form.reset();
      if (successMsg) {
        successMsg.innerHTML = '<i class="fas fa-check-circle"></i> WhatsApp draft opened! Send the message to confirm your booking request.';
        successMsg.style.display = 'flex';
        // Hide after 5 seconds
        setTimeout(function () {
          successMsg.style.display = 'none';
        }, 5000);
      }
    });
  }

  // ── Active nav link on scroll ──
  var sections = document.querySelectorAll('section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  window.addEventListener('scroll', function () {
    var scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      if (
        section.offsetTop <= scrollPos &&
        section.offsetTop + section.offsetHeight > scrollPos
      ) {
        navAnchors.forEach(function (a) {
          a.style.color = '';
        });
        var active = document.querySelector('.nav-links a[href="#' + section.id + '"]');
        if (active && !active.classList.contains('nav-book-btn')) {
          active.style.color = '#d4908a';
        }
      }
    });
  });

});
