/* ============================================
   🍔 FUEGO BURGER — Application Logic v2.0
   Multi-page: index, menu, login, points
   ============================================ */

// ============================================
// COUNTDOWN — Stored in localStorage so it's
// consistent across ALL pages/tabs
// ============================================
(function initCountdown() {
  const STORAGE_KEY = 'fuegoburger_countdown_end';
  const DURATION_MS  = 3 * 24 * 60 * 60 * 1000; // 3 days

  // Set end time only once
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, Date.now() + DURATION_MS);
  }

  const endTime = parseInt(localStorage.getItem(STORAGE_KEY));

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateTimers() {
    const now       = Date.now();
    const remaining = Math.max(0, endTime - now);

    const totalSecs = Math.floor(remaining / 1000);
    const days    = Math.floor(totalSecs / 86400);
    const hours   = Math.floor((totalSecs % 86400) / 3600);
    const minutes = Math.floor((totalSecs % 3600) / 60);
    const seconds = totalSecs % 60;

    const pd = pad(days);
    const ph = pad(hours);
    const pm = pad(minutes);
    const ps = pad(seconds);

    // --- TOP BAR (all pages) ---
    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('top-days',    pd);
    setEl('top-hours',   ph);
    setEl('top-minutes', pm);
    setEl('top-seconds', ps);

    // --- NAV badge (menu/login/points pages) ---
    setEl('nav-countdown-days',    pd);
    setEl('nav-countdown-hours',   ph);
    setEl('nav-countdown-minutes', pm);
    setEl('nav-countdown-seconds', ps);

    // --- BIG countdown (index.html countdown section) ---
    const tickAndSet = (id, val) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.textContent !== val) {
        el.parentElement.classList.remove('tick');
        void el.parentElement.offsetWidth; // reflow for animation reset
        el.parentElement.classList.add('tick');
        el.textContent = val;
        setTimeout(() => el.parentElement.classList.remove('tick'), 300);
      }
    };
    tickAndSet('cd-days',    pd);
    tickAndSet('cd-hours',   ph);
    tickAndSet('cd-minutes', pm);
    tickAndSet('cd-seconds', ps);

    // --- Section countdown (menu.html) ---
    setEl('countdown-days',    pd);
    setEl('countdown-hours',   ph);
    setEl('countdown-minutes', pm);
    setEl('countdown-seconds', ps);

    // --- Top bar simple text (menu.html has this) ---
    const topText = document.getElementById('top-countdown-text');
    if (topText) topText.textContent = `${pd}d ${ph}h ${pm}m ${ps}s`;

    if (remaining <= 0) {
      // Reset countdown for demo purposes
      localStorage.setItem(STORAGE_KEY, Date.now() + DURATION_MS);
    }
  }

  // Run immediately then every second
  updateTimers();
  setInterval(updateTimers, 1000);
})();

// ============================================
// MENU DATA
// ============================================
const menuData = {
  especiales: [
    {
      id: 1,
      name: "La Inferno 🔥",
      description: "Pan brioche ahumado, 250g de carne Angus madurada, queso azul derretido, mermelada de tocino casera, cebolla caramelizada y nuestra salsa sriracha-miel.",
      price: 14.99,
      image: "assets/special_burger_1.jpg",
      badge: "Estrella",
      badgeType: "popular",
      category: "especiales",
      featured: true
    },
    {
      id: 2,
      name: "Doble Smash Bestia",
      description: "Doble smash patty de 150g c/u, queso cheddar doble, tocino crocante, pepinillos encurtidos artesanales, salsa secreta y pan brioche tostado.",
      price: 16.99,
      image: "assets/special_burger_2.jpg",
      badge: "Top 1",
      badgeType: "popular",
      category: "especiales",
      featured: true
    },
    {
      id: 3,
      name: "La Trufa Dorada",
      description: "Pan de masa madre, 200g de wagyu, queso gruyère fundido, champiñones salteados con trufa negra, rúcula fresca y mayonesa trufada.",
      price: 19.99,
      image: "assets/special_burger_1.jpg",
      badge: "Premium",
      badgeType: "new",
      category: "especiales"
    }
  ],
  clasicas: [
    {
      id: 4,
      name: "Classic Cheeseburger",
      description: "200g de carne de res premium, queso americano derretido, lechuga fresca, tomate en rodajas, cebolla, pepinillos y ketchup artesanal en pan de semillas.",
      price: 10.99,
      image: "assets/classic_burger.jpg",
      badge: null,
      category: "clasicas",
      featured: true
    },
    {
      id: 5,
      name: "BBQ Bacon Burger",
      description: "200g de carne Angus, queso cheddar ahumado, tocino crujiente, aros de cebolla, lechuga y nuestra salsa BBQ casera en pan brioche.",
      price: 12.99,
      image: "assets/special_burger_2.jpg",
      badge: "Popular",
      badgeType: "popular",
      category: "clasicas"
    },
    {
      id: 6,
      name: "Mushroom Swiss",
      description: "200g de carne de res, queso suizo derretido, champiñones salteados con mantequilla y ajo, rúcula baby y mayonesa de hierbas.",
      price: 12.49,
      image: "assets/classic_burger.jpg",
      badge: null,
      category: "clasicas"
    }
  ],
  veganas: [
    {
      id: 7,
      name: "Green Power Burger 🌱",
      description: "Patty de garbanzos y quinoa, aguacate fresco, lechuga orgánica, tomate cherry, aros de cebolla crujientes y mayonesa vegana de chipotle en pan integral.",
      price: 11.99,
      image: "assets/veggie_burger.jpg",
      badge: "Vegano",
      badgeType: "new",
      category: "veganas"
    },
    {
      id: 8,
      name: "Beyond Classic",
      description: "Patty Beyond Meat 200g, queso vegano fundido, lechuga, tomate, pepinillo, cebolla y ketchup artesanal en pan brioche vegano.",
      price: 13.49,
      image: "assets/veggie_burger.jpg",
      badge: "Plant-Based",
      badgeType: "new",
      category: "veganas"
    }
  ],
  sides: [
    {
      id: 9,
      name: "Papas Rústicas con Especias",
      description: "Papas cortadas a mano, sazonadas con pimentón ahumado, ajo y romero, servidas con dip de queso cheddar.",
      price: 5.99,
      image: "assets/sides_fries.jpg",
      badge: null,
      category: "sides"
    },
    {
      id: 10,
      name: "Aros de Cebolla Crujientes",
      description: "Aros de cebolla empanizados con panko, dorados a la perfección y servidos con salsa ranch casera.",
      price: 5.49,
      image: "assets/sides_fries.jpg",
      badge: null,
      category: "sides"
    },
    {
      id: 11,
      name: "Bastones de Yuca",
      description: "Yuca frita crocante por fuera, suave por dentro, espolvoreada con sal marina y acompañada de guacamole fresco.",
      price: 5.99,
      image: "assets/sides_fries.jpg",
      badge: "Nuevo",
      badgeType: "new",
      category: "sides"
    }
  ],
  bebidas: [
    {
      id: 12,
      name: "Malteada Oreo Monster",
      description: "Malteada cremosa de vainilla con galletas Oreo trituradas, crema batida, sirope de chocolate y toppings de brownie.",
      price: 7.99,
      image: "assets/hero_burger.jpg",
      badge: "Top",
      badgeType: "popular",
      category: "bebidas"
    },
    {
      id: 13,
      name: "Soda Artesanal de Jengibre",
      description: "Refresco artesanal con jengibre fresco, limón, miel orgánica y agua mineral. Refrescante y especiada.",
      price: 4.49,
      image: "assets/hero_burger.jpg",
      badge: null,
      category: "bebidas"
    },
    {
      id: 14,
      name: "Malteada Fresa Deluxe",
      description: "Leche entera, helado artesanal de fresa, fresas frescas, crema batida y sirope de fresa casero.",
      price: 7.49,
      image: "assets/hero_burger.jpg",
      badge: null,
      category: "bebidas"
    }
  ]
};

// ============================================
// CART STATE (persisted via sessionStorage)
// ============================================
let cart = JSON.parse(sessionStorage.getItem('fuegoburger_cart') || '[]');

function saveCart() {
  sessionStorage.setItem('fuegoburger_cart', JSON.stringify(cart));
}

// ============================================
// DOM INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Detect which page we're on
  const page = detectPage();

  if (page === 'index') {
    renderMenuPreview();
  } else if (page === 'menu') {
    renderMenu('todos');
    initCategoryTabs();
  }

  updateCartUI();
  initScrollAnimations();
  initNavbar();
  updateNavbarUser();
});

function detectPage() {
  const path = window.location.pathname;
  if (path.includes('menu.html'))   return 'menu';
  if (path.includes('login.html'))  return 'login';
  if (path.includes('points.html')) return 'points';
  return 'index'; // index.html or /
}

// ============================================
// MENU RENDERING
// ============================================
function getAllItems() {
  let items = [];
  Object.values(menuData).forEach(cat => { items = items.concat(cat); });
  return items;
}

function renderMenuPreview() {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  // Show only 3 featured items on the homepage
  const featured = getAllItems().filter(i => i.featured).slice(0, 3);
  grid.innerHTML = '';
  featured.forEach((item, index) => {
    grid.appendChild(createProductCard(item, index));
  });
  triggerCardAnimations();
}

function renderMenu(category) {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  let items = category === 'todos' ? getAllItems() : (menuData[category] || []);
  grid.innerHTML = '';
  items.forEach((item, index) => {
    grid.appendChild(createProductCard(item, index));
  });
  triggerCardAnimations();
}

function createProductCard(item, index) {
  const card = document.createElement('div');
  card.className = 'product-card scale-in';
  card.style.transitionDelay = `${index * 0.07}s`;
  card.innerHTML = `
    <div class="product-card-image">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      ${item.badge ? `<span class="product-badge ${item.badgeType || ''}">${item.badge}</span>` : ''}
    </div>
    <div class="product-card-body">
      <h3 class="product-name">${item.name}</h3>
      <p class="product-desc">${item.description}</p>
      <div class="product-footer">
        <div class="product-price"><span class="currency">$</span>${item.price.toFixed(2)}</div>
        <button class="btn-add" onclick="addToCart(${item.id})" aria-label="Agregar ${item.name}">
          <span class="icon-plus">+</span> Agregar
        </button>
      </div>
    </div>
  `;
  return card;
}

function triggerCardAnimations() {
  requestAnimationFrame(() => {
    document.querySelectorAll('.product-card.scale-in').forEach(card => {
      card.classList.add('visible');
    });
  });
}

// ============================================
// CATEGORY TABS (menu page)
// ============================================
function initCategoryTabs() {
  const tabs = document.querySelectorAll('.category-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.category);
    });
  });
}

// ============================================
// CART FUNCTIONS
// ============================================
function findItemById(id) {
  return getAllItems().find(item => item.id === id) || null;
}

function addToCart(itemId) {
  const item = findItemById(itemId);
  if (!item) return;
  const existing = cart.find(ci => ci.id === itemId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`🍔 ${item.name} agregado al pedido`);
}

function removeFromCart(itemId) {
  cart = cart.filter(ci => ci.id !== itemId);
  saveCart();
  updateCartUI();
}

function changeQty(itemId, delta) {
  const item = cart.find(ci => ci.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(itemId);
  } else {
    saveCart();
    updateCartUI();
  }
}

function updateCartUI() {
  const totalItems  = cart.reduce((s, ci) => s + ci.qty, 0);
  const totalPrice  = cart.reduce((s, ci) => s + ci.price * ci.qty, 0);

  // Badge count
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    countEl.textContent = totalItems;
    countEl.style.display = totalItems > 0 ? 'flex' : 'none';
  }

  // Total price
  const priceEl = document.getElementById('cart-total-price');
  if (priceEl) priceEl.textContent = `$${totalPrice.toFixed(2)}`;

  // Cart body
  const cartBody = document.getElementById('cart-body');
  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <span class="empty-icon">🛒</span>
        <p>Tu carrito está vacío</p>
        <p style="font-size:0.8rem;color:#6b6b6b;">Agrega algo delicioso del menú</p>
      </div>`;
    return;
  }

  cartBody.innerHTML = cart.map(ci => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${ci.image}" alt="${ci.name}">
      </div>
      <div class="cart-item-info">
        <h4>${ci.name}</h4>
        <p>$${(ci.price * ci.qty).toFixed(2)}</p>
      </div>
      <div class="cart-item-controls">
        <button onclick="changeQty(${ci.id}, -1)" aria-label="Reducir">−</button>
        <span class="qty">${ci.qty}</span>
        <button onclick="changeQty(${ci.id}, 1)" aria-label="Aumentar">+</button>
      </div>
    </div>
  `).join('');
}

function toggleCart() {
  const panel   = document.getElementById('cart-panel');
  const overlay = document.getElementById('cart-overlay');
  if (!panel) return;
  panel.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
  document.body.style.overflow = panel.classList.contains('active') ? 'hidden' : '';
}

function closeCart() {
  const panel   = document.getElementById('cart-panel');
  const overlay = document.getElementById('cart-overlay');
  if (panel)   panel.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================
// YOUTUBE VIDEO — change from URL input
// ============================================
function changeYouTubeVideo() {
  const input  = document.getElementById('yt-url-input');
  const iframe = document.getElementById('yt-player');
  if (!input || !iframe) return;

  const url = input.value.trim();
  if (!url) {
    showToast('⚠️ Ingresa una URL de YouTube válida');
    return;
  }

  // Extract video ID from various YouTube URL formats
  let videoId = null;
  const patterns = [
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) { videoId = match[1]; break; }
  }

  if (!videoId) {
    showToast('❌ No se encontró un ID de video válido en esa URL');
    return;
  }

  iframe.src = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
  input.value = '';
  showToast('▶ Video cargado correctamente');
}

// Allow pressing Enter in the URL input
document.addEventListener('DOMContentLoaded', () => {
  const ytInput = document.getElementById('yt-url-input');
  if (ytInput) {
    ytInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') changeYouTubeVideo();
    });
  }
});

// ============================================
// CHECKOUT (WhatsApp + PostgreSQL DB)
// ============================================
async function checkout() {
  if (cart.length === 0) {
    showToast('⚠️ Tu carrito está vacío');
    return;
  }
  const totalPrice = cart.reduce((s, ci) => s + ci.price * ci.qty, 0);
  const user = JSON.parse(localStorage.getItem('fuegoburger_user') || '{}');

  // Determine favorite item (most expensive / first item in cart)
  const favoriteItem = cart.reduce((prev, curr) => (curr.price > prev.price ? curr : prev), cart[0]);

  // Save order to PostgreSQL / Supabase
  try {
    const orderRes = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: user.name || 'Cliente',
        customer_email: user.email || '',
        customer_phone: user.phone || '',
        items: cart,
        total_price: totalPrice
      })
    });

    // Update points & favorite item in user profile
    if (user.email) {
      const ptsGained = Math.floor(totalPrice);
      const updRes = await fetch(`/api/users/${user.email}/points`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          points_to_add: ptsGained,
          favorite_item: favoriteItem ? favoriteItem.name : null
        })
      });
      if (updRes.ok) {
        const updUser = await updRes.json();
        // Update localStorage with latest points
        const stored = JSON.parse(localStorage.getItem('fuegoburger_user') || '{}');
        stored.points = updUser.points;
        stored.tier = updUser.tier;
        stored.favorite_item = updUser.favorite_item;
        localStorage.setItem('fuegoburger_user', JSON.stringify(stored));
        showToast(`🎉 +${ptsGained} puntos agregados a tu cuenta!`);
      }
    }
  } catch (e) {
    // Offline fallback — update points in localStorage
    if (user.email) {
      const ptsGained = Math.floor(totalPrice);
      user.points = (user.points || 0) + ptsGained;
      user.favorite_item = favoriteItem ? favoriteItem.name : user.favorite_item;
      localStorage.setItem('fuegoburger_user', JSON.stringify(user));
    }
  }

  let msg = '🍔 *Nuevo Pedido — Fuego Burger*\n\n';
  cart.forEach(ci => {
    msg += `• ${ci.name} x${ci.qty} — $${(ci.price * ci.qty).toFixed(2)}\n`;
  });
  msg += '\n\n¡Gracias por tu pedido! 🔥';
  window.open(`https://wa.me/50378921832?text=${encodeURIComponent(msg)}`, '_blank');
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.innerHTML = message;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ============================================
// MOBILE MENU
// ============================================
function toggleMobileMenu() {
  const navLinks  = document.getElementById('nav-links');
  const navToggle = document.querySelector('.nav-toggle');
  if (!navLinks) return;
  navLinks.classList.toggle('open');
  if (navToggle) navToggle.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
}

// Close mobile menu on nav link click
document.addEventListener('click', e => {
  if (e.target.closest('#nav-links a')) {
    const navLinks  = document.getElementById('nav-links');
    const navToggle = document.querySelector('.nav-toggle');
    if (navLinks)  navLinks.classList.remove('open');
    if (navToggle) navToggle.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ============================================
// SCROLL ANIMATIONS (IntersectionObserver)
// ============================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in').forEach(el => {
    observer.observe(el);
  });
}

// ============================================
// AUTH TAB SWITCHER (login.html)
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const tabs  = document.querySelectorAll('.auth-tab');
  const forms = document.querySelectorAll('.auth-form');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      tabs.forEach(t  => t.classList.remove('active'));
      forms.forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      const targetForm = document.getElementById(`${target}-form`);
      if (targetForm) targetForm.classList.add('active');
    });
  });
});

// ============================================
// NAVBAR USER STATE UPDATE
// ============================================
function updateNavbarUser() {
  const userJson = localStorage.getItem('fuegoburger_user');
  const navLinks = document.getElementById('nav-links');
  if (!navLinks) return;

  // Remove any existing user chip to avoid duplicates
  const existingChip = document.getElementById('nav-user-chip');
  if (existingChip) existingChip.remove();

  const links = navLinks.querySelectorAll('a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === 'login.html' || href === 'profile.html') {
      if (userJson) {
        const user = JSON.parse(userJson);
        const firstName = user.name ? user.name.split(' ')[0] : 'Perfil';
        link.href = 'profile.html';
        link.innerHTML = `👤 ${firstName}`;
        link.style.cssText = 'background: linear-gradient(135deg, #e85d04, #f48c06); color: #fff; padding: 6px 14px; border-radius: 50px; font-weight: 700; font-size: 0.85rem;';
        if (window.location.pathname.includes('profile.html')) {
          link.classList.add('active');
        }
      } else {
        link.href = 'login.html';
        link.innerHTML = 'Mi Cuenta';
        link.style.cssText = '';
      }
    }
  });
}

// ============================================
// AUTHENTICATION HANDLERS (Supabase DB)
// ============================================
async function handleLogin() {
  const emailInput = document.getElementById('login-email');
  const passInput  = document.getElementById('login-password');
  if (!emailInput || !passInput) return;

  const email    = emailInput.value.trim();
  const password = passInput.value;

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (!res.ok) {
      showToast(`⚠️ ${data.error || 'Error al iniciar sesión'}`);
      return;
    }

    localStorage.setItem('fuegoburger_user', JSON.stringify(data.user));
    localStorage.setItem('fuegoburger_user_name', data.user.name);
    showToast(`🔥 ¡Bienvenido de nuevo, ${data.user.name}!`);
    setTimeout(() => { window.location.href = 'index.html'; }, 1000);
  } catch (err) {
    // Fallback if offline
    const userName = email.split('@')[0] || 'Cliente';
    const fallbackUser = { name: userName, email: email, points: 100, tier: 'Bronce 🥉' };
    localStorage.setItem('fuegoburger_user', JSON.stringify(fallbackUser));
    localStorage.setItem('fuegoburger_user_name', userName);
    showToast(`🔥 ¡Bienvenido de nuevo, ${userName}!`);
    setTimeout(() => { window.location.href = 'index.html'; }, 1000);
  }
}

async function handleRegister() {
  const nameInput  = document.getElementById('register-name');
  const emailInput = document.getElementById('register-email');
  const phoneInput = document.getElementById('register-phone');
  const passInput  = document.getElementById('register-password');
  const confInput  = document.getElementById('register-confirm');

  if (!passInput || !confInput) return;
  if (passInput.value !== confInput.value) {
    showToast('⚠️ Las contraseñas no coinciden');
    return;
  }

  const payload = {
    name: nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Cliente',
    email: emailInput && emailInput.value.trim() ? emailInput.value.trim() : 'usuario@fuegoburger.com',
    phone: phoneInput && phoneInput.value.trim() ? phoneInput.value.trim() : '',
    password: passInput.value
  };

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) {
      showToast(`⚠️ ${data.error || 'Error al registrar'}`);
      return;
    }

    localStorage.setItem('fuegoburger_user', JSON.stringify(data.user));
    localStorage.setItem('fuegoburger_user_name', data.user.name);
    showToast(`🎉 ¡Cuenta creada con éxito! +100 Puntos de bienvenida 🔥`);
    setTimeout(() => { window.location.href = 'index.html'; }, 1000);
  } catch (err) {
    const fallbackUser = { name: payload.name, email: payload.email, points: 100, tier: 'Bronce 🥉' };
    localStorage.setItem('fuegoburger_user', JSON.stringify(fallbackUser));
    localStorage.setItem('fuegoburger_user_name', payload.name);
    showToast(`🎉 ¡Cuenta creada, ${payload.name}! +100 puntos de bienvenida 🔥`);
    setTimeout(() => { window.location.href = 'index.html'; }, 1000);
  }
}

function logoutUser() {
  localStorage.removeItem('fuegoburger_user');
  localStorage.removeItem('fuegoburger_user_name');
  showToast('👋 Has cerrado sesión correctamente');
  setTimeout(() => { window.location.href = 'index.html'; }, 1000);
}

// ============================================
// POINTS PAGE — Redeem helper
// ============================================
function redeemReward(rewardName, pointsCost) {
  const el = document.getElementById('user-points');
  if (!el) return;
  const current = parseInt(el.textContent) || 0;
  if (current >= pointsCost) {
    el.textContent = current - pointsCost;
    showToast(`🎉 ¡Canjeaste ${rewardName} por ${pointsCost} pts!`);
  } else {
    showToast(`⚠️ Necesitas ${pointsCost} pts (tienes ${current})`);
  }
}
