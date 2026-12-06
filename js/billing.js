/* JS: Billing & Checkout Page Logic */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize billing page with application cart state
  if (window.appState) {
    window.appState.subscribe(renderBillingPage);
    renderBillingPage(window.appState);
  }
});

function renderBillingPage(state) {
  const cartItems = state.getCart();
  const itemCount = state.getItemCount();
  const itemTotal = state.getItemTotal();
  const cgst = typeof state.getCGST === 'function' ? state.getCGST() : itemTotal * 0.025;
  const sgst = typeof state.getSGST === 'function' ? state.getSGST() : itemTotal * 0.025;
  const convenienceFee = typeof state.getConvenienceFee === 'function' ? state.getConvenienceFee() : (itemTotal > 0 ? 4.99 : 0);
  const finalTotal = state.getFinalTotal();

  // Update header address label
  document.querySelectorAll('.current-address-text').forEach(el => {
    el.textContent = `Zaikaa • Park Street • 2.1 km`;
  });

  // Update Grand Total and Item Breakdown
  const grandTotalEl = document.getElementById('grandTotalAmount');
  if (grandTotalEl) grandTotalEl.textContent = `₹${finalTotal.toFixed(2)}`;

  const taxesBadgeEl = document.getElementById('taxesBadgeMeta');
  if (taxesBadgeEl) taxesBadgeEl.textContent = `CGST & SGST (5%) • ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`;

  const payBtnTextEl = document.getElementById('payBtnText');
  if (payBtnTextEl) payBtnTextEl.textContent = `Pay now • ₹${finalTotal.toFixed(2)}`;

  // Render Itemized Order Rows
  const itemsContainer = document.getElementById('billingItemsContainer');
  if (itemsContainer) {
    if (cartItems.length === 0) {
      itemsContainer.innerHTML = `
        <div class="billing-item-row" style="justify-content: center; padding: 0.5rem 0;">
          <span style="color: var(--color-text-muted);">Your cart is currently empty.</span>
        </div>
      `;
    } else {
      const itemsHtml = cartItems.map(item => `
        <div class="billing-item-row">
          <span class="diet-dot ${item.diet || 'veg'}"></span>
          <span class="item-name-qty">${escapeHtml(item.name)} × ${item.qty}</span>
          <span class="item-price-val">₹${(item.price * item.qty).toFixed(2)}</span>
        </div>
      `).join('');

      const feeHtml = `
        <div class="billing-fee-row">
          <span>CGST (2.5%)</span>
          <span class="fee-price-val">₹${cgst.toFixed(2)}</span>
        </div>
        <div class="billing-fee-row">
          <span>SGST (2.5%)</span>
          <span class="fee-price-val">₹${sgst.toFixed(2)}</span>
        </div>
        <div class="billing-fee-row">
          <span>Convenience fee</span>
          <span class="fee-price-val">₹${convenienceFee.toFixed(2)}</span>
        </div>
      `;

      itemsContainer.innerHTML = itemsHtml + feeHtml;
    }
  }
}

/* Address Tag Pills Selection */
function setupAddressTagPills() {
  const tagPills = document.querySelectorAll('.address-tag-pill');
  tagPills.forEach(pill => {
    pill.addEventListener('click', () => {
      tagPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });
}

/* Payment Method Tabs Switching */
function setupPaymentMethodTabs() {
  const tabButtons = document.querySelectorAll('.payment-tab-btn');
  const panels = {
    upi: document.getElementById('panel-upi'),
    card: document.getElementById('panel-card'),
    netbanking: document.getElementById('panel-netbanking')
  };

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetMethod = btn.getAttribute('data-method');

      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      Object.keys(panels).forEach(key => {
        if (panels[key]) {
          panels[key].classList.toggle('active', key === targetMethod);
        }
      });
    });
  });
}

/* UPI & Bank Chip Selectors */
function setupPaymentChipSelectors() {
  // UPI App chips
  const upiChips = document.querySelectorAll('.upi-app-chip');
  upiChips.forEach(chip => {
    chip.addEventListener('click', () => {
      upiChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  // Bank selector chips
  const bankChips = document.querySelectorAll('.bank-chip');
  bankChips.forEach(chip => {
    chip.addEventListener('click', () => {
      bankChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
}

/* Execute Payment Micro-interaction */
function handleExecutePayment() {
  const payBtn = document.getElementById('payNowBtn');
  if (!payBtn || payBtn.disabled) return;

  const total = window.appState ? window.appState.getFinalTotal() : 520;
  const originalHtml = payBtn.innerHTML;

  // Show processing loader
  payBtn.disabled = true;
  payBtn.innerHTML = `
    <span class="material-symbols-outlined btn-lock-icon" style="animation: spin 1s linear infinite;">progress_activity</span>
    <span>Processing with Razorpay...</span>
  `;

  // Inject spin keyframe if not present
  if (!document.getElementById('spin-style')) {
    const style = document.createElement('style');
    style.id = 'spin-style';
    style.textContent = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
    document.head.appendChild(style);
  }

  setTimeout(() => {
    // Show success state
    payBtn.innerHTML = `
      <span class="material-symbols-outlined btn-lock-icon">check_circle</span>
      <span>Payment Successful!</span>
    `;
    payBtn.classList.add('success');

    // Save current address if changed
    const addrInput = document.getElementById('inputAddress');
    if (addrInput && addrInput.value && window.appState) {
      window.appState.setDeliveryAddress(addrInput.value);
    }

    setTimeout(() => {
      alert(`Order placed successfully!\nTotal: ₹${total.toFixed(0)}\nYour order will arrive in ~28 mins.`);
      payBtn.disabled = false;
      payBtn.classList.remove('success');
      payBtn.innerHTML = originalHtml;
    }, 800);
  }, 1200);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

window.handleExecutePayment = handleExecutePayment;
