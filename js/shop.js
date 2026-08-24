/**
 * YALLA STREETWEAR - SHOP CATALOG JS
 * Handles Live Filtering, Search, Price Slider, Sorting, View Modes & Product Rendering.
 */

let activeCategory = 'all';
let activeSize = 'all';
let maxPrice = 250;
let searchQuery = '';
let currentSort = 'featured';
let isGridView = true;

function initShop() {
  // Read category or search query from URL params if present
  const params = new URLSearchParams(window.location.search);
  if (params.has('category')) {
    activeCategory = params.get('category');
  }
  if (params.has('search')) {
    searchQuery = params.get('search').toLowerCase();
    const searchInput = document.getElementById('shop-search-input');
    if (searchInput) searchInput.value = params.get('search');
  }

  setupEventListeners();
  syncFilterControls();
  filterAndRenderProducts();
}

function setupEventListeners() {
  // Search input
  const searchInput = document.getElementById('shop-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterAndRenderProducts();
    });
  }

  // Price Range Slider
  const priceSlider = document.getElementById('price-slider');
  const priceDisplay = document.getElementById('price-slider-value');
  if (priceSlider) {
    priceSlider.addEventListener('input', (e) => {
      maxPrice = parseFloat(e.target.value);
      if (priceDisplay) priceDisplay.textContent = formatPrice(maxPrice);
      filterAndRenderProducts();
    });
  }

  // Sort dropdown
  const sortSelect = document.getElementById('shop-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      filterAndRenderProducts();
    });
  }
}

function syncFilterControls() {
  // Category buttons
  document.querySelectorAll('[data-filter-category]').forEach(btn => {
    const cat = btn.getAttribute('data-filter-category');
    if (cat === activeCategory) {
      btn.classList.add('bg-[#e2f163]', 'text-black', 'font-bold');
      btn.classList.remove('text-neutral-400', 'hover:text-white');
    } else {
      btn.classList.remove('bg-[#e2f163]', 'text-black', 'font-bold');
      btn.classList.add('text-neutral-400', 'hover:text-white');
    }
  });

  // Size buttons
  document.querySelectorAll('[data-filter-size]').forEach(btn => {
    const s = btn.getAttribute('data-filter-size');
    if (s === activeSize) {
      btn.classList.add('border-[#e2f163]', 'text-[#e2f163]', 'bg-[#e2f163]/10');
      btn.classList.remove('border-neutral-800', 'text-neutral-400');
    } else {
      btn.classList.remove('border-[#e2f163]', 'text-[#e2f163]', 'bg-[#e2f163]/10');
      btn.classList.add('border-neutral-800', 'text-neutral-400');
    }
  });
}

function setFilterCategory(category) {
  activeCategory = category;
  syncFilterControls();
  filterAndRenderProducts();

  // Update URL without reload
  const url = new URL(window.location);
  if (category === 'all') {
    url.searchParams.delete('category');
  } else {
    url.searchParams.set('category', category);
  }
  window.history.replaceState({}, '', url);
}

function setFilterSize(size) {
  activeSize = activeSize === size ? 'all' : size;
  syncFilterControls();
  filterAndRenderProducts();
}

function resetAllFilters() {
  activeCategory = 'all';
  activeSize = 'all';
  maxPrice = 250;
  searchQuery = '';
  currentSort = 'featured';

  const searchInput = document.getElementById('shop-search-input');
  if (searchInput) searchInput.value = '';

  const priceSlider = document.getElementById('price-slider');
  const priceDisplay = document.getElementById('price-slider-value');
  if (priceSlider) priceSlider.value = 250;
  if (priceDisplay) priceDisplay.textContent = formatPrice(250);

  const sortSelect = document.getElementById('shop-sort-select');
  if (sortSelect) sortSelect.value = 'featured';

  syncFilterControls();
  filterAndRenderProducts();
  showToast('Filters reset to default', 'info');
}

function setViewMode(mode) {
  isGridView = mode === 'grid';
  const gridBtn = document.getElementById('grid-view-btn');
  const listBtn = document.getElementById('list-view-btn');

  if (gridBtn && listBtn) {
    if (isGridView) {
      gridBtn.classList.add('text-[#e2f163]', 'bg-neutral-800');
      gridBtn.classList.remove('text-neutral-400');
      listBtn.classList.remove('text-[#e2f163]', 'bg-neutral-800');
      listBtn.classList.add('text-neutral-400');
    } else {
      listBtn.classList.add('text-[#e2f163]', 'bg-neutral-800');
      listBtn.classList.remove('text-neutral-400');
      gridBtn.classList.remove('text-[#e2f163]', 'bg-neutral-800');
      gridBtn.classList.add('text-neutral-400');
    }
  }

  renderFilteredList();
}

let filteredProducts = [];

function filterAndRenderProducts() {
  filteredProducts = YALLA_PRODUCTS.filter(p => {
    // Category check
    const matchesCat = (activeCategory === 'all' || p.category === activeCategory);
    
    // Size check
    const matchesSize = (activeSize === 'all' || (p.sizes && p.sizes.includes(activeSize)));
    
    // Price check
    const matchesPrice = p.price <= maxPrice;

    // Search query check
    const matchesSearch = !searchQuery || (
      p.name.toLowerCase().includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery) ||
      p.tag.toLowerCase().includes(searchQuery)
    );

    return matchesCat && matchesSize && matchesPrice && matchesSearch;
  });

  // Sorting
  if (currentSort === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === 'newest') {
    filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  }

  // Update item count badge
  const countBadge = document.getElementById('shop-product-count');
  if (countBadge) {
    countBadge.textContent = `${filteredProducts.length} Drop${filteredProducts.length === 1 ? '' : 's'}`;
  }

  renderFilteredList();
}

function renderFilteredList() {
  const container = document.getElementById('shop-product-grid');
  if (!container) return;

  if (filteredProducts.length === 0) {
    container.className = 'w-full py-20 flex flex-col items-center justify-center text-center';
    container.innerHTML = `
      <div class="w-16 h-16 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-600 mb-4">
        <i class="fa-solid fa-ghost text-2xl"></i>
      </div>
      <h3 class="font-heading text-xl font-bold text-white mb-2">NO DROPS MATCH YOUR CRITERIA</h3>
      <p class="text-sm text-neutral-400 max-w-sm mb-6">Try adjusting your filters or price slider to see more products.</p>
      <button onclick="resetAllFilters()" class="px-6 py-3 bg-[#e2f163] hover:bg-white text-black font-heading font-extrabold uppercase tracking-wider text-xs rounded-xl transition">
        RESET ALL FILTERS
      </button>
    `;
    return;
  }

  if (isGridView) {
    container.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6';
    container.innerHTML = filteredProducts.map(p => createProductCardHTML(p)).join('');
  } else {
    // List View
    container.className = 'flex flex-col gap-4';
    container.innerHTML = filteredProducts.map(p => {
      const isWish = isInWishlist(p.id);
      return `
        <div class="product-card bg-neutral-900/60 rounded-2xl border border-neutral-800/80 p-4 flex flex-col sm:flex-row items-center gap-6 hover:border-neutral-700 transition">
          <div class="w-full sm:w-44 h-48 sm:h-44 rounded-xl overflow-hidden bg-neutral-950 flex-shrink-0 relative">
            <img src="${p.images[0]}" alt="${p.name}" class="w-full h-full object-cover" />
            ${p.isNew ? `<span class="absolute top-2 left-2 bg-[#e2f163] text-black text-[9px] font-mono font-bold px-2 py-0.5 rounded">NEW</span>` : ''}
          </div>
          
          <div class="flex-1 flex flex-col justify-between w-full h-full">
            <div>
              <div class="flex justify-between items-center text-xs text-neutral-400 font-mono uppercase mb-1">
                <span>${p.category} // ${p.tag}</span>
                <span class="text-amber-400 flex items-center gap-1"><i class="fa-solid fa-star text-[10px]"></i> ${p.rating} (${p.reviewsCount})</span>
              </div>
              <h3 class="font-heading font-bold text-white text-lg hover:text-[#e2f163] transition mb-2">
                <a href="product.html?id=${p.id}">${p.name}</a>
              </h3>
              <p class="text-xs text-neutral-400 line-clamp-2 mb-3">${p.description}</p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-neutral-800">
              <div class="flex items-baseline gap-2">
                <span class="font-heading font-bold text-[#e2f163] text-xl">${formatPrice(p.price)}</span>
                ${p.originalPrice ? `<span class="text-xs line-through text-neutral-500 font-mono">${formatPrice(p.originalPrice)}</span>` : ''}
              </div>

              <div class="flex items-center gap-2">
                <button onclick="toggleWishlist('${p.id}')" data-wishlist-btn="${p.id}" class="w-10 h-10 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white hover:text-pink-500 border border-neutral-700 flex items-center justify-center transition ${isWish ? 'text-pink-500' : ''}">
                  <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <button onclick="openQuickView('${p.id}')" class="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-heading font-bold uppercase rounded-xl border border-neutral-700 transition">
                  Quick View
                </button>
                <button onclick="addToCart('${p.id}')" class="px-5 py-2.5 bg-[#e2f163] hover:bg-white text-black text-xs font-heading font-extrabold uppercase rounded-xl transition flex items-center gap-2">
                  <i class="fa-solid fa-bag-shopping"></i> Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  updateWishlistButtons();
  updateAllPriceDisplays();
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('shop-product-grid')) {
    initShop();
  }
});
