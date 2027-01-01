(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '✕' : '☰';
    });
  }

  const page = location.pathname.endsWith('about.html') ? 'about' :
               location.pathname.endsWith('register.html') ? 'register' : 'home';
  document.querySelector(`[data-page="${page}"]`)?.setAttribute('aria-current', 'page');

  // Centre-focus vertical programme highlights: the card at the middle grows.
  const rail = document.querySelector('.event-rail');
  if (rail) {
    const track = rail.querySelector('.rail-track');
    const cards = Array.from(rail.querySelectorAll('.rail-card'));
    let activeIndex = 0;
    let paused = false;
    const showCard = index => {
      activeIndex = index;
      track.style.setProperty('--active-index', String(index));
      cards.forEach((card, i) => {
        const active = i === index;
        card.classList.toggle('is-active', active);
        if (active) card.setAttribute('aria-current', 'true');
        else card.removeAttribute('aria-current');
      });
    };
    showCard(0);
    const advance = () => {
      if (!paused) showCard((activeIndex + 1) % cards.length);
    };
    const pause = () => { paused = true; };
    const resume = () => { paused = false; };
    const railTimer = window.setInterval(advance, 2800);
    rail.addEventListener('pointerdown', pause);
    window.addEventListener('pointerup', resume);
    window.addEventListener('pointercancel', resume);
    rail.addEventListener('pointerenter', pause);
    rail.addEventListener('pointerleave', resume);
    rail.addEventListener('focusin', pause);
    rail.addEventListener('focusout', resume);
    rail.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        showCard((activeIndex + 1) % cards.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        showCard((activeIndex - 1 + cards.length) % cards.length);
      }
    });
    // Keep a reference on the element for easy cleanup if this script is reused.
    rail.dataset.rotationInterval = String(railTimer);
  }

  // Independent main-cake candles.
  document.querySelectorAll('.main-cake .candle').forEach((candle, index) => {
    candle.addEventListener('click', () => {
      const out = candle.classList.toggle('is-out');
      candle.setAttribute('aria-label', `${out ? 'Relight' : 'Extinguish'} candle ${index + 1}`);
    });
  });

  // The supplied founder-and-cake photograph is one flattened image. Animate a visible breeze from the lips to the candle row; do not fake separate head/cheek movement that the image cannot support.
  const blowButton = document.getElementById('blow-candles');
  const photoStage = document.getElementById('birthday-photo-stage');
  if (blowButton && photoStage) {
    let candlesOut = false;
    let blowing = false;
    const activateBlow = () => {
      if (blowing) return;
      blowing = true;
      if (!candlesOut) {
        photoStage.classList.remove('candles-out');
        photoStage.classList.remove('blowing');
        void photoStage.offsetWidth;
        photoStage.classList.add('blowing');
        document.querySelector('.main-cake')?.classList.add('breeze-sweep');
        window.setTimeout(() => {
          photoStage.classList.add('candles-out');
          photoStage.classList.remove('blowing');
          document.querySelector('.main-cake')?.classList.remove('breeze-sweep');
          // The same breeze also extinguishes the three animated flames on the hero cake.
          document.querySelectorAll('.main-cake .candle').forEach(candle => candle.classList.add('is-out'));
          candlesOut = true;
          blowing = false;
          blowButton.setAttribute('aria-label', 'Touch image to relight candles');
        }, 1250);
      } else {
        photoStage.classList.remove('candles-out');
        document.querySelector('.main-cake')?.classList.remove('breeze-sweep');
        document.querySelectorAll('.main-cake .candle').forEach(candle => candle.classList.remove('is-out'));
        candlesOut = false;
        blowing = false;
        blowButton.setAttribute('aria-label', 'Touch image to send a breeze toward the candles');
      }
    };
    blowButton.addEventListener('click', activateBlow);
    photoStage.addEventListener('click', activateBlow);
  }

  // The administrator changes the destination in site-config.js.
  const formLink = document.getElementById('google-form-link');
  const status = document.getElementById('form-status');
  const configured = window.FOUNDATION_CONFIG?.microsoftFormUrl;
  if (formLink && status) {
    if (configured && /^https:\/\/forms\.cloud\.microsoft\/r\//i.test(configured)) {
      formLink.href = configured;
      formLink.hidden = false;
      status.textContent = 'Your beneficiary form is ready. Tap the button to continue to Microsoft Forms.';
    } else {
      status.textContent = 'The online form link has not been added yet. Please contact the foundation or an assessor for help.';
    }
  }
})();