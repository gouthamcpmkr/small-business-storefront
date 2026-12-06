/* JS: Component Renderers & Modal Handlers */

// Render Quantity Stepper or ADD Button HTML
function renderStepper(dishId, qty) {
  if (qty > 0) {
    return `
      <div class="stepper-control" data-id="${dishId}">
        <button class="stepper-btn btn-minus" type="button" aria-label="Decrease quantity">−</button>
        <span class="stepper-count">${qty}</span>
        <button class="stepper-btn btn-plus" type="button" aria-label="Increase quantity">+</button>
      </div>
    `;
  }
  return `
    <button class="btn-add btn-add-dish" data-id="${dishId}" type="button">
      ADD +
    </button>
  `;
}

// Update Header, Floating Cart Bar, and Desktop Summary Card
function updateCartUI(state) {
  const count = state.getItemCount();
  const itemTotal = state.getItemTotal();
  const finalTotal = state.getFinalTotal();
  const address = state.getDeliveryAddress();

  // Update Address elements
  document.querySelectorAll('.current-address-text').forEach(el => {
    el.textContent = address;
  });

  // Update Header Cart Badges
  document.querySelectorAll('.cart-pill-badge').forEach(el => {
    el.textContent = count;
  });

  // Update Mobile Floating Cart Bar
  const mobileCartSummary = document.querySelector('.mobile-cart-bar .cart-bar-summary');
  if (mobileCartSummary) {
    mobileCartSummary.textContent = `${count} ${count === 1 ? 'item' : 'items'} • ₹${itemTotal}`;
  }

  const mobileCartBar = document.querySelector('.mobile-cart-bar');
  if (mobileCartBar) {
    if (count === 0) {
      mobileCartBar.style.display = 'none';
    } else {
      mobileCartBar.style.display = 'block';
    }
  }

  // Update Desktop Summary Card
  const desktopBadge = document.querySelector('.desktop-summary-card .summary-badge');
  if (desktopBadge) {
    desktopBadge.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  }

  const itemsListEl = document.querySelector('.desktop-summary-card .summary-items-list');
  if (itemsListEl) {
    const items = state.getCart();
    if (items.length === 0) {
      itemsListEl.innerHTML = `
        <div style="text-align: center; color: var(--color-text-muted); padding: 1rem 0; font-size: 0.85rem;">
          Your cart is empty. Add delicious items to get started!
        </div>
      `;
    } else {
      itemsListEl.innerHTML = items.map(item => `
        <div class="summary-item-row">
          <div class="summary-item-name">
            <span class="diet-tag ${item.diet}"></span>
            <span>${item.name} × ${item.qty}</span>
          </div>
          <span class="summary-item-price">₹${item.price * item.qty}</span>
        </div>
      `).join('');
    }
  }

  const itemTotalEl = document.querySelector('.summary-calc .calc-item-total');
  if (itemTotalEl) itemTotalEl.textContent = `₹${itemTotal}`;

  const feeEl = document.querySelector('.summary-calc .calc-fee');
  if (feeEl) feeEl.textContent = state.getDeliveryFee() === 0 ? 'FREE' : `₹${state.getDeliveryFee()}`;

  const grandTotalEl = document.querySelector('.summary-calc .calc-grand-total');
  if (grandTotalEl) grandTotalEl.textContent = `₹${finalTotal}`;
}

// Smart Viewport Sticking for Mobile Cart Bar (IntersectionObserver sentinel)
function setupStickyCartBar() {
  const cartBar = document.querySelector('.mobile-cart-bar');
  const sentinel = document.getElementById('menuEndSentinel');
  if (!cartBar || !sentinel) return;

  function updateStickyState() {
    if (window.innerWidth >= 1024) return;

    const sentinelRect = sentinel.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Pin to viewport bottom while browsing menu (sentinel is below screen bottom)
    if (sentinelRect.top > viewportHeight - 92) {
      cartBar.classList.add('is-sticky');
    } else {
      // Rest in natural document flow between menu and footer upon reaching menu end
      cartBar.classList.remove('is-sticky');
    }
  }

  window.addEventListener('scroll', updateStickyState, { passive: true });
  window.addEventListener('resize', updateStickyState, { passive: true });
  updateStickyState();
}

// Location Modal Controls
function setupLocationModal() {
  const modal = document.getElementById('locationModal');
  if (!modal) return;

  const openBtns = document.querySelectorAll('.btn-change-location');
  const closeBtn = document.getElementById('closeLocationModalBtn');
  const detectBtn = document.getElementById('btnDetectLocation');
  const manualBtn = document.getElementById('btnManualLocation');
  const searchInput = document.getElementById('locationSearchInput');

  openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  if (detectBtn) {
    detectBtn.addEventListener('click', () => {
      detectBtn.innerHTML = `<span>Detecting GPS...</span>`;
      setTimeout(() => {
        window.appState.setDeliveryAddress('12, Park Street, Kolkata 700016');
        detectBtn.innerHTML = `
          <svg style="width: 18px; height: 18px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
          </svg>
          <span>Use current location</span>
        `;
        modal.classList.remove('active');
      }, 600);
    });
  }

  if (manualBtn) {
    manualBtn.addEventListener('click', () => {
      if (searchInput && searchInput.value.trim()) {
        window.appState.setDeliveryAddress(searchInput.value.trim());
      }
      modal.classList.remove('active');
    });
  }
}

window.renderStepper = renderStepper;
window.updateCartUI = updateCartUI;
window.setupStickyCartBar = setupStickyCartBar;
window.setupLocationModal = setupLocationModal;
