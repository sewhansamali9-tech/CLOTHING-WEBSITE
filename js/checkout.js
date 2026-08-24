/**
 * YALLA STREETWEAR - CHECKOUT & PAYMENT JS
 * Handles Order Summary, Promo Codes, Shipping Calculation, Multi-Payment Selection,
 * Form Validation, and Animated Receipt Generation.
 */

let appliedDiscount = 0; // percentage or fixed
let discountCode = '';
let isFreeShipping = false;
let selectedPaymentMethod = 'card';

const PROMO_CODES = {
  'YALLA20': { type: 'percent', value: 20, label: '20% OFF — YALLA20' },
  'FREESHIP': { type: 'shipping', value: 0, label: 'FREE EXPRESS SHIPPING' },
  'STREET10': { type: 'fixed', value: 10, label: '$10 OFF — STREET10' }
};

function initCheckout() {
  if (yallaCart.length === 0) {
    const emptyNotice = document.getElementById('checkout-empty-notice');
    const checkoutContent = document.getElementById('checkout-main-content');
    if (emptyNotice && checkoutContent) {
      emptyNotice.classList.remove('hidden');
      checkoutContent.classList.add('hidden');
    }
    return;
  }

  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const itemsContainer = document.getElementById('checkout-order-items');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const shippingEl = document.getElementById('checkout-shipping');
  const discountEl = document.getElementById('checkout-discount-row');
  const discountAmountEl = document.getElementById('checkout-discount-amount');
  const discountLabelEl = document.getElementById('checkout-discount-label');
  const taxEl = document.getElementById('checkout-tax');
  const totalEl = document.getElementById('checkout-grand-total');

  if (!itemsContainer) return;

  // Render items
  itemsContainer.innerHTML = yallaCart.map(item => `
    <div class="flex items-center gap-3 py-2.5 border-b border-neutral-800/80">
      <div class="relative w-14 h-16 rounded-lg overflow-hidden bg-neutral-900 flex-shrink-0 border border-neutral-800">
        <img src="${item.image}" class="w-full h-full object-cover" />
        <span class="absolute -top-1 -right-1 w-5 h-5 bg-[#e2f163] text-black text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
          ${item.quantity}
        </span>
      </div>
      <div class="flex-1 min-w-0">
        <h5 class="text-xs font-semibold text-white truncate">${item.name}</h5>
        <div class="text-[11px] text-neutral-400 font-mono">${item.size} / ${item.color}</div>
      </div>
      <div class="text-xs font-heading font-bold text-white">
        ${formatPrice(item.price * item.quantity)}
      </div>
    </div>
  `).join('');

  const subtotal = getCartSubtotal();
  
  // Base shipping is $15 unless subtotal >= $120 or promo applies
  let shipping = subtotal >= 120 || isFreeShipping ? 0 : 15.00;

  // Discount calculation
  let discountVal = 0;
  if (discountCode && PROMO_CODES[discountCode]) {
    const p = PROMO_CODES[discountCode];
    if (p.type === 'percent') {
      discountVal = (subtotal * p.value) / 100;
    } else if (p.type === 'fixed') {
      discountVal = Math.min(subtotal, p.value);
    }
  }

  const taxableAmount = Math.max(0, subtotal - discountVal);
  const tax = taxableAmount * 0.05; // 5% standard VAT/Service
  const grandTotal = Math.max(0, taxableAmount + shipping + tax);

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  
  if (shippingEl) {
    shippingEl.innerHTML = shipping === 0 
      ? '<span class="text-[#e2f163] font-bold uppercase text-xs">FREE</span>' 
      : formatPrice(shipping);
  }

  if (discountEl && discountAmountEl) {
    if (discountVal > 0) {
      discountEl.classList.remove('hidden');
      discountAmountEl.textContent = `-${formatPrice(discountVal)}`;
      if (discountLabelEl) discountLabelEl.textContent = PROMO_CODES[discountCode].label;
    } else {
      discountEl.classList.add('hidden');
    }
  }

  if (taxEl) taxEl.textContent = formatPrice(tax);
  if (totalEl) totalEl.textContent = formatPrice(grandTotal);
}

function applyCouponCode() {
  const input = document.getElementById('coupon-code-input');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    showToast('Please enter a voucher or promo code', 'error');
    return;
  }

  if (PROMO_CODES[code]) {
    discountCode = code;
    if (PROMO_CODES[code].type === 'shipping') {
      isFreeShipping = true;
    }
    showToast(`Promo code <strong>${code}</strong> applied successfully!`);
    renderCheckoutSummary();
  } else {
    showToast(`Invalid promo code. Try <strong>YALLA20</strong> or <strong>FREESHIP</strong>`, 'error');
  }
}

function selectPaymentMethod(method) {
  selectedPaymentMethod = method;
  document.querySelectorAll('.payment-tab-btn').forEach(btn => {
    const m = btn.getAttribute('data-payment-method');
    if (m === method) {
      btn.classList.add('border-[#e2f163]', 'bg-neutral-900', 'text-white');
      btn.classList.remove('border-neutral-800', 'bg-neutral-950', 'text-neutral-400');
    } else {
      btn.classList.remove('border-[#e2f163]', 'bg-neutral-900', 'text-white');
      btn.classList.add('border-neutral-800', 'bg-neutral-950', 'text-neutral-400');
    }
  });

  // Toggle payment details container
  const cardDetails = document.getElementById('payment-details-card');
  const codDetails = document.getElementById('payment-details-cod');
  const bnlpDetails = document.getElementById('payment-details-bnpl');

  if (cardDetails) cardDetails.classList.toggle('hidden', method !== 'card');
  if (codDetails) codDetails.classList.toggle('hidden', method !== 'cod');
  if (bnlpDetails) bnlpDetails.classList.toggle('hidden', method !== 'bnpl');
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  if (yallaCart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }

  // Get Form Data
  const firstName = document.getElementById('ship-firstname')?.value || 'Valued';
  const lastName = document.getElementById('ship-lastname')?.value || 'Customer';
  const email = document.getElementById('ship-email')?.value || 'customer@yalla.com';
  const phone = document.getElementById('ship-phone')?.value || '+1 (555) 000-0000';
  const address = document.getElementById('ship-address')?.value || 'Street 24, Modern District';
  const city = document.getElementById('ship-city')?.value || 'Colombo';
  const country = document.getElementById('ship-country')?.value || 'Sri Lanka';

  // Calculate totals
  const subtotal = getCartSubtotal();
  let shipping = subtotal >= 120 || isFreeShipping ? 0 : 15.00;
  let discountVal = 0;
  if (discountCode && PROMO_CODES[discountCode]) {
    const p = PROMO_CODES[discountCode];
    if (p.type === 'percent') discountVal = (subtotal * p.value) / 100;
    else if (p.type === 'fixed') discountVal = Math.min(subtotal, p.value);
  }
  const tax = Math.max(0, subtotal - discountVal) * 0.05;
  const grandTotal = Math.max(0, subtotal - discountVal + shipping + tax);

  const orderId = 'YL-' + Math.floor(100000 + Math.random() * 900000);
  const orderDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  // Render Confirmation Receipt Modal
  const modal = document.getElementById('order-confirmation-modal');
  const modalBody = document.getElementById('order-modal-receipt-body');

  if (modal && modalBody) {
    modalBody.innerHTML = `
      <div class="text-center pb-6 border-b border-neutral-800">
        <div class="w-16 h-16 rounded-full bg-[#e2f163]/10 border border-[#e2f163] text-[#e2f163] flex items-center justify-center text-2xl mx-auto mb-3 animate-bounce">
          <i class="fa-solid fa-check"></i>
        </div>
        <h3 class="font-heading text-2xl font-black text-white">ORDER CONFIRMED</h3>
        <p class="text-xs text-neutral-400 mt-1">Thank you, <strong class="text-white">${firstName} ${lastName}</strong>. Your streetwear drop is secured.</p>
        <div class="inline-block mt-3 px-3 py-1 bg-neutral-900 rounded-lg border border-neutral-700 font-mono text-xs text-[#e2f163]">
          ORDER #${orderId}
        </div>
      </div>

      <!-- Shipping & Payment Breakdown -->
      <div class="grid grid-cols-2 gap-4 text-xs py-4 border-b border-neutral-800">
        <div>
          <span class="text-neutral-500 uppercase font-mono block text-[10px]">Deliver To:</span>
          <p class="text-white font-medium mt-0.5">${address}, ${city}, ${country}</p>
          <p class="text-neutral-400">${email}</p>
        </div>
        <div>
          <span class="text-neutral-500 uppercase font-mono block text-[10px]">Payment Method:</span>
          <p class="text-white font-medium mt-0.5 uppercase">${selectedPaymentMethod.toUpperCase()} (${selectedPaymentMethod === 'cod' ? 'Pay on Delivery' : 'Authorized'})</p>
          <p class="text-lime-400 font-mono">Status: Processing</p>
        </div>
      </div>

      <!-- Items List -->
      <div class="py-4 border-b border-neutral-800 max-h-48 overflow-y-auto space-y-2">
        ${yallaCart.map(item => `
          <div class="flex justify-between items-center text-xs">
            <div class="flex items-center gap-2">
              <img src="${item.image}" class="w-8 h-10 rounded object-cover bg-neutral-900 flex-shrink-0" />
              <div>
                <div class="text-white font-medium truncate max-w-[200px]">${item.name}</div>
                <div class="text-neutral-500 font-mono text-[10px]">${item.size} × ${item.quantity}</div>
              </div>
            </div>
            <span class="font-heading font-bold text-white">${formatPrice(item.price * item.quantity)}</span>
          </div>
        `).join('')}
      </div>

      <!-- Total -->
      <div class="pt-4 space-y-1.5 text-xs">
        <div class="flex justify-between text-neutral-400">
          <span>Subtotal</span>
          <span>${formatPrice(subtotal)}</span>
        </div>
        ${discountVal > 0 ? `
          <div class="flex justify-between text-lime-400 font-medium">
            <span>Discount (${discountCode})</span>
            <span>-${formatPrice(discountVal)}</span>
          </div>
        ` : ''}
        <div class="flex justify-between text-neutral-400">
          <span>Shipping & Handling</span>
          <span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
        </div>
        <div class="flex justify-between text-neutral-400">
          <span>Estimated Taxes (5%)</span>
          <span>${formatPrice(tax)}</span>
        </div>
        <div class="flex justify-between text-white font-heading font-extrabold text-base pt-2 border-t border-neutral-800">
          <span>Total Paid</span>
          <span class="text-[#e2f163]">${formatPrice(grandTotal)}</span>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Clear cart after successful order
    yallaCart = [];
    saveCart();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('checkout-order-items')) {
    initCheckout();
  }
});
