/**
 * YALLA STREETWEAR - PRODUCT DETAILS PAGE JS
 * Handles Dynamic Product Rendering, Image Zoom/Gallery, Size/Color Selectors,
 * Quantity, Sticky Buy Bar, Tabs/Accordions, Reviews, and Related Drops.
 */

let currentProduct = null;
let selectedSize = null;
let selectedColor = null;
let selectedQuantity = 1;

function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id') || YALLA_PRODUCTS[0].id;
  currentProduct = getProductById(productId) || YALLA_PRODUCTS[0];

  selectedSize = currentProduct.sizes ? currentProduct.sizes[0] : 'Standard';
  selectedColor = currentProduct.colors ? currentProduct.colors[0].name : 'Standard';
  selectedQuantity = 1;

  renderProductDetails();
  renderRelatedProducts();
  setupStickyBar();
}

function renderProductDetails() {
  const p = currentProduct;
  document.title = `${p.name} — YALLA® Streetwear`;

  // Breadcrumbs
  const breadcrumbCat = document.getElementById('p-crumb-category');
  const breadcrumbName = document.getElementById('p-crumb-name');
  if (breadcrumbCat) {
    breadcrumbCat.textContent = p.category.toUpperCase();
    breadcrumbCat.href = `shop.html?category=${p.category}`;
  }
  if (breadcrumbName) breadcrumbName.textContent = p.name;

  // Title, Tag, Rating
  const titleEl = document.getElementById('p-title');
  const tagEl = document.getElementById('p-tag');
  const ratingEl = document.getElementById('p-rating');
  const reviewsCountEl = document.getElementById('p-reviews-count');

  if (titleEl) titleEl.textContent = p.name;
  if (tagEl) tagEl.textContent = p.tag || p.category.toUpperCase();
  if (ratingEl) ratingEl.textContent = p.rating;
  if (reviewsCountEl) reviewsCountEl.textContent = `${p.reviewsCount} customer reviews`;

  // Pricing
  const priceEl = document.getElementById('p-price');
  const origPriceEl = document.getElementById('p-original-price');
  const discountEl = document.getElementById('p-discount-badge');

  if (priceEl) {
    priceEl.setAttribute('data-price-usd', p.price);
    priceEl.textContent = formatPrice(p.price);
  }
  if (origPriceEl) {
    if (p.originalPrice) {
      origPriceEl.setAttribute('data-price-usd', p.originalPrice);
      origPriceEl.textContent = formatPrice(p.originalPrice);
      origPriceEl.classList.remove('hidden');
    } else {
      origPriceEl.classList.add('hidden');
    }
  }
  if (discountEl) {
    if (p.originalPrice) {
      const discountPercent = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
      discountEl.textContent = `SAVE ${discountPercent}%`;
      discountEl.classList.remove('hidden');
    } else {
      discountEl.classList.add('hidden');
    }
  }

  // Stock status
  const stockEl = document.getElementById('p-stock-status');
  if (stockEl) {
    if (p.stock <= 8) {
      stockEl.innerHTML = `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-red-950/60 text-red-400 border border-red-800/60"><span class="w-2 h-2 rounded-full bg-red-500 animate-ping"></span> LOW STOCK: Only ${p.stock} units remaining!</span>`;
    } else {
      stockEl.innerHTML = `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-lime-950/60 text-[#e2f163] border border-lime-800/60"><span class="w-2 h-2 rounded-full bg-[#e2f163]"></span> In Stock & Ready to Dispatch</span>`;
    }
  }

  // Description
  const descEl = document.getElementById('p-description');
  if (descEl) descEl.textContent = p.description;

  // Key Features Bullet List
  const featuresList = document.getElementById('p-features-list');
  if (featuresList && p.features) {
    featuresList.innerHTML = p.features.map(f => `
      <li class="flex items-center gap-2 text-xs text-neutral-300">
        <i class="fa-solid fa-check text-[#e2f163]"></i>
        <span>${f}</span>
      </li>
    `).join('');
  }

  // Images Gallery
  renderImageGallery();

  // Color Swatches
  renderColorSwatches();

  // Size Selector
  renderSizeSelectors();

  // Details Tab / Specs
  const specFabric = document.getElementById('spec-fabric');
  const specWeight = document.getElementById('spec-weight');
  const specOrigin = document.getElementById('spec-origin');
  const specCare = document.getElementById('spec-care');

  if (specFabric && p.details) specFabric.textContent = p.details.fabric;
  if (specWeight && p.details) specWeight.textContent = p.details.weight;
  if (specOrigin && p.details) specOrigin.textContent = p.details.origin;
  if (specCare && p.details) specCare.textContent = p.details.care;

  // Wishlist button sync
  const wishBtn = document.getElementById('p-wishlist-btn');
  if (wishBtn) {
    wishBtn.setAttribute('data-wishlist-btn', p.id);
    updateWishlistButtons();
  }

  // Sticky Bar details
  const stickyImg = document.getElementById('sticky-p-img');
  const stickyTitle = document.getElementById('sticky-p-title');
  const stickyPrice = document.getElementById('sticky-p-price');
  if (stickyImg) stickyImg.src = p.images[0];
  if (stickyTitle) stickyTitle.textContent = p.name;
  if (stickyPrice) stickyPrice.textContent = formatPrice(p.price);
}

function renderImageGallery() {
  const p = currentProduct;
  const mainImg = document.getElementById('p-main-image');
  const thumbContainer = document.getElementById('p-thumbnails');

  if (mainImg) {
    mainImg.src = p.images[0];
    mainImg.alt = p.name;
  }

  if (thumbContainer) {
    thumbContainer.innerHTML = p.images.map((img, idx) => `
      <button onclick="changeMainImage('${img}', this)" class="thumb-btn relative aspect-[3/4] w-20 rounded-xl overflow-hidden border-2 transition ${idx === 0 ? 'border-[#e2f163]' : 'border-neutral-800 hover:border-neutral-600'}">
        <img src="${img}" class="w-full h-full object-cover" />
      </button>
    `).join('');
  }
}

function changeMainImage(src, btn) {
  const mainImg = document.getElementById('p-main-image');
  if (mainImg) mainImg.src = src;

  if (btn) {
    document.querySelectorAll('.thumb-btn').forEach(b => {
      b.classList.remove('border-[#e2f163]');
      b.classList.add('border-neutral-800');
    });
    btn.classList.add('border-[#e2f163]');
    btn.classList.remove('border-neutral-800');
  }
}

function renderColorSwatches() {
  const container = document.getElementById('p-colors-container');
  const label = document.getElementById('p-selected-color-label');
  const p = currentProduct;

  if (!container || !p.colors) return;
  if (label) label.textContent = selectedColor;

  container.innerHTML = p.colors.map(c => `
    <button onclick="selectColor('${c.name}', this)" class="color-btn group relative flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${c.name === selectedColor ? 'border-[#e2f163] bg-neutral-900 text-white' : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'}">
      <span class="w-4 h-4 rounded-full border border-white/20" style="background-color: ${c.hex};"></span>
      <span>${c.name}</span>
    </button>
  `).join('');
}

function selectColor(name, btn) {
  selectedColor = name;
  const label = document.getElementById('p-selected-color-label');
  if (label) label.textContent = name;

  document.querySelectorAll('.color-btn').forEach(b => {
    b.classList.remove('border-[#e2f163]', 'bg-neutral-900', 'text-white');
    b.classList.add('border-neutral-800', 'bg-neutral-950', 'text-neutral-400');
  });
  if (btn) {
    btn.classList.add('border-[#e2f163]', 'bg-neutral-900', 'text-white');
    btn.classList.remove('border-neutral-800', 'bg-neutral-950', 'text-neutral-400');
  }
}

function renderSizeSelectors() {
  const container = document.getElementById('p-sizes-container');
  const label = document.getElementById('p-selected-size-label');
  const p = currentProduct;

  if (!container || !p.sizes) return;
  if (label) label.textContent = selectedSize;

  container.innerHTML = p.sizes.map(s => `
    <button onclick="selectSize('${s}', this)" class="size-pill-btn px-4 py-2.5 rounded-xl border text-xs font-bold uppercase transition ${s === selectedSize ? 'bg-[#e2f163] text-black border-[#e2f163] shadow-md shadow-[#e2f163]/20' : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-600'}">
      ${s}
    </button>
  `).join('');
}

function selectSize(size, btn) {
  selectedSize = size;
  const label = document.getElementById('p-selected-size-label');
  if (label) label.textContent = size;

  document.querySelectorAll('.size-pill-btn').forEach(b => {
    b.classList.remove('bg-[#e2f163]', 'text-black', 'border-[#e2f163]', 'shadow-md', 'shadow-[#e2f163]/20');
    b.classList.add('bg-neutral-900', 'border-neutral-800', 'text-neutral-300');
  });
  if (btn) {
    btn.classList.add('bg-[#e2f163]', 'text-black', 'border-[#e2f163]', 'shadow-md', 'shadow-[#e2f163]/20');
    btn.classList.remove('bg-neutral-900', 'border-neutral-800', 'text-neutral-300');
  }
}

function updateQuantity(delta) {
  const newQty = selectedQuantity + delta;
  if (newQty >= 1 && newQty <= (currentProduct ? currentProduct.stock : 99)) {
    selectedQuantity = newQty;
    const input = document.getElementById('p-quantity-input');
    if (input) input.textContent = selectedQuantity;
  }
}

function handleAddToCartFromPage() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, selectedSize, selectedColor, selectedQuantity);
}

function handleBuyNow() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, selectedSize, selectedColor, selectedQuantity);
  window.location.href = 'checkout.html';
}

function toggleProductAccordion(id) {
  const content = document.getElementById(`accordion-content-${id}`);
  const icon = document.getElementById(`accordion-icon-${id}`);
  if (!content) return;

  const isHidden = content.classList.contains('hidden');
  if (isHidden) {
    content.classList.remove('hidden');
    if (icon) icon.classList.add('rotate-180');
  } else {
    content.classList.add('hidden');
    if (icon) icon.classList.remove('rotate-180');
  }
}

function openSizeGuideModal() {
  const modal = document.getElementById('size-guide-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeSizeGuideModal() {
  const modal = document.getElementById('size-guide-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function renderRelatedProducts() {
  const container = document.getElementById('p-related-products');
  if (!container || !currentProduct) return;

  const related = YALLA_PRODUCTS.filter(p => p.id !== currentProduct.id && (p.category === currentProduct.category || p.isTrending)).slice(0, 4);

  container.innerHTML = related.map(p => createProductCardHTML(p)).join('');
  updateWishlistButtons();
  updateAllPriceDisplays();
}

function setupStickyBar() {
  const stickyBar = document.getElementById('sticky-buy-bar');
  if (!stickyBar) return;

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    if (scrollPos > 600) {
      stickyBar.classList.remove('translate-y-full');
      stickyBar.classList.add('translate-y-0');
    } else {
      stickyBar.classList.add('translate-y-full');
      stickyBar.classList.remove('translate-y-0');
    }
  });
}

// User Review Form submission
function handleReviewSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('review-author-name').value;
  const rating = document.getElementById('review-rating-select').value;
  const comment = document.getElementById('review-comment').value;

  if (!name || !comment) return;

  const reviewsList = document.getElementById('reviews-list-container');
  if (reviewsList) {
    const newReviewHTML = `
      <div class="p-4 bg-neutral-900/60 rounded-xl border border-neutral-800 space-y-2">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full bg-[#e2f163] text-black font-heading font-bold flex items-center justify-center text-xs uppercase">
              ${name.charAt(0)}
            </div>
            <div>
              <h5 class="text-xs font-bold text-white">${name} <span class="text-[10px] text-lime-400 font-mono">✓ Verified Buyer</span></h5>
              <div class="text-amber-400 text-[10px]">
                ${'<i class="fa-solid fa-star"></i>'.repeat(parseInt(rating))}
              </div>
            </div>
          </div>
          <span class="text-[11px] text-neutral-500 font-mono">Just now</span>
        </div>
        <p class="text-xs text-neutral-300 leading-relaxed">${comment}</p>
      </div>
    `;
    reviewsList.insertAdjacentHTML('afterbegin', newReviewHTML);
    showToast('Thank you! Your review has been published.');
    e.target.reset();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('p-title')) {
    initProductPage();
  }
});
