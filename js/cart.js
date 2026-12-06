/* JS: Cart Page Logic & Renderer */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Location Modal
  if (typeof window.setupLocationModal === 'function') {
    window.setupLocationModal();
  }

  // Subscribe to App Cart State
  if (window.appState) {
    window.appState.subscribe(renderCartPage);
    renderCartPage(window.appState);
  }
});

function renderCartPage(state) {
  const cartItems = state.getCart();
  const itemCount = state.getItemCount();
  const itemTotal = state.getItemTotal();
  const deliveryFee = state.getDeliveryFee();
  const taxesFees = state.getTaxesAndFees();
  const finalTotal = state.getFinalTotal();
  const address = state.getDeliveryAddress();

  // Update Address texts across page
  document.querySelectorAll('.current-address-text').forEach(el => {
    el.textContent = address;
  });

  // Update Header Badges
  document.querySelectorAll('.cart-pill-badge').forEach(el => {
    el.textContent = itemCount;
  });

  // Update Item Count Badges
  document.querySelectorAll('.cart-dish-count-badge').forEach(el => {
    el.textContent = `${itemCount} ${itemCount === 1 ? 'Dish' : 'Dishes'}`;
  });

  // Update Estimated Prep Time Pills or Hide if Cart is Empty
  const estimatedPrepMins = typeof state.getEstimatedPrepTime === 'function' ? state.getEstimatedPrepTime() : 0;
  const desktopPrepPill = document.getElementById('desktopHeaderPrepPill');
  const mobilePrepPill = document.getElementById('mobileEtaPill');

  if (itemCount === 0 || estimatedPrepMins === 0) {
    if (desktopPrepPill) desktopPrepPill.style.display = 'none';
    if (mobilePrepPill) mobilePrepPill.style.display = 'none';
  } else {
    if (desktopPrepPill) {
      desktopPrepPill.style.display = '';
      const span = desktopPrepPill.querySelector('span');
      if (span) span.textContent = `Estimated Prep ~${estimatedPrepMins} mins`;
    }
    if (mobilePrepPill) {
      mobilePrepPill.style.display = '';
      const span = mobilePrepPill.querySelector('span');
      if (span) span.innerHTML = `Estimated Preparation Time&nbsp;<strong>~${estimatedPrepMins} mins</strong>`;
    }
  }

  // Render Cart Items or Empty State
  const itemsContainer = document.getElementById('cartItemsContainer');
  const cartLayoutGrid = document.getElementById('cartLayoutGrid');
  const emptyStateContainer = document.getElementById('emptyStateContainer');

  if (cartItems.length === 0) {
    if (cartLayoutGrid) cartLayoutGrid.style.display = 'none';
    if (emptyStateContainer) emptyStateContainer.style.display = 'flex';
  } else {
    if (cartLayoutGrid) cartLayoutGrid.style.display = '';
    if (emptyStateContainer) emptyStateContainer.style.display = 'none';

    if (itemsContainer) {
      itemsContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item-card" data-id="${item.id}">
          <div class="cart-item-head">
            <span class="diet-tag ${item.diet}"></span>
            <div style="flex: 1; min-width: 0;">
              <h3 class="cart-item-title">${escapeHtml(item.name)}</h3>
            </div>
          </div>
          ${item.desc ? `<p class="cart-item-desc">${escapeHtml(item.desc)}</p>` : ''}
          <div class="cart-item-footer">
            <div class="cart-stepper-pill">
              <button class="cart-stepper-btn minus-btn" type="button" aria-label="Decrease quantity" onclick="handleItemDecrement('${item.id}')">−</button>
              <span class="cart-stepper-count">${item.qty}</span>
              <button class="cart-stepper-btn plus-btn" type="button" aria-label="Increase quantity" onclick="handleItemIncrement('${item.id}')">+</button>
            </div>
            <span class="cart-item-price">₹${item.price * item.qty}</span>
          </div>
        </div>
      `).join('');
    }
  }

  // Update Bill Calculations
  const cgst = typeof state.getCGST === 'function' ? state.getCGST() : itemTotal * 0.025;
  const sgst = typeof state.getSGST === 'function' ? state.getSGST() : itemTotal * 0.025;
  const convenienceFee = typeof state.getConvenienceFee === 'function' ? state.getConvenienceFee() : (itemTotal > 0 ? 4.99 : 0);

  const calcItemTotalEl = document.getElementById('calcItemTotal');
  if (calcItemTotalEl) calcItemTotalEl.textContent = `₹${itemTotal}`;

  const calcItemCountLabelEl = document.getElementById('calcItemCountLabel');
  if (calcItemCountLabelEl) calcItemCountLabelEl.textContent = `Item total (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`;

  const calcCgstEl = document.getElementById('calcCgst');
  if (calcCgstEl) calcCgstEl.textContent = `₹${cgst.toFixed(2)}`;

  const calcSgstEl = document.getElementById('calcSgst');
  if (calcSgstEl) calcSgstEl.textContent = `₹${sgst.toFixed(2)}`;

  const calcConvenienceFeeEl = document.getElementById('calcConvenienceFee');
  if (calcConvenienceFeeEl) calcConvenienceFeeEl.textContent = `₹${convenienceFee.toFixed(2)}`;

  const calcGrandTotalEl = document.getElementById('calcGrandTotal');
  if (calcGrandTotalEl) calcGrandTotalEl.textContent = `₹${finalTotal.toFixed(2)}`;

  // Update Proceed CTA Total Payable texts
  document.querySelectorAll('.proceed-total-payable').forEach(el => {
    el.textContent = `₹${finalTotal.toFixed(2)} Total Payable`;
  });
  document.querySelectorAll('.proceed-price-badge').forEach(el => {
    el.textContent = `₹${finalTotal.toFixed(2)}`;
  });
}

function handleItemIncrement(id) {
  const item = window.appState.getCart().find(i => i.id === id);
  if (item) {
    window.appState.addItem(item);
  }
}

function handleItemDecrement(id) {
  window.appState.removeItem(id);
}

function handleClearCart() {
  if (confirm('Are you sure you want to clear your basket?')) {
    window.appState.cart = [];
    window.appState.saveCart();
  }
}

function handleProceedCheckout() {
  const cart = window.appState.getCart();
  if (cart.length === 0) {
    alert('Your basket is empty!');
    return;
  }
  window.location.href = 'billing.html';
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

window.handleItemIncrement = handleItemIncrement;
window.handleItemDecrement = handleItemDecrement;
window.handleClearCart = handleClearCart;
window.handleProceedCheckout = handleProceedCheckout;
