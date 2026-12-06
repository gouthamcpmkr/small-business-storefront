/* JS: Shared Application State & Cart Management */
const INITIAL_CART = [
  {
    id: 'biryani-1',
    name: 'Hyderabadi Chicken Biryani',
    price: 249,
    prepTime: '30 mins',
    diet: 'nonveg',
    qty: 2,
    desc: 'Dum basmati, saffron, fried onions + raita cup on side. Slow cooked with marinated chicken cutlets.',
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'roll-1',
    name: 'Paneer Tikka Kathi Roll',
    price: 149,
    prepTime: '20 mins',
    diet: 'veg',
    qty: 1,
    desc: 'Extra mint mayo, no onion, laccha paratha fresh off tawa rolled with charred malai paneer cubes.',
    img: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'cheesecake-1',
    name: 'Gulab Jamun Cheesecake',
    price: 129,
    prepTime: '15 mins',
    diet: 'veg',
    qty: 1,
    desc: 'Single slice, pistachio dust, chilled creamy fusion layered over graham crumb crust.',
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&auto=format&fit=crop&q=80'
  }
];

class CartState {
  constructor() {
    this.cart = this.loadCart();
    this.deliveryAddress = localStorage.getItem('zaikaa_address') || 'Zaikaa, Park Street';
    this.listeners = [];
  }

  loadCart() {
    const saved = localStorage.getItem('zaikaa_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved cart:', e);
      }
    }
    return [...INITIAL_CART];
  }

  saveCart() {
    localStorage.setItem('zaikaa_cart', JSON.stringify(this.cart));
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notify() {
    this.listeners.forEach(fn => fn(this));
  }

  getCart() {
    return this.cart;
  }

  getItemQty(id) {
    const item = this.cart.find(i => i.id === id);
    return item ? item.qty : 0;
  }

  addItem(dish) {
    const existing = this.cart.find(i => i.id === dish.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.cart.push({ ...dish, qty: 1 });
    }
    this.saveCart();
  }

  removeItem(id) {
    const existing = this.cart.find(i => i.id === id);
    if (existing) {
      if (existing.qty > 1) {
        existing.qty -= 1;
      } else {
        this.cart = this.cart.filter(i => i.id !== id);
      }
      this.saveCart();
    }
  }

  getItemCount() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  getItemTotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  getCGST() {
    const total = this.getItemTotal();
    return total > 0 ? total * 0.025 : 0;
  }

  getSGST() {
    const total = this.getItemTotal();
    return total > 0 ? total * 0.025 : 0;
  }

  getConvenienceFee() {
    const total = this.getItemTotal();
    return total > 0 ? 4.99 : 0;
  }

  getDeliveryFee() {
    return 0;
  }

  getTaxesAndFees() {
    return this.getCGST() + this.getSGST() + this.getConvenienceFee();
  }

  getFinalTotal() {
    return this.getItemTotal() + this.getDeliveryFee() + this.getTaxesAndFees();
  }

  getEstimatedPrepTime() {
    return calculateEstimatedPrepTime(this.cart);
  }

  setDeliveryAddress(address) {
    this.deliveryAddress = address;
    localStorage.setItem('zaikaa_address', address);
    this.notify();
  }

  getDeliveryAddress() {
    return this.deliveryAddress;
  }
}

function calculateEstimatedPrepTime(cartItems) {
  if (!cartItems || cartItems.length === 0) return 0;

  const prepTimes = [];
  cartItems.forEach(item => {
    let timeVal = item.prepTime;
    if (!timeVal && typeof DISHES_CATALOG !== 'undefined' && Array.isArray(DISHES_CATALOG)) {
      const match = DISHES_CATALOG.find(d => d.id === item.id);
      if (match) timeVal = match.prepTime;
    }

    let mins = 20;
    if (typeof timeVal === 'number') {
      mins = timeVal;
    } else if (typeof timeVal === 'string') {
      const parsed = parseInt(timeVal, 10);
      if (!isNaN(parsed)) mins = parsed;
    }

    const qty = item.qty || 1;
    for (let k = 0; k < qty; k++) {
      prepTimes.push(mins);
    }
  });

  if (prepTimes.length === 0) return 0;

  // Multiprocessor greedy scheduling for parallel chefs
  prepTimes.sort((a, b) => b - a);
  const CHEFS = 2;
  const chefLoads = new Array(CHEFS).fill(0);

  prepTimes.forEach(mins => {
    let minIdx = 0;
    for (let i = 1; i < CHEFS; i++) {
      if (chefLoads[i] < chefLoads[minIdx]) {
        minIdx = i;
      }
    }
    chefLoads[minIdx] += mins;
  });

  return Math.max(...chefLoads);
}

window.calculateEstimatedPrepTime = calculateEstimatedPrepTime;
window.appState = new CartState();
