/* JS: Home Page Application & Dish Catalog Controller */

const DISHES_CATALOG = [
  {
    id: 'biryani-1',
    name: 'Hyderabadi Chicken Biryani',
    price: 249,
    prepTime: '30 mins',
    category: 'biryani',
    diet: 'nonveg',
    desc: 'Dum-cooked basmati, saffron milk, fried onions, served with signature mint raita and mirchi ka salan.',
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'roll-1',
    name: 'Paneer Tikka Kathi Roll',
    price: 149,
    prepTime: '20 mins',
    category: 'rolls',
    diet: 'veg',
    desc: 'Charred paneer tikka, mint mayo, pickled onions wrapped in crispy flaky laccha paratha.',
    img: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'kebab-1',
    name: 'Mutton Seekh Kebab (6 pc)',
    price: 299,
    prepTime: '35 mins',
    category: 'kebabs',
    diet: 'nonveg',
    desc: 'Hand-minced mutton, green chilli, smoked over charcoal embers, served with tangy green mint chutney.',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'dessert-1',
    name: 'Gulab Jamun Cheesecake',
    price: 129,
    prepTime: '15 mins',
    category: 'desserts',
    diet: 'veg',
    desc: 'Baked velvety cheesecake slice topped with soft warm gulab jamun, rose syrup, and powdered pistachio dust.',
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'roll-2',
    name: 'Kolkata Chicken Roll',
    price: 139,
    prepTime: '18 mins',
    category: 'rolls',
    diet: 'nonveg',
    desc: 'Flaky paratha layered with fried egg, rolled with tender roasted spiced chicken tenders, fresh lime, and pickled onions.',
    img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'biryani-2',
    name: 'Zaikaa Family Pack Biryani',
    price: 699,
    prepTime: '35 mins',
    category: 'biryani',
    diet: 'nonveg',
    desc: 'Clay pot sealed jumbo feast with 4 pieces succulent chicken, 2 golden spiced potatoes, 2 boiled eggs, and 2 bowls raita.',
    img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'biryani-3',
    name: 'Zaikaa Family Pack Biryani',
    price: 699,
    prepTime: '35 mins',
    category: 'biryani',
    diet: 'nonveg',
    desc: 'Clay pot sealed jumbo feast with 4 pieces succulent chicken, 2 golden spiced potatoes, 2 boiled eggs, and 2 bowls raita.',
    img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'biryani-4',
    name: 'Zaikaa Family Pack Biryani',
    price: 699,
    prepTime: '35 mins',
    category: 'biryani',
    diet: 'nonveg',
    desc: 'Clay pot sealed jumbo feast with 4 pieces succulent chicken, 2 golden spiced potatoes, 2 boiled eggs, and 2 bowls raita.',
    img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'biryani-5',
    name: 'Zaikaa Family Pack Biryani',
    price: 699,
    prepTime: '35 mins',
    category: 'biryani',
    diet: 'nonveg',
    desc: 'Clay pot sealed jumbo feast with 4 pieces succulent chicken, 2 golden spiced potatoes, 2 boiled eggs, and 2 bowls raita.',
    img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'biryani-6',
    name: 'Zaikaa Family Pack Biryani',
    price: 699,
    prepTime: '35 mins',
    category: 'biryani',
    diet: 'nonveg',
    desc: 'Clay pot sealed jumbo feast with 4 pieces succulent chicken, 2 golden spiced potatoes, 2 boiled eggs, and 2 bowls raita.',
    img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&auto=format&fit=crop&q=80'
  }
];

function renderDishes() {
  const container = document.getElementById('dishesGrid');
  if (!container) return;

  container.innerHTML = DISHES_CATALOG.map(dish => {
    const qty = window.appState.getItemQty(dish.id);
    return `
      <article class="dish-card" data-id="${dish.id}">
        <div class="dish-details">
          <div class="dish-header">
            <span class="diet-tag ${dish.diet}"></span>
            <h3 class="dish-title">${dish.name}</h3>
          </div>
          <div class="dish-meta">
            <span class="dish-price">₹${dish.price}</span>
            <span>•</span>
            <span class="dish-prep-time">
              <svg style="width: 13px; height: 13px;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke-width="2"></circle>
                <path d="M12 6v6l4 2" stroke-width="2"></path>
              </svg>
              ${dish.prepTime}
            </span>
          </div>
          <p class="dish-desc">${dish.desc}</p>
        </div>
        <div class="dish-media">
          <img class="dish-img" src="${dish.img}" alt="${dish.name}" loading="lazy" />
          <div class="dish-stepper-wrap">
            ${window.renderStepper(dish.id, qty)}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  // Subscribe UI updates
  window.appState.subscribe(state => {
    window.updateCartUI(state);
    renderDishes();
  });

  window.updateCartUI(window.appState);
  window.setupLocationModal();
  window.setupStickyCartBar();
  renderDishes();

  // Event Delegation for Dish ADD / Stepper Buttons
  const container = document.getElementById('dishesGrid');
  if (container) {
    container.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.btn-add-dish');
      const minusBtn = e.target.closest('.btn-minus');
      const plusBtn = e.target.closest('.btn-plus');

      if (addBtn) {
        const id = addBtn.dataset.id;
        const dish = DISHES_CATALOG.find(d => d.id === id);
        if (dish) window.appState.addItem(dish);
      } else if (minusBtn) {
        const stepper = minusBtn.closest('.stepper-control');
        if (stepper) {
          const id = stepper.dataset.id;
          window.appState.removeItem(id);
        }
      } else if (plusBtn) {
        const stepper = plusBtn.closest('.stepper-control');
        if (stepper) {
          const id = stepper.dataset.id;
          const dish = DISHES_CATALOG.find(d => d.id === id);
          if (dish) window.appState.addItem(dish);
        }
      }
    });
  }
});
