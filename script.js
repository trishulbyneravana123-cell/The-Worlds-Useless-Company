const products = {
  silence: {
    index: 'NO. 001',
    name: 'Bottled Silence',
    price: 999,
    uselessness: '98%',
    spec: '250ML BOROSILICATE VOID',
    image: 'images/01_Bottled_Silence.jpg',
    description: 'Silence, now available in a bottle.',
    detail:
      'A hand-finished vessel for the quiet you already had. Comes empty, as nature intended. Please do not open near loud people.'
  },
  umbrella: {
    index: 'NO. 002',
    name: 'Invisible Umbrella',
    price: 1499,
    uselessness: '100%',
    spec: 'TRANSPARENT CANOPY · 0% DRY',
    image: 'images/02_Invisible_Umbrella.jpg',
    description: 'Protection from absolutely nothing.',
    detail:
      'An exercise in optimistic engineering. The handle is real. The canopy is a matter of perspective. Rain has not been consulted.'
  },
  air: {
    index: 'NO. 003',
    name: 'Premium Air',
    price: 2499,
    uselessness: '91%',
    spec: '78% N₂ · 21% O₂ · 1% AUDACITY',
    image: 'images/03_Premium_Air.jpg',
    description: 'The same air. A better experience.',
    detail:
      'A carefully selected sample of the atmosphere you were already breathing, now presented in an unnecessarily elegant bottle.'
  },
  notebook: {
    index: 'NO. 004',
    name: 'Unfinished Notebook',
    price: 799,
    uselessness: '84%',
    spec: 'UNLINED ARCHIVAL CREAM STOCK',
    image: 'images/04_Unfinished_Notebook.jpg',
    description: 'Your ideas are incomplete. So is our product.',
    detail:
      'Every page is an invitation to finish something. No pages are provided with anything written on them. We believe in you. Sort of.'
  },
  nothing: {
    index: 'NO. 005',
    name: 'Nothing Box',
    price: 1199,
    uselessness: '97%',
    spec: 'RIGID MATTE PRESENTATION BOX',
    image: 'images/05_Nothing_Box.jpg',
    description: 'The perfect gift for someone who has everything.',
    detail:
      'A premium box containing exactly what the label promises. The unboxing experience is brief, but emotionally complex.'
  },
  rock: {
    index: 'NO. 006',
    name: 'Emotional Support Rock',
    price: 599,
    uselessness: '76%',
    spec: 'SEDIMENTARY · NON-VERBAL',
    image: 'images/06_Emotional_Support_Rock.jpg',
    description: "It won't judge you. It won't help either.",
    detail:
      'A quiet companion with a long history of not making things about itself. No charging cable. No advice. One rock.'
  }
};

const formatPrice = (amount) => `₹${new Intl.NumberFormat('en-IN').format(amount)}`;
const bag = new Map();
const panel = document.querySelector('.cart-panel');
const scrim = document.querySelector('.cart-scrim');
const bagButton = document.querySelector('.bag-button');
const closeButton = document.querySelector('.cart-close');
const cartItems = document.querySelector('.cart-items');
const toast = document.querySelector('.toast');
const productDialog = document.querySelector('.product-dialog');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lastFocused = null;
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 2500);
}

function openBag() {
  lastFocused = document.activeElement;
  panel.inert = false;
  panel.setAttribute('aria-hidden', 'false');
  panel.classList.add('is-open');
  scrim.hidden = false;
  requestAnimationFrame(() => scrim.classList.add('is-open'));
  bagButton.setAttribute('aria-expanded', 'true');
  document.body.classList.add('cart-open');
  closeButton.focus();
}

function closeBag() {
  panel.classList.remove('is-open');
  scrim.classList.remove('is-open');
  panel.setAttribute('aria-hidden', 'true');
  panel.inert = true;
  bagButton.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('cart-open');
  setTimeout(() => {
    if (!panel.classList.contains('is-open')) scrim.hidden = true;
  }, 340);
  if (lastFocused) lastFocused.focus();
}

function renderBag() {
  const quantity = [...bag.values()].reduce((sum, count) => sum + count, 0);
  document.querySelectorAll('.bag-count').forEach((node) => {
    node.textContent = quantity;
  });
  bagButton.setAttribute(
    'aria-label',
    `Open shopping bag, ${quantity} ${quantity === 1 ? 'item' : 'items'}`
  );
  const total = [...bag.entries()].reduce(
    (sum, [key, count]) => sum + products[key].price * count,
    0
  );
  document.querySelector('#cart-total').textContent = new Intl.NumberFormat('en-IN').format(total);
  if (!quantity) {
    cartItems.innerHTML = '<p class="cart-empty">Nothing in here. How appropriate.</p>';
    return;
  }
  cartItems.innerHTML = [...bag.entries()]
    .map(([key, count]) => {
      const item = products[key];
      return `<div class="cart-row"><img src="${item.image}" alt="" /><div><strong>${item.name}</strong><small>QTY ${count} · ${formatPrice(item.price * count)}</small></div><button class="remove-item" type="button" data-remove="${key}" aria-label="Remove ${item.name} from bag">Remove</button></div>`;
    })
    .join('');
}

function addToBag(key) {
  if (!products[key]) return;
  bag.set(key, (bag.get(key) || 0) + 1);
  renderBag();
  showToast(`${products[key].name} added. A bold decision.`);
}

function openProductDetails(key) {
  const item = products[key];
  if (!item) return;
  productDialog.querySelector('.dialog-image').src = item.image;
  productDialog.querySelector('.dialog-image').alt = item.name;
  productDialog.querySelector('.dialog-index').textContent = item.index;
  productDialog.querySelector('#dialog-title').textContent = item.name;
  productDialog.querySelector('.dialog-description').textContent = item.detail;
  productDialog.querySelector('.dialog-uselessness').textContent = item.uselessness;
  productDialog.querySelector('.dialog-spec').textContent = item.spec;
  productDialog.querySelector('.dialog-price').textContent = formatPrice(item.price);
  productDialog.querySelector('.dialog-add').dataset.add = key;
  productDialog.showModal();
}

document.querySelectorAll('[data-add]').forEach((button) => {
  button.addEventListener('click', () => addToBag(button.dataset.add));
});

cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  bag.delete(button.dataset.remove);
  renderBag();
  showToast('Object removed. Your life remains unchanged.');
});

bagButton.addEventListener('click', openBag);
closeButton.addEventListener('click', closeBag);
scrim.addEventListener('click', closeBag);
document.querySelector('.checkout-button').addEventListener('click', () => {
  showToast('Checkout is going absolutely nowhere.');
});

document.querySelectorAll('[data-details]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openProductDetails(trigger.dataset.details);
  });
});

productDialog.querySelector('.dialog-close').addEventListener('click', () => productDialog.close());
productDialog.addEventListener('click', (event) => {
  if (event.target === productDialog) productDialog.close();
});
productDialog.querySelector('.dialog-add').addEventListener('click', (event) => {
  addToBag(event.currentTarget.dataset.add);
  productDialog.close();
});

// Mobile navigation drawer
const menuButton = document.querySelector('.mobile-menu-button');
const mainNav = document.querySelector('.main-nav');
const siteHeader = document.querySelector('.site-header');
const scrollBar = document.querySelector('.scroll-progress span');

function closeMobileMenu() {
  mainNav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('.sr-only').textContent = 'Open navigation';
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.querySelector('.sr-only').textContent = isOpen ? 'Open navigation' : 'Close navigation';
  mainNav.classList.toggle('is-open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

// Surprise discovery selects a random object
document.querySelector('.surprise-button').addEventListener('click', (event) => {
  const keys = Object.keys(products);
  const key = keys[Math.floor(Math.random() * keys.length)];
  const item = products[key];
  const result = document.querySelector('.surprise-result');
  result.innerHTML = `<img src="${item.image}" alt="" /><div><span>THE UNIVERSE HAS DECIDED</span><strong>${item.name}</strong><small>${formatPrice(item.price)}</small></div><button class="surprise-add" type="button" data-add="${key}" aria-label="Add ${item.name} to bag">+</button>`;
  result.classList.add('is-visible');
  result.querySelector('[data-add]').addEventListener('click', () => addToBag(key));
  const labelSpan = event.currentTarget.querySelector('span:first-child');
  if (labelSpan) labelSpan.textContent = 'Another questionable choice';
});

// Uselessness Index Quiz with animated SVG ring & score counter
const quizForm = document.querySelector('#uselessness-quiz');
const quizResult = document.querySelector('#quiz-result');

quizForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!quizForm.reportValidity()) return;
  const points = [...new FormData(quizForm).values()].reduce((sum, value) => sum + Number(value), 0);
  const score = Math.round((points / 9) * 100);
  const outcomes =
    score < 50
      ? {
          name: 'The Reluctant Practicalist',
          text: 'You still believe objects should have a job. We admire your optimism.',
          product: 'notebook'
        }
      : score < 80
        ? {
            name: 'The Casual Absurdist',
            text: 'You can appreciate a little nonsense, provided it has nice packaging.',
            product: 'silence'
          }
        : {
            name: 'The Grand Uselessness',
            text: 'You have achieved a state of magnificent pointlessness. The rock understands.',
            product: 'rock'
          };
  const item = products[outcomes.product];
  quizResult.innerHTML = `
    <div class="score-ring">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle class="ring-track" cx="50" cy="50" r="46"></circle>
        <circle class="ring-fill" cx="50" cy="50" r="46"></circle>
      </svg>
      <strong data-score="${score}">0</strong>
      <span>INDEX</span>
    </div>
    <div class="score-copy">
      <span>YOUR COMPLETELY UNOFFICIAL RESULT</span>
      <h3>${outcomes.name}</h3>
      <p>${outcomes.text}</p>
      <a href="#product-${outcomes.product}">YOUR MATCH: ${item.name} ↗</a>
    </div>`;
  quizResult.classList.add('is-visible');

  const scoreNode = quizResult.querySelector('[data-score]');
  const ringFill = quizResult.querySelector('.ring-fill');
  const circumference = 289;
  const targetOffset = circumference - (circumference * score) / 100;

  if (prefersReducedMotion) {
    scoreNode.textContent = score;
    ringFill.style.strokeDashoffset = String(targetOffset);
    return;
  }

  requestAnimationFrame(() => {
    ringFill.style.strokeDashoffset = String(targetOffset);
  });

  const started = performance.now();
  function animateScore(now) {
    const progress = Math.min((now - started) / 900, 1);
    scoreNode.textContent = Math.round(score * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(animateScore);
  }
  requestAnimationFrame(animateScore);
});

// Keyboard accessibility for drawer & mobile menu
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (panel.classList.contains('is-open')) closeBag();
    if (mainNav.classList.contains('is-open')) closeMobileMenu();
  }
  if (event.key === 'Tab' && panel.classList.contains('is-open')) {
    const focusable = [...panel.querySelectorAll('button:not([disabled]), a[href]')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

// ---------------------------------------------------------------------------
// ANIMATED NUMERICAL COUNTERS & SCROLL REVEAL CHOREOGRAPHY
// ---------------------------------------------------------------------------
function formatCounterValue(node, value) {
  const pad = Number(node.dataset.pad || 0);
  const suffix = node.dataset.suffix || '';
  const text = pad > 0 ? String(value).padStart(pad, '0') : String(value);
  return `${text}${suffix}`;
}

function animateCounter(node) {
  if (node.dataset.counted === 'true') return;
  node.dataset.counted = 'true';
  const target = Number(node.dataset.counter || 0);

  if (prefersReducedMotion || target === 0) {
    node.textContent = formatCounterValue(node, target);
    return;
  }

  const duration = 950;
  const started = performance.now();
  function step(now) {
    const progress = Math.min((now - started) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    node.textContent = formatCounterValue(node, Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const revealNodes = document.querySelectorAll('[data-reveal]');
const counterNodes = document.querySelectorAll('[data-counter]');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealNodes.forEach((node) => node.classList.add('is-revealed'));
  counterNodes.forEach(animateCounter);
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const parent = target.parentElement;
        if (parent && (parent.classList.contains('product-grid') || parent.classList.contains('review-grid'))) {
          const siblings = [...parent.children];
          const index = siblings.indexOf(target);
          target.style.transitionDelay = `${(index % 2) * 90}ms`;
        }
        target.classList.add('is-revealed');
        target.querySelectorAll('[data-counter]').forEach(animateCounter);
        observer.unobserve(target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );
  revealNodes.forEach((node) => revealObserver.observe(node));

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );
  counterNodes.forEach((node) => counterObserver.observe(node));
}

// ---------------------------------------------------------------------------
// SCROLL PROGRESS & SUBTLE PRODUCT IMAGE PARALLAX
// ---------------------------------------------------------------------------
const parallaxNodes = [...document.querySelectorAll('[data-parallax]')];
let scrollTicking = false;

function updateScrollEffects() {
  scrollTicking = false;
  const scrollY = window.scrollY;
  siteHeader.classList.toggle('is-scrolled', scrollY > 30);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollBar && docHeight > 0) {
    const progress = Math.min(Math.max(scrollY / docHeight, 0), 1);
    scrollBar.style.transform = `scaleX(${progress})`;
  }

  if (prefersReducedMotion) return;

  const viewportCenter = window.innerHeight * 0.5;
  parallaxNodes.forEach((img) => {
    const rect = img.parentElement.getBoundingClientRect();
    if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
    const distance = (rect.top + rect.height * 0.5 - viewportCenter) / window.innerHeight;
    const range = img.dataset.parallax === 'hero' ? 16 : 12;
    const offset = Math.max(-range, Math.min(range, distance * -range));
    img.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
  });
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  },
  { passive: true }
);
updateScrollEffects();

// ---------------------------------------------------------------------------
// DESKTOP INTERACTIONS: MAGNETIC CTAs, HERO TILT & EDITORIAL CURSOR
// ---------------------------------------------------------------------------
if (isDesktopPointer && !prefersReducedMotion) {
  // Magnetic CTA hover pull
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (event) => {
      const rect = el.getBoundingClientRect();
      const relX = (event.clientX - rect.left - rect.width / 2) * 0.22;
      const relY = (event.clientY - rect.top - rect.height / 2) * 0.22;
      const clampedX = Math.max(-8, Math.min(8, relX));
      const clampedY = Math.max(-8, Math.min(8, relY));
      el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  // Subtle hero stage parallax tilt
  const heroStage = document.querySelector('[data-hero-stage]');
  const heroFrame = heroStage?.querySelector('.hero-frame');
  if (heroStage && heroFrame) {
    heroStage.addEventListener('mousemove', (event) => {
      const rect = heroStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroFrame.style.transform = `perspective(900px) rotateY(${(x * 3.5).toFixed(2)}deg) rotateX(${(-y * 3.5).toFixed(2)}deg)`;
    });
    heroStage.addEventListener('mouseleave', () => {
      heroFrame.style.transform = '';
    });
  }

  // Editorial custom cursor
  const cursor = document.querySelector('.custom-cursor');
  const dot = cursor?.querySelector('.cursor-dot');
  const ring = cursor?.querySelector('.cursor-ring');
  const label = cursor?.querySelector('.cursor-label');

  if (cursor && dot && ring && label) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let cursorRaf = null;

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) {
        cursorRaf = requestAnimationFrame(animateCursor);
      } else {
        cursorRaf = null;
      }
    }

    document.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursor.classList.add('is-active');
      if (!cursorRaf) cursorRaf = requestAnimationFrame(animateCursor);

      const labeled = event.target.closest('[data-cursor]');
      const interactive = event.target.closest('a, button, label, input');
      if (labeled) {
        label.textContent = labeled.dataset.cursor;
        cursor.classList.add('has-label', 'is-hovering');
      } else if (interactive) {
        label.textContent = '';
        cursor.classList.remove('has-label');
        cursor.classList.add('is-hovering');
      } else {
        label.textContent = '';
        cursor.classList.remove('has-label', 'is-hovering');
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-active', 'has-label', 'is-hovering');
    });
  }
}

renderBag();
