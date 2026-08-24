/**
 * YALLA STREETWEAR - WISHLIST PAGE JS
 */

function renderWishlistPage() {
  const container = document.getElementById('wishlist-grid');
  const countEl = document.getElementById('wishlist-total-count');
  const emptyState = document.getElementById('wishlist-empty-state');
  const actionHeader = document.getElementById('wishlist-action-header');

  if (!container) return;

  const count = yallaWishlist.length;
  if (countEl) countEl.textContent = `${count} Saved Item${count === 1 ? '' : 's'}`;

  if (count === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
    if (actionHeader) actionHeader.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');
  if (actionHeader) actionHeader.classList.remove('hidden');

  const wishlistProducts = yallaWishlist.map(id => getProductById(id)).filter(Boolean);

  container.innerHTML = wishlistProducts.map(p => `
    <div class="product-card group relative bg-neutral-900/70 rounded-2xl border border-neutral-800/80 overflow-hidden flex flex-col justify-between" id="wishlist-card-${p.id}">
      <div class="product-image-container relative aspect-[3/4] bg-neutral-950">
        <a href="product.html?id=${p.id}" class="block w-full h-full">
          <img src="${p.images[0]}" alt="${p.name}" class="w-full h-full object-cover" />
        </a>

        <!-- Remove Wishlist Button -->
        <button onclick="removeWishlistItem('${p.id}')" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-pink-500 hover:text-white hover:bg-red-600 transition" title="Remove from Wishlist">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>

        ${p.isNew ? `<span class="absolute top-3 left-3 bg-[#e2f163] text-black text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded">NEW DROP</span>` : ''}
      </div>

      <div class="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-center text-[11px] text-neutral-400 font-mono uppercase mb-1">
            <span>${p.category}</span>
            <span class="text-amber-400 flex items-center gap-1"><i class="fa-solid fa-star text-[10px]"></i> ${p.rating}</span>
          </div>
          <h3 class="font-heading font-bold text-white text-sm leading-snug group-hover:text-[#e2f163] transition line-clamp-1 mb-2">
            <a href="product.html?id=${p.id}">${p.name}</a>
          </h3>
          <div class="font-heading font-bold text-[#e2f163] text-base">${formatPrice(p.price)}</div>
        </div>

        <div class="mt-4 pt-3 border-t border-neutral-800 flex gap-2">
          <button onclick="moveWishlistItemToBag('${p.id}')" class="flex-1 py-2.5 bg-[#e2f163] hover:bg-white text-black font-heading font-bold uppercase text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow-md">
            <i class="fa-solid fa-bag-shopping text-xs"></i> MOVE TO BAG
          </button>
        </div>
      </div>
    </div>
  `).join('');

  updateAllPriceDisplays();
}

function removeWishlistItem(productId) {
  toggleWishlist(productId);
  renderWishlistPage();
}

function moveWishlistItemToBag(productId) {
  const p = getProductById(productId);
  if (!p) return;

  addToCart(productId, p.sizes ? p.sizes[0] : 'M', p.colors ? p.colors[0].name : 'Default', 1);
  toggleWishlist(productId);
  renderWishlistPage();
}

function moveAllWishlistToBag() {
  if (yallaWishlist.length === 0) return;

  yallaWishlist.forEach(id => {
    const p = getProductById(id);
    if (p) {
      addToCart(id, p.sizes ? p.sizes[0] : 'M', p.colors ? p.colors[0].name : 'Default', 1);
    }
  });

  yallaWishlist = [];
  saveWishlist();
  renderWishlistPage();
  showToast('All wishlist items moved to your shopping bag!', 'success');
}

function clearAllWishlist() {
  yallaWishlist = [];
  saveWishlist();
  renderWishlistPage();
  showToast('Wishlist has been cleared.', 'info');
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('wishlist-grid')) {
    renderWishlistPage();
  }
});
