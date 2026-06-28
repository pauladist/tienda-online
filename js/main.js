/* ============================================================
   FASCO — main.js
   Único archivo JavaScript del proyecto.
   Cubre: datos de productos, carrito, auth, UI helpers.
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────
   1. DATOS — Catálogo de productos
───────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 1,
    name: 'Shiny Dress',
    brand: 'Amazon',
    category: 'women',
    price: 95.50,
    oldPrice: null,
    discount: null,
    badge: null,
    rating: 4,
    reviews: 0,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#D2B48C', '#111111'],
    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    ],
    description: 'Elegant shiny dress perfect for evening events. Silhouette cut with a luxurious finish.',
  },
  {
    id: 2,
    name: 'Long Dress',
    brand: 'Amazon',
    category: 'women',
    price: 95.50,
    oldPrice: null,
    discount: null,
    badge: null,
    rating: 4,
    reviews: 0,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#FFFFFF', '#F5E6CA'],
    img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80',
    ],
    description: 'Flowy long dress ideal for summer. Light fabric and timeless design.',
  },
  {
    id: 3,
    name: 'Full Sweater',
    brand: 'Amazon',
    category: 'women',
    price: 95.50,
    oldPrice: null,
    discount: null,
    badge: null,
    rating: 4,
    reviews: 0,
    sizes: ['S', 'M', 'L'],
    colors: ['#C4A882', '#D2691E'],
    img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    ],
    description: 'Cozy oversized knit sweater with a relaxed silhouette for cold-weather styling.',
  },
  {
    id: 4,
    name: 'White Dress',
    brand: 'Amazon',
    category: 'women',
    price: 95.50,
    oldPrice: null,
    discount: null,
    badge: null,
    rating: 5,
    reviews: 0,
    sizes: ['XS', 'S', 'M'],
    colors: ['#FFFFFF'],
    img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
    ],
    description: 'Minimalist white dress. Clean lines and refined cut for an effortlessly chic look.',
  },
  {
    id: 5,
    name: 'Colorful Dress',
    brand: 'Amazon',
    category: 'women',
    price: 95.50,
    oldPrice: null,
    discount: null,
    badge: null,
    rating: 4,
    reviews: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#FF6B9D', '#4ECDC4', '#FFE66D'],
    img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
    ],
    description: 'Bold floral-print wrap dress. Vibrant colors for a playful summer statement.',
  },
  {
    id: 6,
    name: 'White Shirt',
    brand: 'Amazon',
    category: 'women',
    price: 95.50,
    oldPrice: null,
    discount: null,
    badge: null,
    rating: 5,
    reviews: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#FFFFFF'],
    img: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80',
    ],
    description: 'Crisp white oversized shirt in premium cotton. A wardrobe essential.',
  },
  {
    id: 7,
    name: 'Denim Jacket',
    brand: 'FASCO',
    category: 'women',
    price: 39.00,
    oldPrice: 59.00,
    discount: '-34%',
    badge: 'SALE',
    rating: 4,
    reviews: 8,
    sizes: ['S', 'M', 'XL', 'XXL'],
    colors: ['#4A4A8A', '#111111', '#FFB6C1'],
    img: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=800&q=80',
      'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=800&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
      'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800&q=80',
    ],
    description: 'Oversized denim jacket with a bold graphic back. Street-style staple available in three colorways.',
  },
  {
    id: 8,
    name: 'Linen Blazer',
    brand: 'FASCO',
    category: 'men',
    price: 72.00,
    oldPrice: 95.00,
    discount: '-24%',
    badge: 'SALE',
    rating: 5,
    reviews: 12,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#D2B48C', '#808080', '#2F4F4F'],
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    ],
    description: 'Tailored linen blazer with a relaxed silhouette. Perfect for business casual or smart weekend looks.',
  },
  {
    id: 9,
    name: 'Cargo Pants',
    brand: 'FASCO',
    category: 'men',
    price: 58.00,
    oldPrice: null,
    discount: null,
    badge: 'NEW',
    rating: 4,
    reviews: 5,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['#556B2F', '#8B7355', '#111111'],
    img: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=800&q=80',
    ],
    description: 'Utility cargo pants with multiple pockets. Slim taper for a modern edge.',
  },
  {
    id: 10,
    name: 'Striped Tee',
    brand: 'FASCO',
    category: 'men',
    price: 24.00,
    oldPrice: null,
    discount: null,
    badge: null,
    rating: 4,
    reviews: 22,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#FFFFFF', '#000080'],
    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    ],
    description: 'Classic Breton-stripe tee in 100% organic cotton. A timeless weekend essential.',
  },
  {
    id: 11,
    name: 'Knit Cardigan',
    brand: 'FASCO',
    category: 'women',
    price: 64.00,
    oldPrice: 82.00,
    discount: '-22%',
    badge: 'SALE',
    rating: 5,
    reviews: 9,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#E8D5B7', '#C4A882', '#808080'],
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80',
    ],
    description: 'Chunky knit cardigan with button front. Warm and oversized for effortless layering.',
  },
  {
    id: 12,
    name: 'Slip Dress',
    brand: 'FASCO',
    category: 'women',
    price: 48.00,
    oldPrice: null,
    discount: null,
    badge: 'NEW',
    rating: 4,
    reviews: 3,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#2F4F4F', '#111111', '#8B0000'],
    img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
    ],
    description: 'Satin slip dress with adjustable straps. Minimalist and versatile — dress up or down.',
  },
];


/* ─────────────────────────────────────────
   2. LocalStorage — helpers
───────────────────────────────────────── */
const LS = {
  get: (key, fallback = null) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch { console.warn('localStorage unavailable'); }
  },
};


/* ─────────────────────────────────────────
   3. CARRITO — lógica completa
───────────────────────────────────────── */
const Cart = {

  /* Lee el carrito desde localStorage */
  get() {
    return LS.get('fasco_cart', []);
  },

  /* Guarda y dispara actualización de UI */
  save(cart) {
    LS.set('fasco_cart', cart);
    Cart.updateBadges();
    Cart.renderOffcanvas();
  },

  /* Agrega un item. Si ya existe la combinación producto+talle+color, suma cantidad */
  add(productId, size, color, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const cart  = Cart.get();
    const key   = `${productId}__${size}__${color}`;
    const existing = cart.find(i => i.key === key);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        productId,
        name: product.name,
        img:  product.img,
        price: product.price,
        size,
        color,
        qty,
      });
    }

    Cart.save(cart);
    Cart.showToast(product.name);
  },

  /* Elimina un item por key */
  remove(key) {
    const cart = Cart.get().filter(i => i.key !== key);
    Cart.save(cart);
  },

  /* Modifica cantidad (+1 / -1). Si llega a 0, elimina */
  changeQty(key, delta) {
    const cart = Cart.get();
    const item = cart.find(i => i.key === key);
    if (!item) return;
    item.qty = Math.max(0, item.qty + delta);
    if (item.qty === 0) {
      Cart.save(cart.filter(i => i.key !== key));
    } else {
      Cart.save(cart);
    }
  },

  /* Vacía el carrito completo */
  clear() {
    Cart.save([]);
  },

  /* Total de unidades (para el badge) */
  totalUnits() {
    return Cart.get().reduce((acc, i) => acc + i.qty, 0);
  },

  /* Subtotal en $  */
  subtotal() {
    return Cart.get().reduce((acc, i) => acc + i.price * i.qty, 0);
  },

  /* Actualiza todos los badges de cantidad en la navbar */
  updateBadges() {
    const total = Cart.totalUnits();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = total;
      el.style.display = total > 0 ? 'flex' : 'none';
    });
  },

  /* Renderiza el contenido del offcanvas del carrito */
  renderOffcanvas() {
    const cart        = Cart.get();
    const listEl      = document.getElementById('cartItemsList');
    const emptyEl     = document.getElementById('cartEmpty');
    const summaryEl   = document.getElementById('cartSummary');
    const totalEl     = document.getElementById('cartTotal');
    const totalFinalEl = document.getElementById('cartTotalFinal');

    if (!listEl) return;   // el offcanvas no está en esta página

    if (cart.length === 0) {
      listEl.innerHTML = '';
      if (emptyEl)   emptyEl.style.display   = 'block';
      if (summaryEl) summaryEl.style.display  = 'none';
      return;
    }

    if (emptyEl)   emptyEl.style.display   = 'none';
    if (summaryEl) summaryEl.style.display  = 'block';

    listEl.innerHTML = cart.map(item => /* html */`
      <div class="cart-item" data-key="${item.key}">

        <!-- Imagen -->
        <div class="cart-item-img">
          <img
            src="${item.img}"
            alt="${item.name}"
            onerror="this.src='https://placehold.co/72x90/f7f7f7/888?text=IMG'"
          >
        </div>

        <!-- Info -->
        <div class="flex-grow-1 min-width-0">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-variant">
            Talle: <strong>${item.size}</strong>
            &nbsp;·&nbsp;
            Color: <span
              style="display:inline-block;width:11px;height:11px;border-radius:50%;
                     background:${item.color};border:1.5px solid rgba(0,0,0,.15);
                     vertical-align:middle"
            ></span>
          </div>

          <!-- Qty + precio -->
          <div class="d-flex align-items-center justify-content-between mt-2">
            <div class="cart-qty-selector">
              <button
                class="cart-qty-btn"
                aria-label="Decrease"
                onclick="Cart.changeQty('${item.key}', -1)"
              >−</button>
              <span class="cart-qty-display">${item.qty}</span>
              <button
                class="cart-qty-btn"
                aria-label="Increase"
                onclick="Cart.changeQty('${item.key}', 1)"
              >+</button>
            </div>
            <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
          </div>
        </div>

        <!-- Eliminar -->
        <button
          class="cart-item-remove"
          aria-label="Remove item"
          onclick="Cart.remove('${item.key}')"
        ><i class="bi bi-x"></i></button>

      </div>
    `).join('');

    const sub = Cart.subtotal();
    if (totalEl)      totalEl.textContent      = `$${sub.toFixed(2)}`;
    if (totalFinalEl) totalFinalEl.textContent  = `$${sub.toFixed(2)}`;
  },

  /* Toast "añadido al carrito" */
  showToast(productName) {
    const toastEl = document.getElementById('addedToast');
    if (!toastEl) return;
    const bodyEl = toastEl.querySelector('.toast-body');
    if (bodyEl) bodyEl.innerHTML = `<i class="bi bi-check-circle me-2"></i><strong>${productName}</strong> agregado al carrito`;
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 });
    toast.show();
  },

  /* Abre el offcanvas del carrito */
  openOffcanvas() {
    const el = document.getElementById('cartOffcanvas');
    if (!el) return;
    Cart.renderOffcanvas();
    bootstrap.Offcanvas.getOrCreateInstance(el).show();
  },
};

/* Exponer Cart globalmente para los onclick inline */
window.Cart = Cart;


/* ─────────────────────────────────────────
   4. WISHLIST
───────────────────────────────────────── */
const Wishlist = {
  get()          { return LS.get('fasco_wishlist', []); },
  has(id)        { return Wishlist.get().includes(id); },
  toggle(id) {
    let wl = Wishlist.get();
    wl = wl.includes(id) ? wl.filter(x => x !== id) : [...wl, id];
    LS.set('fasco_wishlist', wl);
    return wl.includes(id);
  },
};
window.Wishlist = Wishlist;


/* ─────────────────────────────────────────
   5. AUTH — Login / Registro / Sesión
───────────────────────────────────────── */
const Auth = {
  getUser()  { return LS.get('fasco_user', null); },
  getUsers() { return LS.get('fasco_users', []); },

  login(email, password) {
    // Credenciales demo siempre válidas
    if (email === 'demo@styles.com' && password === 'demo123') {
      LS.set('fasco_user', { nombre: 'Demo', apellido: 'User', email });
      return true;
    }
    const user = Auth.getUsers().find(u => u.email === email && u.password === password);
    if (user) {
      LS.set('fasco_user', user);
      return true;
    }
    return false;
  },

  register(data) {
    const users = Auth.getUsers();
    if (users.find(u => u.email === data.email)) return false; // ya existe
    users.push(data);
    LS.set('fasco_users', users);
    return true;
  },

  logout() {
    localStorage.removeItem('fasco_user');
    window.location.href = 'login.html';
  },

  /* Actualiza la navbar según si hay sesión activa */
  updateNavbar() {
    const user = Auth.getUser();
    document.querySelectorAll('.nav-login-link').forEach(el => {
      el.style.display = user ? 'none' : '';
    });
    document.querySelectorAll('.nav-user-menu').forEach(el => {
      el.style.display = user ? 'block' : 'none';
      const label = el.querySelector('.user-name-label');
      if (label) label.textContent = user ? (user.nombre || user.email) : '';
    });
  },
};

/* Exponer logout para onclick inline */
window.logoutUser = Auth.logout.bind(Auth);


/* ─────────────────────────────────────────
   6. UI HELPERS — Tarjetas de producto
───────────────────────────────────────── */

/** Genera el HTML de una tarjeta de producto */
function buildProductCard(product) {
  const stars   = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
  const badge   = product.badge
    ? `<span class="badge-${product.badge === 'SALE' ? 'sale' : 'new'}">${product.badge}</span>`
    : '';
  const oldPrice = product.oldPrice
    ? `<span class="price-old">$${product.oldPrice.toFixed(2)}</span>`
    : '';
  const discount = product.discount
    ? `<span class="price-discount">${product.discount}</span>`
    : '';
  const colors = product.colors.map((c, i) =>
    `<span class="color-dot${i === 0 ? ' active' : ''}" style="background:${c}" title="${c}"></span>`
  ).join('');

  return /* html */`
    <div
      class="product-card"
      onclick="window.location.href='producto.html?id=${product.id}'"
    >
      <div class="product-img-wrap">
        ${badge}
        <img
          src="${product.img}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.src='https://placehold.co/400x530/f7f7f7/888?text=FASCO'"
        >
        <div class="product-actions">
          <button
            class="btn-quick-add"
            onclick="event.stopPropagation(); quickAdd(${product.id})"
          >Agregar</button>
          <button
            class="btn-wishlist-card"
            onclick="event.stopPropagation(); toggleWishlistCard(this, ${product.id})"
          >
            <i class="bi bi-heart${Wishlist.has(product.id) ? '-fill text-danger' : ''}"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-brand">${product.brand}</div>
        <div class="d-flex justify-content-between align-items-center">
          <div class="product-price">
            <span class="price-current">$${product.price.toFixed(2)}</span>
            ${oldPrice}${discount}
          </div>
          <span class="stars">${stars}</span>
        </div>
        <div class="product-colors mt-1">${colors}</div>
        ${product.reviews > 0
          ? `<div class="review-count mt-1">${product.reviews} reviews</div>`
          : ''}
      </div>
    </div>
  `;
}

/** Quick-add: agrega con el primer talle/color y abre el carrito */
function quickAdd(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  Cart.add(productId, p.sizes[0], p.colors[0]);
  Cart.openOffcanvas();
}
window.quickAdd = quickAdd;

/** Toggle wishlist desde la tarjeta */
function toggleWishlistCard(btn, productId) {
  const added = Wishlist.toggle(productId);
  const icon  = btn.querySelector('i');
  icon.className = added ? 'bi bi-heart-fill text-danger' : 'bi bi-heart';
}
window.toggleWishlistCard = toggleWishlistCard;


/* ─────────────────────────────────────────
   7. PÁGINA: index.html  (Home)
───────────────────────────────────────── */
function initHome() {
  const grid = document.getElementById('homeProductsGrid');
  if (!grid) return;

  /* Categoría activa por defecto: women */
  let activeCategory = 'women';

  function renderHomeProducts(category) {
    let list = PRODUCTS;

    if (category === 'sale' || category === 'ofertas')   list = PRODUCTS.filter(p => p.badge === 'SALE');
    else if (category === 'men')  list = PRODUCTS.filter(p => p.category === 'men');
    else if (category === 'women') list = PRODUCTS.filter(p => p.category === 'women');
    // acc / menacc: sin datos reales → mostramos todos
    list = list.slice(0, 6); // máximo 6 en home

    grid.innerHTML = list.length
      ? list.map(p => `<div class="col-6 col-md-4">${buildProductCard(p)}</div>`).join('')
      : `<div class="col-12 text-center py-4" style="color:var(--clr-gray-500);font-size:13px">No products in this category yet.</div>`;
  }

  renderHomeProducts(activeCategory);

  /* Tabs de categoría */
  document.querySelectorAll('.cat-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderHomeProducts(btn.dataset.cat);
    });
  });
}


/* ─────────────────────────────────────────
   8. PÁGINA: shop.html  (Catálogo)
───────────────────────────────────────── */
function initShop() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  /* Estado de filtros */
  const state = {
    search:   '',
    price:    null,   // [min, max] | null
    category: null,   // 'men' | 'women' | null
    sort:     'best',
    view:     'grid', // 'grid' | 'list' | 'grid4'
  };

  /* Render inicial de todos los productos */
  function renderGrid() {
    let list = [...PRODUCTS];

    /* Filtro búsqueda */
    if (state.search) {
      const q = state.search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }

    /* Filtro precio */
    if (state.price) {
      const [min, max] = state.price;
      list = list.filter(p => p.price >= min && p.price <= max);
    }

    /* Filtro categoría */
    if (state.category) {
      list = list.filter(p => p.category === state.category);
    }

    /* Ordenamiento */
    if (state.sort === 'price-asc')  list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'sale')       list.sort((a, b) => (b.badge === 'SALE' ? 1 : 0) - (a.badge === 'SALE' ? 1 : 0));
    if (state.sort === 'newest')     list.sort((a, b) => (b.badge === 'NEW' ? 1 : 0) - (a.badge === 'NEW' ? 1 : 0));

    /* Columnas según vista */
    const colClass = {
      grid:  'col-6 col-md-4',
      list:  'col-12',
      grid4: 'col-6 col-md-3',
    }[state.view] || 'col-6 col-md-4';

    const noResults = document.getElementById('noResults');
    const countEl   = document.getElementById('resultsCount');
    const pagination = document.getElementById('paginationWrap');

    if (list.length === 0) {
      grid.innerHTML = '';
      if (noResults)  noResults.style.display  = 'block';
      if (pagination) pagination.style.display = 'none';
    } else {
      if (noResults)  noResults.style.display  = 'none';
      if (pagination) pagination.style.display = '';
      grid.innerHTML = list.map(p =>
        `<div class="${colClass}">${buildProductCard(p)}</div>`
      ).join('');
    }

    if (countEl) countEl.textContent = `Mostrando ${list.length} producto${list.length !== 1 ? 's' : ''}`;
  }

  /* ── Búsqueda ── */
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value.trim();
      renderGrid();
    });
  }

  /* ── Sort select ── */
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderGrid();
    });
  }

  /* ── Filtros de precio (radio) ── */
  document.querySelectorAll('input[name="price"]').forEach(radio => {
    radio.addEventListener('change', () => {
      if (radio.checked) {
        const [min, max] = radio.value.split('-').map(Number);
        state.price = [min, max];
      } else {
        state.price = null;
      }
      renderGrid();
    });
  });

  /* ── Filtro talle ── */
  document.querySelectorAll('.size-btn[data-size]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      renderGrid();
    });
  });

  /* ── Filtro color swatch ── */
  document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
      renderGrid();
    });
  });

  /* ── Vista (grid / list / grid4) ── */
  window.setView = function (btn, mode) {
    document.querySelectorAll('.view-toggle button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.view = mode;
    renderGrid();
  };

  /* ── Clear all ── */
  window.clearAllFilters = function () {
    state.search   = '';
    state.price    = null;
    state.category = null;
    if (searchInput) searchInput.value = '';
    document.querySelectorAll('input[name="price"]').forEach(r => r.checked = false);
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
    renderGrid();
  };

  /* ── Verificar URL param sort=sale ── */
  const params = new URLSearchParams(window.location.search);
  if (params.get('sort') === 'sale') {
    state.sort = 'sale';
    if (sortSelect) sortSelect.value = 'sale';
  }

  /* Render inicial */
  renderGrid();
}


/* ─────────────────────────────────────────
   9. PÁGINA: producto.html  (Detalle)
───────────────────────────────────────── */
function initProducto() {
  /* Detectar id por URL param */
  const params    = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id')) || 7;
  const product   = PRODUCTS.find(p => p.id === productId) || PRODUCTS[6];

  if (!product) return;

  /* ── Poblar datos del producto ── */
  const titleEls = document.querySelectorAll('.product-detail-title, #breadcrumbProduct');
  titleEls.forEach(el => { el.textContent = product.name; });

  /* Precio */
  const priceEl = document.querySelector('.detail-price-current');
  if (priceEl) priceEl.textContent = `$${product.price.toFixed(2)}`;
  const oldPriceEl = document.querySelector('.detail-price-old');
  if (oldPriceEl) oldPriceEl.textContent = product.oldPrice ? `$${product.oldPrice.toFixed(2)}` : '';
  if (!product.oldPrice && oldPriceEl) oldPriceEl.style.display = 'none';
  const saleEl = document.querySelector('.badge-detail-sale');
  if (saleEl) {
    if (product.discount) { saleEl.textContent = product.discount; saleEl.style.display = ''; }
    else saleEl.style.display = 'none';
  }

  /* Imagen principal */
  const mainImg = document.getElementById('mainProductImg');
  if (mainImg && product.images.length) mainImg.src = product.images[0];

  /* Thumbnails */
  const thumbGallery = document.querySelector('.thumb-gallery');
  if (thumbGallery && product.images.length) {
    thumbGallery.innerHTML = product.images.map((src, i) => /* html */`
      <div
        class="thumb-item${i === 0 ? ' active' : ''}"
        onclick="changeMainImg(this, '${src}')"
      >
        <img src="${src.replace('w=800', 'w=200')}" alt="thumb ${i + 1}">
      </div>
    `).join('');
  }

  /* Talles */
  const sizeOptions = document.getElementById('sizeOptions');
  if (sizeOptions) {
    sizeOptions.innerHTML = product.sizes.map((s, i) => /* html */`
      <button
        class="size-btn${i === 0 ? ' active' : ''}"
        data-size="${s}"
        onclick="selectSize(this)"
      >${s}</button>
    `).join('');
  }

  /* Colores */
  const colorOptions = document.getElementById('colorOptions');
  if (colorOptions) {
    colorOptions.innerHTML = product.colors.map((c, i) => /* html */`
      <span
        class="color-swatch${i === 0 ? ' active' : ''}"
        style="background:${c}"
        title="${c}"
        data-color="${c}"
        onclick="selectColor(this, '${c}')"
      ></span>
    `).join('');
  }

  /* Descripción */
  const descEl = document.querySelector('#tabDesc p');
  if (descEl && product.description) descEl.textContent = product.description;

  /* Estrellas */
  const starsEl = document.querySelector('.product-detail .stars');
  if (starsEl) starsEl.textContent = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);

  /* ── Interactividad galería ── */
  window.changeMainImg = function (thumb, src) {
    document.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    if (mainImg) mainImg.src = src;
  };

  /* ── Interactividad talle ── */
  window.selectSize = function (btn) {
    document.querySelectorAll('#sizeOptions .size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  };

  /* ── Interactividad color ── */
  window.selectColor = function (el) {
    document.querySelectorAll('#colorOptions .color-swatch').forEach(s => s.classList.remove('active'));
    el.classList.add('active');
  };

  /* ── Cantidad ── */
  let qty = 1;
  const qtyDisplay = document.getElementById('qtyDisplay');

  window.changeQty = function (delta) {
    qty = Math.max(1, qty + delta);
    if (qtyDisplay) qtyDisplay.textContent = qty;
  };

  /* ── Agregar al carrito ── */
  window.handleAddToCart = function () {
    const sizeBtn   = document.querySelector('#sizeOptions .size-btn.active');
    const colorEl   = document.querySelector('#colorOptions .color-swatch.active');
    const size  = sizeBtn  ? sizeBtn.dataset.size      : product.sizes[0];
    const color = colorEl  ? colorEl.dataset.color     : product.colors[0];
    Cart.add(product.id, size, color, qty);
    Cart.openOffcanvas();
  };

  /* ── Wishlist en detalle ── */
  window.toggleWishlistDetail = function () {
    const added = Wishlist.toggle(product.id);
    document.querySelectorAll('.btn-wishlist-detail i, #wishlistBtn i').forEach(icon => {
      icon.className = added ? 'bi bi-heart-fill' : 'bi bi-heart';
      icon.style.color = added ? 'var(--clr-accent)' : '';
    });
  };
  /* Estado inicial del botón wishlist */
  if (Wishlist.has(product.id)) {
    document.querySelectorAll('.btn-wishlist-detail i, #wishlistBtn i').forEach(icon => {
      icon.className = 'bi bi-heart-fill';
      icon.style.color = 'var(--clr-accent)';
    });
  }

  /* ── Countdown timer ── */
  let secs = 60 * 28 + 47; // 28:47 como en el Figma
  const cdH = document.getElementById('cdHours');
  const cdM = document.getElementById('cdMins');
  const cdS = document.getElementById('cdSecs');

  function tickCountdown() {
    if (secs <= 0) { secs = 3600; return; }
    secs--;
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (cdH) cdH.textContent = String(h).padStart(2, '0');
    if (cdM) cdM.textContent = String(m).padStart(2, '0');
    if (cdS) cdS.textContent = String(s).padStart(2, '0');
  }
  setInterval(tickCountdown, 1000);

  /* ── Productos relacionados ── */
  const relatedGrid = document.getElementById('relatedProductsGrid');
  if (relatedGrid) {
    const related = PRODUCTS
      .filter(p => p.id !== product.id && p.category === product.category)
      .slice(0, 4);
    relatedGrid.innerHTML = related.map(p =>
      `<div class="col-6 col-md-3">${buildProductCard(p)}</div>`
    ).join('');
  }
}


/* ─────────────────────────────────────────
   10. PÁGINA: login.html
───────────────────────────────────────── */
function initLogin() {
  /* Cambio de tab login ↔ signup */
  window.showTab = function (tab) {
    const isLogin = tab === 'login';
    const formLogin  = document.getElementById('formLogin');
    const formSignup = document.getElementById('formSignup');
    const tabLoginBtn  = document.getElementById('tabLoginBtn');
    const tabSignupBtn = document.getElementById('tabSignupBtn');
    if (formLogin)  formLogin.style.display  = isLogin ? 'block' : 'none';
    if (formSignup) formSignup.style.display = isLogin ? 'none'  : 'block';
    if (tabLoginBtn)  tabLoginBtn.classList.toggle('active', isLogin);
    if (tabSignupBtn) tabSignupBtn.classList.toggle('active', !isLogin);
  };

  /* Si venía con #signup en la URL, abrir tab signup */
  if (window.location.hash === '#signup') window.showTab('signup');

  /* Mostrar/ocultar contraseña */
  window.togglePw = function (inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const icon = btn.querySelector('i');
    if (input.type === 'password') {
      input.type = 'text';
      if (icon) icon.className = 'bi bi-eye-slash';
    } else {
      input.type = 'password';
      if (icon) icon.className = 'bi bi-eye';
    }
  };

  /* Strength meter de contraseña */
  const pwInput = document.getElementById('signupPassword');
  if (pwInput) {
    pwInput.addEventListener('input', function () {
      const wrap  = document.getElementById('strengthWrap');
      const bar   = document.getElementById('strengthBar');
      const label = document.getElementById('strengthLabel');
      if (!this.value) { if (wrap) wrap.style.display = 'none'; return; }
      if (wrap) wrap.style.display = 'block';
      let score = 0;
      if (this.value.length >= 8)        score++;
      if (/[A-Z]/.test(this.value))      score++;
      if (/[0-9]/.test(this.value))      score++;
      if (/[^A-Za-z0-9]/.test(this.value)) score++;
      const levels = [
        { w: '25%', c: '#e74c3c', t: 'Weak' },
        { w: '50%', c: '#e67e22', t: 'Fair' },
        { w: '75%', c: '#f1c40f', t: 'Good' },
        { w: '100%', c: '#27ae60', t: 'Strong' },
      ];
      const lvl = levels[score - 1] || levels[0];
      if (bar)   { bar.style.width = lvl.w; bar.style.background = lvl.c; }
      if (label) { label.textContent = lvl.t; label.style.color = lvl.c; }
    });
  }

  /* ── Login ── */
  window.handleLogin = function () {
    const email    = document.getElementById('loginEmail')?.value.trim() || '';
    const password = document.getElementById('loginPassword')?.value || '';
    const emailEl  = document.getElementById('loginEmail');
    const passEl   = document.getElementById('loginPassword');
    const errorEl  = document.getElementById('loginError');
    let valid = true;

    emailEl?.classList.remove('is-invalid');
    passEl?.classList.remove('is-invalid');
    errorEl?.classList.add('d-none');

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailEl?.classList.add('is-invalid'); valid = false;
    }
    if (!password) {
      passEl?.classList.add('is-invalid'); valid = false;
    }
    if (!valid) return;

    if (Auth.login(email, password)) {
      window.location.href = 'index.html';
    } else {
      errorEl?.classList.remove('d-none');
    }
  };

  /* ── Registro ── */
  window.handleSignup = function () {
    const fields = {
      nombre:   document.getElementById('signupNombre'),
      apellido: document.getElementById('signupApellido'),
      email:    document.getElementById('signupEmail'),
      password: document.getElementById('signupPassword'),
      confirm:  document.getElementById('signupConfirm'),
    };
    const successEl = document.getElementById('signupSuccess');
    const errorEl   = document.getElementById('signupError');
    const confirmErr = document.getElementById('confirmError');
    let valid = true;

    /* Reset */
    Object.values(fields).forEach(el => el?.classList.remove('is-invalid'));
    successEl?.classList.add('d-none');
    errorEl?.classList.add('d-none');
    if (confirmErr) confirmErr.style.display = 'none';

    if (!fields.nombre?.value.trim())   { fields.nombre?.classList.add('is-invalid');   valid = false; }
    if (!fields.apellido?.value.trim()) { fields.apellido?.classList.add('is-invalid'); valid = false; }
    if (!fields.email?.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email?.value || '')) {
      fields.email?.classList.add('is-invalid'); valid = false;
    }
    if (!fields.password?.value || fields.password.value.length < 8) {
      fields.password?.classList.add('is-invalid'); valid = false;
    }
    if (fields.password?.value !== fields.confirm?.value) {
      fields.confirm?.classList.add('is-invalid');
      if (confirmErr) confirmErr.style.display = 'block';
      valid = false;
    }
    if (!document.getElementById('agreeTerms')?.checked) {
      alert('Aceptá los Términos de servicio para continuar.');
      valid = false;
    }
    if (!valid) return;

    const registered = Auth.register({
      nombre:   fields.nombre.value.trim(),
      apellido: fields.apellido.value.trim(),
      email:    fields.email.value.trim(),
      password: fields.password.value,
    });

    if (!registered) {
      errorEl?.classList.remove('d-none');
      return;
    }
    successEl?.classList.remove('d-none');
    Object.values(fields).forEach(el => { if (el) el.value = ''; });
  };

  /* Enter key */
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const loginVisible = document.getElementById('formLogin')?.style.display !== 'none';
    if (loginVisible) window.handleLogin();
    else window.handleSignup();
  });
}


/* ─────────────────────────────────────────
   11. PÁGINA: dashboard.html
───────────────────────────────────────── */
function initDashboard() {
  const sectionOverview  = document.getElementById('sectionOverview');
  if (!sectionOverview) return; // no es el dashboard

  /* Datos de productos del dashboard (con persistencia) */
  let dashProducts = LS.get('fasco_dash_products', null) || [
    { name: 'Denim Jacket',   category: "Women's", price: 39.00, stock: 24, status: 'active', img: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=100&q=80' },
    { name: 'Linen Blazer',   category: "Men's",   price: 72.00, stock: 12, status: 'active', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
    { name: 'Cargo Pants',    category: "Men's",   price: 58.00, stock: 0,  status: 'out',    img: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=100&q=80' },
    { name: 'Knit Cardigan',  category: "Women's", price: 64.00, stock: 8,  status: 'active', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=100&q=80' },
    { name: 'Slip Dress',     category: "Women's", price: 48.00, stock: 0,  status: 'draft',  img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=100&q=80' },
    { name: 'Striped Tee',    category: "Men's",   price: 24.00, stock: 45, status: 'active', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80' },
  ];

  function saveDash() { LS.set('fasco_dash_products', dashProducts); }

  /* ── Navegación entre secciones ── */
  const sectionMap = {
    overview:   'sectionOverview',
    products:   'sectionProducts',
    addProduct: 'sectionAddProduct',
    orders:     'sectionOrders',
    customers:  'sectionCustomers',
    stats:      'sectionStats',
  };
  const titleMap = {
    overview: 'Resumen', products: 'Productos', addProduct: 'Agregar producto',
    orders: 'Pedidos', customers: 'Clientes', stats: 'Estadísticas',
  };

  window.showSection = function (name) {
    Object.values(sectionMap).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    const target = document.getElementById(sectionMap[name]);
    if (target) target.style.display = 'block';

    // Marcar sidebar link activo
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    const activeLink = [...document.querySelectorAll('.sidebar-link')].find(l =>
      l.getAttribute('onclick') && l.getAttribute('onclick').includes(name)
    );
    if (activeLink) activeLink.classList.add('active');

    const titleEl = document.getElementById('sectionTitle');
    if (titleEl) titleEl.textContent = titleMap[name] || name;
    const titleMobileEl = document.getElementById('sectionTitleMobile');
    if (titleMobileEl) titleMobileEl.textContent = titleMap[name] || name;

    if (name === 'products') renderProductsTable();

    // Cerrar sidebar mobile al navegar
    const sidebar = document.getElementById('dashSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar && window.innerWidth < 992) {
      sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('show');
      document.body.style.overflow = '';
    }
  };

  /* ── Tabla de productos ── */
  function renderProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    const statusClass = { active: 'badge-active', out: 'badge-out', draft: 'badge-draft' };
    const statusLabel = { active: 'Activo', out: 'Sin stock', draft: 'Borrador' };

    tbody.innerHTML = dashProducts.map((p, i) => /* html */`
      <tr>
        <td>
          <div class="d-flex align-items-center gap-2">
            <img
              src="${p.img}"
              alt="${p.name}"
              class="product-thumb-table"
              onerror="this.style.background='#f7f7f7'"
            >
            <span style="font-size:13px;font-weight:500">${p.name}</span>
          </div>
        </td>
        <td style="color:var(--clr-gray-500)">${p.category}</td>
        <td><strong>$${p.price.toFixed(2)}</strong></td>
        <td style="color:${p.stock === 0 ? 'var(--clr-accent)' : 'inherit'}">
          ${p.stock === 0 ? 'Out of stock' : p.stock + ' units'}
        </td>
        <td><span class="badge-status ${statusClass[p.status]}">${statusLabel[p.status]}</span></td>
        <td>
          <div class="d-flex gap-1">
            <button class="btn-sm-icon" title="Edit"   onclick="openEditModal(${i})"><i class="bi bi-pencil"></i></button>
            <button class="btn-sm-icon danger" title="Delete" onclick="deleteProduct(${i})"><i class="bi bi-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  window.deleteProduct = function (i) {
    if (!confirm(`¿Eliminás el producto "${dashProducts[i].name}"?`)) return;
    dashProducts.splice(i, 1);
    saveDash();
    renderProductsTable();
  };

  /* ── Modal editar ── */
  window.openEditModal = function (i) {
    const p = dashProducts[i];
    document.getElementById('editProdIndex').value  = i;
    document.getElementById('editProdName').value   = p.name;
    document.getElementById('editProdPrice').value  = p.price;
    document.getElementById('editProdStock').value  = p.stock;
    document.getElementById('editProdStatus').value = p.status;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('editProductModal')).show();
  };

  window.saveEditProduct = function () {
    const i = parseInt(document.getElementById('editProdIndex').value);
    dashProducts[i].name   = document.getElementById('editProdName').value.trim();
    dashProducts[i].price  = parseFloat(document.getElementById('editProdPrice').value) || 0;
    dashProducts[i].stock  = parseInt(document.getElementById('editProdStock').value) || 0;
    dashProducts[i].status = document.getElementById('editProdStatus').value;
    saveDash();
    bootstrap.Modal.getInstance(document.getElementById('editProductModal')).hide();
    renderProductsTable();
  };

  /* ── Agregar producto ── */
  /* Preview en tiempo real */
  const fields = { name: 'prodName', price: 'prodPrice', category: 'prodCategory', img: 'prodImg' };
  document.getElementById(fields.name)?.addEventListener('input', function () {
    const el = document.getElementById('prodNamePreview');
    if (el) el.textContent = this.value || 'Product Name';
  });
  document.getElementById(fields.price)?.addEventListener('input', function () {
    const el = document.getElementById('prodPricePreview');
    if (el) el.textContent = this.value ? `$${parseFloat(this.value).toFixed(2)}` : '$0.00';
  });
  document.getElementById(fields.category)?.addEventListener('change', function () {
    const el = document.getElementById('prodCatPreview');
    if (el) el.textContent = this.value || 'Category';
  });
  document.getElementById(fields.img)?.addEventListener('input', function () {
    const el = document.getElementById('prodImgPreview');
    if (el && this.value) el.src = this.value;
  });

  window.handleAddProduct = function () {
    const name     = document.getElementById('prodName')?.value.trim() || '';
    const category = document.getElementById('prodCategory')?.value || '';
    const price    = parseFloat(document.getElementById('prodPrice')?.value) || 0;
    const stock    = parseInt(document.getElementById('prodStock')?.value)   || 0;
    const img      = document.getElementById('prodImg')?.value
                     || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&q=80';
    const active   = document.getElementById('prodActive')?.checked ?? true;

    if (!name || !category || !price) {
      alert('Completá los campos obligatorios: Nombre, Categoría y Precio.');
      return;
    }

    dashProducts.unshift({ name, category, price, stock, img, status: active ? 'active' : 'draft' });
    saveDash();

    /* Éxito */
    document.getElementById('productFormSuccess')?.classList.remove('d-none');
    const addedWrap = document.getElementById('addedProductsWrap');
    if (addedWrap) addedWrap.style.display = 'block';

    const tbody = document.getElementById('addedProductsList');
    if (tbody) {
      tbody.innerHTML = /* html */`
        <tr>
          <td><strong>${name}</strong></td>
          <td style="color:var(--clr-gray-500)">${category}</td>
          <td>$${price.toFixed(2)}</td>
          <td><span class="badge-status ${active ? 'badge-active' : 'badge-draft'}">${active ? 'Active' : 'Draft'}</span></td>
          <td><button class="btn-sm-icon" onclick="showSection('products')"><i class="bi bi-arrow-right"></i></button></td>
        </tr>` + tbody.innerHTML;
    }

    window.clearProductForm();
  };

  window.clearProductForm = function () {
    ['prodName','prodBrand','prodPrice','prodOldPrice','prodDesc','prodImg','prodStock'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const cat = document.getElementById('prodCategory');
    if (cat) cat.value = '';
    const nameP  = document.getElementById('prodNamePreview');
    const catP   = document.getElementById('prodCatPreview');
    const priceP = document.getElementById('prodPricePreview');
    const imgP   = document.getElementById('prodImgPreview');
    if (nameP)  nameP.textContent  = 'Nombre del producto';
    if (catP)   catP.textContent   = 'Categoría';
    if (priceP) priceP.textContent = '$0.00';
    if (imgP)   imgP.src = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80';
  };
}


/* ─────────────────────────────────────────
   12. BOOTSTRAP OFFCANVAS — Botones del
       carrito (presentes en todas las páginas)
───────────────────────────────────────── */
function bindCartButtons() {
  document.querySelectorAll('.open-cart-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      Cart.openOffcanvas();
    });
  });
}

/* Botón "Vaciar carrito" en el offcanvas */
window.clearCart = function () { Cart.clear(); };




/* ─────────────────────────────────────────
   14. FORMULARIO DE CONTACTO (index.html)
───────────────────────────────────────── */
function initContactForm() {
  const btn = document.querySelector('[onclick="handleContactForm()"]');
  if (!btn) return; // no está en esta página

  window.handleContactForm = function () {
    const fields = {
      nombre:   document.getElementById('contactNombre'),
      apellido: document.getElementById('contactApellido'),
      email:    document.getElementById('contactEmail'),
      asunto:   document.getElementById('contactAsunto'),
      mensaje:  document.getElementById('contactMensaje'),
    };
    const terminos     = document.getElementById('contactTerminos');
    const terminosErr  = document.getElementById('contactTerminosError');
    const successEl    = document.getElementById('contactSuccess');
    let valid = true;

    // Reset estados
    Object.values(fields).forEach(el => el?.classList.remove('is-invalid'));
    if (terminosErr) terminosErr.style.display = 'none';
    if (successEl)   successEl.style.display   = 'none';

    // Validaciones
    if (!fields.nombre?.value.trim()) {
      fields.nombre?.classList.add('is-invalid'); valid = false;
    }
    if (!fields.apellido?.value.trim()) {
      fields.apellido?.classList.add('is-invalid'); valid = false;
    }
    if (!fields.email?.value.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email?.value || '')) {
      fields.email?.classList.add('is-invalid'); valid = false;
    }
    if (!fields.asunto?.value) {
      fields.asunto?.classList.add('is-invalid'); valid = false;
    }
    if (!fields.mensaje?.value.trim()) {
      fields.mensaje?.classList.add('is-invalid'); valid = false;
    }
    if (!terminos?.checked) {
      if (terminosErr) terminosErr.style.display = 'block';
      valid = false;
    }

    if (!valid) return;

    // Simular envío — en producción iría un fetch() a un backend
    const btnEl = document.querySelector('[onclick="handleContactForm()"]');
    if (btnEl) {
      btnEl.textContent = 'Enviando...';
      btnEl.disabled = true;
    }

    setTimeout(() => {
      // Limpiar campos
      Object.values(fields).forEach(el => { if (el) el.value = ''; });
      if (terminos) terminos.checked = false;

      // Mostrar éxito
      if (successEl) {
        successEl.style.display = 'block';
        successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Restaurar botón
      if (btnEl) {
        btnEl.innerHTML = 'Enviar mensaje <i class="bi bi-send ms-2"></i>';
        btnEl.disabled = false;
      }
    }, 900);
  };
}

/* ─────────────────────────────────────────
   13. INIT — Detectar página y arrancar
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  /* Siempre */
  Cart.updateBadges();
  Cart.renderOffcanvas();
  Auth.updateNavbar();
  bindCartButtons();

  /* Por página */
  const path = window.location.pathname;
  const page = path.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === '' || page === '/') { initHome(); initContactForm(); }
  if (page === 'shop.html')     initShop();
  if (page === 'producto.html') initProducto();
  if (page === 'login.html')    initLogin();
  if (page === 'dashboard.html') initDashboard();
});