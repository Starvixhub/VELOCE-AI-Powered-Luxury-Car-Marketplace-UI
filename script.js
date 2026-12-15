
/* ==========================================
   VELOCE - MAIN JAVASCRIPT
========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ========================================
     1. LUCIDE ICON INITIALIZATION
  ======================================== */

  if (window.lucide) {
    lucide.createIcons();
  }


  /* ========================================
     2. SCREEN FILTER
  ======================================== */

  const screens = {
    screen1: document.getElementById('wrapper-screen1'),
    screen2: document.getElementById('wrapper-screen2'),
    screen3: document.getElementById('wrapper-screen3')
  };

  const filterButtons = {
    all: document.getElementById('btn-all'),
    screen1: document.getElementById('btn-screen1'),
    screen2: document.getElementById('btn-screen2'),
    screen3: document.getElementById('btn-screen3')
  };

  window.setScreenFilter = function(filter) {

    if (!['all', 'screen1', 'screen2', 'screen3'].includes(filter)) {
      return;
    }

    Object.entries(screens).forEach(([name, element]) => {

      if (!element) return;

      const visible = filter === 'all' || filter === name;

      element.classList.toggle('hidden', !visible);

    });

    Object.entries(filterButtons).forEach(([name, button]) => {

      if (!button) return;

      button.classList.toggle('active', name === filter);

    });

  };


  /* ========================================
     3. CURRENT COPYRIGHT YEAR
  ======================================== */

  const copyrightText = document.querySelector('.copyright-text');

  if (copyrightText) {

    copyrightText.textContent =
      `${new Date().getFullYear()} VELOCE. ALL RIGHTS RESERVED.`;

  }


  /* ========================================
     4. DATE SELECTION
  ======================================== */

  const dateOptions = document.querySelectorAll('.date-option');

  dateOptions.forEach(button => {

    button.addEventListener('click', () => {

      dateOptions.forEach(option => {

        option.classList.remove('selected');

        option.classList.remove(
          'bg-gradient-to-b',
          'from-brand-500',
          'to-emerald-600',
          'border-limeAccent',
          'text-slate-950',
          'font-black',
          'shadow-lg',
          'shadow-brand-500/20'
        );

        option.classList.add(
          'bg-slate-900',
          'border-slate-800'
        );

      });

      button.classList.add(
        'selected',
        'bg-gradient-to-b',
        'from-brand-500',
        'to-emerald-600',
        'border-limeAccent',
        'text-slate-950',
        'font-black',
        'shadow-lg',
        'shadow-brand-500/20'
      );

      button.classList.remove(
        'bg-slate-900',
        'border-slate-800'
      );

    });

  });


  /* ========================================
     5. TIME SLOT SELECTION
  ======================================== */

  const timeOptions = document.querySelectorAll('.time-option');

  timeOptions.forEach(button => {

    button.addEventListener('click', () => {

      timeOptions.forEach(option => {

        option.classList.remove('selected');

        option.classList.remove(
          'bg-limeAccent/20',
          'border-limeAccent',
          'font-bold',
          'text-limeAccent'
        );

        option.classList.add(
          'bg-slate-900',
          'border-slate-800',
          'font-medium',
          'text-slate-400'
        );

      });

      button.classList.add(
        'selected',
        'bg-limeAccent/20',
        'border-limeAccent',
        'font-bold',
        'text-limeAccent'
      );

      button.classList.remove(
        'bg-slate-900',
        'border-slate-800',
        'font-medium',
        'text-slate-400'
      );

    });

  });


  /* ========================================
     6. INSPECTION HUB SELECTION
  ======================================== */

  const hubOptions = document.querySelectorAll('.hub-option');

  hubOptions.forEach(button => {

    button.addEventListener('click', () => {

      if (button.querySelector('.text-rose-400')) {
        return;
      }

      hubOptions.forEach(option => {

        option.classList.remove(
          'selected',
          'border-2',
          'border-brand-500',
          'bg-brand-500/10'
        );

        option.classList.add('border-slate-800');

      });

      button.classList.add(
        'selected',
        'border-2',
        'border-brand-500',
        'bg-brand-500/10'
      );

      button.classList.remove('border-slate-800');

    });

  });


  /* ========================================
     7. BOOK TEST DRIVE
  ======================================== */

  const bookingButton = document.getElementById('book-test-drive');

  if (bookingButton) {

    bookingButton.addEventListener('click', () => {

      const selectedDate = document.querySelector('.date-option.selected');
      const selectedTime = document.querySelector('.time-option.selected');
      const selectedHub = document.querySelector('.hub-option.selected');

      const date = selectedDate
        ? selectedDate.textContent.trim().replace(/\s+/g, ' ')
        : 'Not selected';

      const time = selectedTime
        ? selectedTime.textContent.trim()
        : 'Not selected';

      const hub = selectedHub
        ? selectedHub.textContent.trim().replace(/\s+/g, ' ')
        : 'Not selected';

      alert(
        'VELOCE TEST DRIVE BOOKING\n\n' +
        'Car: Audi RS6 Avant\n' +
        'Date: ' + date + '\n' +
        'Time: ' + time + '\n' +
        'Location: ' + hub + '\n\n' +
        'Demo booking completed!'
      );

    });

  }


  /* ========================================
     8. BRAND LINK INTERACTIONS
  ======================================== */

  const brandLinks = document.querySelectorAll('.footer-brands a');

  brandLinks.forEach(link => {

    link.addEventListener('mouseenter', () => {
      link.style.color = '#ccff00';
    });

    link.addEventListener('mouseleave', () => {
      link.style.color = '';
    });

  });


  /* ========================================
     9. INITIAL SCREEN
  ======================================== */

  window.setScreenFilter('all');

});
