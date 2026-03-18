/* ================================================
   Bloom Salon & Spa — script.js
   Simple, beginner-level interactions
   ================================================ */

// Wait for page to load
document.addEventListener('DOMContentLoaded', function () {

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
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Simple validation
      var name    = document.getElementById('name').value.trim();
      var email   = document.getElementById('email').value.trim();
      var service = document.getElementById('service').value;

      if (!name) {
        alert('Please enter your name.');
        return;
      }

      if (!email || !email.includes('@')) {
        alert('Please enter a valid email address.');
        return;
      }

      if (!service) {
        alert('Please select a service.');
        return;
      }

      // Show success message
      form.reset();
      if (successMsg) {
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
