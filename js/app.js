/**
 * YALLA STREETWEAR - GLOBAL APPLICATION CORE JS
 * Handles Cart, Wishlist, Quick View Modal, Search Modal, Navigation, Toasts, and State.
 */

// State Holders
let yallaCart = JSON.parse(localStorage.getItem('yalla_cart')) || [];
let yallaWishlist = JSON.parse(localStorage.getItem('yalla_wishlist')) || [];
let currentCurrency = localStorage.getItem('yalla_currency') || 'USD'; // 'USD' or 'LKR'
const USD_TO_LKR = 310;

// Format Price
function formatPrice(amountInUSD) {
  if (currentCurrency === 'LKR') {
    const lkr = Math.round(amountInUSD * USD_TO_LKR);
    return `Rs. ${lkr.toLocaleString()}`;
  }
  return `$${Number(amountInUSD).toFixed(2)}`;
}

// Currency Switcher
function setCurrency(currency) {
  currentCurrency = currency;
  localStorage.setItem('yalla_currency', currency);
  updateAllPriceDisplays();
  renderCartDrawer();
  const select = document.getElementById('currency-selector');
  if (select) select.value = currency;
  const selectMobile = document.getElementById('currency-selector-mobile');
  if (selectMobile) selectMobile.value = currency;
  showToast(`Currency changed to ${currency}`, 'info');
}

// Update all dynamically marked price elements
function updateAllPriceDisplays() {
  document.querySelectorAll('[data-price-usd]').forEach(el => {
    const usd = parseFloat(el.getAttribute('data-price-usd'));
    if (!isNaN(usd)) {
      el.textContent = formatPrice(usd);
    }
  });
}

// Toast Notifications
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  
  let icon = '<i class="fa-solid fa-circle-check text-lime-400 text-lg"></i>';
  if (type === 'error') icon = '<i class="fa-solid fa-circle-xmark text-red-500 text-lg"></i>';
  if (type === 'info') icon = '<i class="fa-solid fa-circle-info text-cyan-400 text-lg"></i>';
  if (type === 'heart') icon = '<i class="fa-solid fa-heart text-pink-500 text-lg"></i>';

  toast.innerHTML = `
    ${icon}
    <div class="flex-1 text-sm font-medium text-white">${message}</div>
    <button onclick="this.parentElement.remove()" class="text-neutral-400 hover:text-white transition">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 350);
  }, 3200);
}

/* ==========================================================================
   CART SYSTEM
   ========================================================================== */

function saveCart() {
  localStorage.setItem('yalla_cart', JSON.stringify(yallaCart));
  updateBadges();
  renderCartDrawer();
  if (typeof renderCartPage === 'function') {
    renderCartPage();
  }
}

function addToCart(productId, size = null, color = null, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const chosenSize = size || (product.sizes ? product.sizes[0] : 'Standard');
  const chosenColor = color || (product.colors ? product.colors[0].name : 'Default');

  const existingIndex = yallaCart.findIndex(
    item => item.id === productId && item.size === chosenSize && item.color === chosenColor
  );

  if (existingIndex > -1) {
    yallaCart[existingIndex].quantity += quantity;
  } else {
    yallaCart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: chosenSize,
      color: chosenColor,
      category: product.category,
      quantity: quantity
    });
  }

  saveCart();
  showToast(`Added <strong>${product.name}</strong> (${chosenSize}) to cart!`);
  openCartDrawer();
}

function updateCartQuantity(index, delta) {
  if (!yallaCart[index]) return;
  yallaCart[index].quantity += delta;
  if (yallaCart[index].quantity <= 0) {
    removeFromCart(index);
  } else {
    saveCart();
  }
}

function removeFromCart(index) {
  if (!yallaCart[index]) return;
  const removedName = yallaCart[index].name;
  yallaCart.splice(index, 1);
  saveCart();
  showToast(`Removed ${removedName} from cart`, 'info');
}

function clearCart() {
  yallaCart = [];
  saveCart();
  showToast('Your cart has been cleared.', 'info');
}

function getCartSubtotal() {
  return yallaCart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function renderCartDrawer() {
  const drawerItems = document.getElementById('cart-drawer-items');
  const drawerSubtotal = document.getElementById('cart-drawer-subtotal');
  const drawerShippingBar = document.getElementById('cart-free-shipping-bar');
  const drawerCount = document.getElementById('cart-drawer-count');

  if (drawerCount) {
    const totalCount = yallaCart.reduce((sum, item) => sum + item.quantity, 0);
    drawerCount.textContent = `${totalCount} item${totalCount === 1 ? '' : 's'}`;
  }

  if (!drawerItems) return;

  if (yallaCart.length === 0) {
    drawerItems.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full py-16 text-center text-neutral-400">
        <div class="w-20 h-20 mb-4 rounded-full bg-neutral-900 flex items-center justify-center border border-neutral-800 text-neutral-600">
          <i class="fa-solid fa-bag-shopping text-3xl"></i>
        </div>
        <h4 class="font-heading text-lg font-bold text-white mb-1">YOUR CART IS EMPTY</h4>
        <p class="text-sm text-neutral-400 max-w-xs mb-6">Looks like you haven't grabbed any drops yet.</p>
        <a href="shop.html" onclick="closeCartDrawer()" class="px-6 py-3 bg-[#e2f163] text-black font-heading font-extrabold uppercase tracking-wider text-xs rounded hover:bg-white transition">
          EXPLORE CATALOG
        </a>
      </div>
    `;
    if (drawerSubtotal) drawerSubtotal.textContent = formatPrice(0);
    if (drawerShippingBar) {
      drawerShippingBar.innerHTML = `
        <div class="text-xs text-neutral-400 mb-1 flex justify-between">
          <span>Free shipping over $120</span>
          <span>$120.00 left</span>
        </div>
        <div class="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
          <div class="bg-[#e2f163] h-full" style="width: 0%"></div>
        </div>
      `;
    }
    return;
  }

  const subtotal = getCartSubtotal();
  if (drawerSubtotal) drawerSubtotal.textContent = formatPrice(subtotal);

  // Free shipping progress calculation ($120 threshold)
  const freeThreshold = 120;
  const progressPercent = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
  const diff = freeThreshold - subtotal;

  if (drawerShippingBar) {
    if (diff <= 0) {
      drawerShippingBar.innerHTML = `
        <div class="text-xs text-[#e2f163] font-semibold mb-1 flex items-center gap-1.5">
          <i class="fa-solid fa-truck-fast"></i> You unlocked <strong>FREE GLOBAL SHIPPING!</strong>
        </div>
        <div class="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
          <div class="bg-[#e2f163] h-full" style="width: 100%"></div>
        </div>
      `;
    } else {
      drawerShippingBar.innerHTML = `
        <div class="text-xs text-neutral-400 mb-1 flex justify-between">
          <span>Add <strong class="text-white">${formatPrice(diff)}</strong> for <strong>FREE SHIPPING</strong></span>
          <span class="text-[#e2f163]">${progressPercent}%</span>
        </div>
        <div class="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
          <div class="bg-[#e2f163] h-full transition-all duration-300" style="width: ${progressPercent}%"></div>
        </div>
      `;
    }
  }

  drawerItems.innerHTML = yallaCart.map((item, idx) => `
    <div class="flex gap-4 p-3 bg-neutral-900/60 rounded-xl border border-neutral-800/80 hover:border-neutral-700 transition">
      <img src="${item.image}" alt="${item.name}" class="w-20 h-24 object-cover rounded-lg bg-neutral-800 flex-shrink-0" />
      <div class="flex-1 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-start gap-2">
            <h4 class="text-sm font-semibold text-white leading-snug line-clamp-1">${item.name}</h4>
            <button onclick="removeFromCart(${idx})" class="text-neutral-500 hover:text-red-400 text-xs p-1 transition" title="Remove item">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div class="text-xs text-neutral-400 mt-1 flex gap-2">
            <span class="bg-neutral-800 px-2 py-0.5 rounded text-neutral-300 font-mono text-[11px]">${item.size}</span>
            <span class="text-neutral-400">${item.color}</span>
          </div>
        </div>
        
        <div class="flex justify-between items-center mt-3 pt-2 border-t border-neutral-800">
          <div class="flex items-center border border-neutral-700 bg-neutral-950 rounded-lg overflow-hidden">
            <button onclick="updateCartQuantity(${idx}, -1)" class="w-7 h-7 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800 transition">
              <i class="fa-solid fa-minus text-[10px]"></i>
            </button>
            <span class="w-8 text-center text-xs font-semibold text-white">${item.quantity}</span>
            <button onclick="updateCartQuantity(${idx}, 1)" class="w-7 h-7 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800 transition">
              <i class="fa-solid fa-plus text-[10px]"></i>
            </button>
          </div>
          <span class="font-heading font-bold text-white text-sm">${formatPrice(item.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-drawer-backdrop');
  const panel = document.getElementById('cart-drawer-panel');
  if (drawer && backdrop && panel) {
    drawer.classList.remove('invisible');
    backdrop.classList.remove('opacity-0');
    backdrop.classList.add('opacity-100');
    panel.classList.remove('translate-x-full');
    panel.classList.add('translate-x-0');
    document.body.style.overflow = 'hidden';
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-drawer-backdrop');
  const panel = document.getElementById('cart-drawer-panel');
  if (drawer && backdrop && panel) {
    backdrop.classList.remove('opacity-100');
    backdrop.classList.add('opacity-0');
    panel.classList.remove('translate-x-0');
    panel.classList.add('translate-x-full');
    setTimeout(() => {
      drawer.classList.add('invisible');
      document.body.style.overflow = '';
    }, 300);
  }
}

/* ==========================================================================
   WISHLIST SYSTEM
   ========================================================================== */

function saveWishlist() {
  localStorage.setItem('yalla_wishlist', JSON.stringify(yallaWishlist));
  updateBadges();
  updateWishlistButtons();
  if (typeof renderWishlistPage === 'function') {
    renderWishlistPage();
  }
}

function toggleWishlist(productId) {
  const idx = yallaWishlist.indexOf(productId);
  const product = getProductById(productId);

  if (idx > -1) {
    yallaWishlist.splice(idx, 1);
    showToast(`Removed from wishlist`, 'info');
  } else {
    yallaWishlist.push(productId);
    showToast(`Saved <strong>${product ? product.name : 'Item'}</strong> to wishlist!`, 'heart');
  }
  saveWishlist();
}

function isInWishlist(productId) {
  return yallaWishlist.includes(productId);
}

function updateWishlistButtons() {
  document.querySelectorAll('[data-wishlist-btn]').forEach(btn => {
    const id = btn.getAttribute('data-wishlist-btn');
    const icon = btn.querySelector('i');
    if (isInWishlist(id)) {
      btn.classList.add('text-pink-500', 'active');
      if (icon) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
      }
    } else {
      btn.classList.remove('text-pink-500', 'active');
      if (icon) {
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
      }
    }
  });
}

/* ==========================================================================
   BADGE SYNCHRONIZATION
   ========================================================================== */

function updateBadges() {
  const totalCartCount = yallaCart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-badge-count').forEach(el => {
    el.textContent = totalCartCount;
    el.classList.toggle('hidden', totalCartCount === 0);
  });

  const wishlistCount = yallaWishlist.length;
  document.querySelectorAll('.wishlist-badge-count').forEach(el => {
    el.textContent = wishlistCount;
    el.classList.toggle('hidden', wishlistCount === 0);
  });
}

/* ==========================================================================
   SEARCH MODAL
   ========================================================================== */

function openSearchModal() {
  const modal = document.getElementById('search-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  const input = document.getElementById('search-modal-input');
  if (input) {
    input.value = '';
    setTimeout(() => input.focus(), 100);
    renderSearchResults('');
  }
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function handleSearchInput(e) {
  const query = e.target.value.trim().toLowerCase();
  renderSearchResults(query);
}

function renderSearchResults(query) {
  const resultsContainer = document.getElementById('search-modal-results');
  if (!resultsContainer) return;

  if (!query) {
    // Show popular/trending suggestions
    const trending = YALLA_PRODUCTS.slice(0, 4);
    resultsContainer.innerHTML = `
      <div class="p-4">
        <p class="text-xs uppercase tracking-widest text-neutral-400 font-bold mb-3 flex items-center gap-2">
          <i class="fa-solid fa-fire text-[#ff5533]"></i> TRENDING DROPS
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${trending.map(p => `
            <a href="product.html?id=${p.id}" class="flex items-center gap-3 p-2 bg-neutral-900 hover:bg-neutral-800 rounded-lg border border-neutral-800 transition">
              <img src="${p.images[0]}" class="w-12 h-14 object-cover rounded bg-neutral-800 flex-shrink-0" />
              <div class="min-w-0">
                <div class="text-xs font-semibold text-white truncate">${p.name}</div>
                <div class="text-xs text-[#e2f163] font-mono mt-0.5">${formatPrice(p.price)}</div>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    `;
    return;
  }

  const matches = YALLA_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query) ||
    p.tag.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query)
  );

  if (matches.length === 0) {
    resultsContainer.innerHTML = `
      <div class="py-12 text-center text-neutral-400">
        <i class="fa-solid fa-magnifying-glass text-3xl mb-3 text-neutral-600"></i>
        <p class="text-sm font-semibold text-white">No drops found for "${query}"</p>
        <p class="text-xs text-neutral-500 mt-1">Try searching for "hoodie", "cargo", "oversized", or "denim"</p>
      </div>
    `;
    return;
  }

  resultsContainer.innerHTML = `
    <div class="p-4">
      <p class="text-xs uppercase tracking-widest text-neutral-400 font-bold mb-3">
        FOUND ${matches.length} MATCHES
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto pr-1">
        ${matches.map(p => `
          <a href="product.html?id=${p.id}" class="flex gap-3 p-2.5 bg-neutral-900/80 hover:bg-neutral-800 rounded-xl border border-neutral-800 transition group">
            <img src="${p.images[0]}" class="w-14 h-18 object-cover rounded-lg bg-neutral-800 flex-shrink-0 group-hover:scale-105 transition" />
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <span class="text-[10px] text-neutral-400 font-mono uppercase">${p.category}</span>
              <h5 class="text-xs font-semibold text-white truncate group-hover:text-[#e2f163] transition">${p.name}</h5>
              <span class="text-xs font-bold text-[#e2f163] mt-1">${formatPrice(p.price)}</span>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

/* ==========================================================================
   QUICK VIEW MODAL
   ========================================================================== */

let currentQuickViewProduct = null;
let currentQuickViewSize = null;
let currentQuickViewColor = null;

function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) return;

  currentQuickViewProduct = product;
  currentQuickViewSize = product.sizes ? product.sizes[0] : null;
  currentQuickViewColor = product.colors ? product.colors[0].name : null;

  const modal = document.getElementById('quick-view-modal');
  const body = document.getElementById('quick-view-body');
  if (!modal || !body) return;

  body.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 p-6">
      <!-- Image Gallery -->
      <div class="space-y-3">
        <div class="aspect-[3/4] rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800">
          <img id="qv-main-img" src="${product.images[0]}" alt="${product.name}" class="w-full h-full object-cover" />
        </div>
        <div class="flex gap-2">
          ${product.images.map((img, i) => `
            <button onclick="document.getElementById('qv-main-img').src='${img}'" class="w-16 h-20 rounded-lg overflow-hidden border border-neutral-800 hover:border-[#e2f163] transition">
              <img src="${img}" class="w-full h-full object-cover" />
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Info -->
      <div class="flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <span class="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-neutral-800 text-[#e2f163] border border-neutral-700">
              ${product.tag || product.category}
            </span>
            ${product.stock < 10 ? `<span class="text-[11px] font-mono text-red-400 bg-red-950/40 px-2 py-0.5 rounded border border-red-900/50">Only ${product.stock} left in stock</span>` : ''}
          </div>

          <h2 class="font-heading text-xl md:text-2xl font-bold text-white mb-2">${product.name}</h2>

          <div class="flex items-center gap-3 mb-4">
            <span class="text-xl font-heading font-extrabold text-[#e2f163]">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="text-sm line-through text-neutral-500">${formatPrice(product.originalPrice)}</span>` : ''}
            <div class="flex items-center text-xs text-amber-400 gap-1 ml-auto">
              <i class="fa-solid fa-star"></i>
              <span class="font-bold text-white">${product.rating}</span>
              <span class="text-neutral-500">(${product.reviewsCount})</span>
            </div>
          </div>

          <p class="text-xs text-neutral-300 leading-relaxed mb-6">${product.description}</p>

          <!-- Color selector -->
          ${product.colors ? `
            <div class="mb-4">
              <label class="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
                Color: <span id="qv-color-label" class="text-white">${currentQuickViewColor}</span>
              </label>
              <div class="flex gap-2">
                ${product.colors.map(c => `
                  <button onclick="selectQuickViewColor('${c.name}', this)" class="w-8 h-8 rounded-full border-2 ${c.name === currentQuickViewColor ? 'border-[#e2f163]' : 'border-neutral-700'} relative p-0.5" title="${c.name}">
                    <span class="w-full h-full rounded-full block" style="background-color: ${c.hex};"></span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Size selector -->
          ${product.sizes ? `
            <div class="mb-6">
              <div class="flex justify-between items-center mb-2">
                <label class="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Select Size: <span id="qv-size-label" class="text-white">${currentQuickViewSize}</span>
                </label>
                <a href="product.html?id=${product.id}#size-guide" class="text-[11px] text-[#e2f163] underline hover:text-white">Size Chart</a>
              </div>
              <div class="flex flex-wrap gap-2">
                ${product.sizes.map(s => `
                  <button onclick="selectQuickViewSize('${s}', this)" class="size-btn px-3.5 py-1.5 rounded-lg border text-xs font-bold uppercase transition ${s === currentQuickViewSize ? 'bg-[#e2f163] text-black border-[#e2f163]' : 'bg-neutral-900 border-neutral-700 text-white hover:border-neutral-500'}">
                    ${s}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Buttons -->
        <div class="space-y-2.5 pt-4 border-t border-neutral-800">
          <button onclick="submitQuickViewAddToCart()" class="w-full py-3.5 bg-[#e2f163] hover:bg-white text-black font-heading font-extrabold uppercase tracking-wider text-xs rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-[#e2f163]/10">
            <i class="fa-solid fa-bag-shopping"></i> ADD TO BAG
          </button>
          <a href="product.html?id=${product.id}" class="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white text-xs font-semibold text-center rounded-xl border border-neutral-700 block transition">
            View Full Product Specs & Details <i class="fa-solid fa-arrow-right ml-1"></i>
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function selectQuickViewColor(name, btn) {
  currentQuickViewColor = name;
  const label = document.getElementById('qv-color-label');
  if (label) label.textContent = name;
  btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('border-[#e2f163]'));
  btn.classList.add('border-[#e2f163]');
}

function selectQuickViewSize(size, btn) {
  currentQuickViewSize = size;
  const label = document.getElementById('qv-size-label');
  if (label) label.textContent = size;
  btn.parentElement.querySelectorAll('.size-btn').forEach(b => {
    b.classList.remove('bg-[#e2f163]', 'text-black', 'border-[#e2f163]');
    b.classList.add('bg-neutral-900', 'border-neutral-700', 'text-white');
  });
  btn.classList.add('bg-[#e2f163]', 'text-black', 'border-[#e2f163]');
  btn.classList.remove('bg-neutral-900', 'border-neutral-700', 'text-white');
}

function submitQuickViewAddToCart() {
  if (!currentQuickViewProduct) return;
  addToCart(currentQuickViewProduct.id, currentQuickViewSize, currentQuickViewColor, 1);
  closeQuickView();
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

/* ==========================================================================
   MOBILE NAV TOGGLE
   ========================================================================== */

function toggleMobileNav() {
  const menu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  if (!menu) return;

  const isOpen = !menu.classList.contains('-translate-x-full');
  if (isOpen) {
    menu.classList.add('-translate-x-full');
    if (backdrop) backdrop.classList.add('hidden');
    document.body.style.overflow = '';
  } else {
    menu.classList.remove('-translate-x-full');
    if (backdrop) backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

/* ==========================================================================
   PRODUCT CARD COMPONENT GENERATOR (Used across Home, Shop, Related)
   ========================================================================== */

function createProductCardHTML(product) {
  const isWish = isInWishlist(product.id);
  return `
    <div class="product-card group relative bg-neutral-900/70 rounded-2xl border border-neutral-800/80 overflow-hidden flex flex-col justify-between" data-product-id="${product.id}">
      <!-- Image & Badges -->
      <div class="product-image-container relative aspect-[3/4] bg-neutral-950">
        <a href="product.html?id=${product.id}" class="block w-full h-full">
          <img src="${product.images[0]}" alt="${product.name}" class="w-full h-full object-cover" loading="lazy" />
        </a>

        <!-- Badges -->
        <div class="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          ${product.isNew ? `<span class="bg-[#e2f163] text-black text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded shadow-md">NEW DROP</span>` : ''}
          ${product.originalPrice ? `<span class="bg-[#ff5533] text-white text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded shadow-md">SALE</span>` : ''}
          ${product.isBestSeller ? `<span class="bg-white text-black text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded shadow-md">BESTSELLER</span>` : ''}
        </div>

        <!-- Wishlist Button -->
        <button onclick="toggleWishlist('${product.id}')" data-wishlist-btn="${product.id}" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-pink-500 hover:scale-110 transition ${isWish ? 'text-pink-500' : ''}" title="Add to Wishlist">
          <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart text-sm"></i>
        </button>

        <!-- Hover Quick Actions -->
        <div class="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button onclick="openQuickView('${product.id}')" class="flex-1 py-2.5 bg-black/80 backdrop-blur-md hover:bg-[#e2f163] text-white hover:text-black text-xs font-heading font-bold uppercase rounded-xl border border-white/20 transition flex items-center justify-center gap-1.5 shadow-lg">
            <i class="fa-solid fa-eye text-xs"></i> Quick View
          </button>
          <button onclick="addToCart('${product.id}')" class="w-10 h-10 bg-[#e2f163] hover:bg-white text-black rounded-xl flex items-center justify-center transition shadow-lg" title="Quick Add to Bag">
            <i class="fa-solid fa-plus font-bold"></i>
          </button>
        </div>
      </div>

      <!-- Info -->
      <div class="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-center text-[11px] text-neutral-400 font-mono uppercase mb-1">
            <span>${product.category}</span>
            <span class="text-amber-400 flex items-center gap-1">
              <i class="fa-solid fa-star text-[10px]"></i> ${product.rating}
            </span>
          </div>
          <h3 class="font-heading font-bold text-white text-sm leading-snug group-hover:text-[#e2f163] transition line-clamp-1">
            <a href="product.html?id=${product.id}">${product.name}</a>
          </h3>
        </div>

        <div class="flex items-center justify-between mt-3 pt-3 border-t border-neutral-800/80">
          <div class="flex items-baseline gap-2">
            <span class="font-heading font-bold text-[#e2f163] text-base" data-price-usd="${product.price}">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="text-xs line-through text-neutral-500 font-mono" data-price-usd="${product.originalPrice}">${formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <div class="flex gap-1">
            ${product.sizes.slice(0, 3).map(s => `<span class="text-[10px] font-mono text-neutral-400 bg-neutral-800 px-1.5 py-0.5 rounded">${s}</span>`).join('')}
            ${product.sizes.length > 3 ? `<span class="text-[10px] font-mono text-neutral-500">+${product.sizes.length - 3}</span>` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   GLOBAL NEWSLETTER HANDLER
   ========================================================================== */

function handleNewsletterSubmit(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  if (input && input.value) {
    showToast(`Welcome to the YALLA Society! 15% discount code sent to <strong>${input.value}</strong>`);
    input.value = '';
  }
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  renderCartDrawer();
  updateWishlistButtons();
  updateAllPriceDisplays();

  // Set currency dropdowns if present
  const curSelect = document.getElementById('currency-selector');
  if (curSelect) curSelect.value = currentCurrency;
  const curSelectMobile = document.getElementById('currency-selector-mobile');
  if (curSelectMobile) curSelectMobile.value = currentCurrency;

  // Global search trigger shortcuts (e.g. Cmd+K or Ctrl+K)
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearchModal();
    }
    if (e.key === 'Escape') {
      closeSearchModal();
      closeQuickView();
      closeCartDrawer();
    }
  });
});
