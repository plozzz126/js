const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const totalEl = document.getElementById("total");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const clearCartBtn = document.getElementById("clearCartBtn");

const store = {
  products: [
    { id: 1, title: "Phone", price: 150000 },
    { id: 2, title: "Laptop", price: 550000 },
    { id: 3, title: "Headphones", price: 35000 },
    { id: 4, title: "Mouse", price: 9000 },
    { id: 5, title: "Keyboard", price: 18000 }
  ],
  cart: [],

  getProducts() {
    return [...this.products];
  },

  addToCart(id, qty = 1) {
    const product = this.products.find((item) => item.id === id);
    if (!product) return;

    const existing = this.cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({ ...product, qty });
    }

    this.renderCart();
  },

  // rest-параметр для массового добавления
  addManyToCart(...ids) {
    ids.forEach((id) => this.addToCart(id));
  },

  removeFromCart(id) {
    const existing = this.cart.find((item) => item.id === id);
    if (!existing) return;

    if (existing.qty > 1) {
      existing.qty -= 1;
    } else {
      this.cart = this.cart.filter((item) => item.id !== id);
    }

    this.renderCart();
  },

  clearCart() {
    this.cart = [];
    this.renderCart();
  },

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  searchProducts(query) {
    const q = query.trim().toLowerCase();
    if (!q) return this.getProducts();
    return this.products.filter((p) => p.title.toLowerCase().includes(q));
  },

  sortProducts(products, order) {
    if (order === "default") return products;
    const copy = [...products];
    copy.sort((a, b) => (order === "asc" ? a.price - b.price : b.price - a.price));
    return copy;
  },

  renderProducts(items = this.products) {
    productsContainer.innerHTML = "";

    items.forEach((product) => {
      const { id, title, price } = product; // деструктуризация
      const card = document.createElement("article");
      card.className = "product";
      card.innerHTML = `
        <h3>${title}</h3>
        <p>${price.toLocaleString("ru-RU")} ₸</p>
        <div class="actions">
          <button data-action="add" data-id="${id}">Добавить</button>
        </div>
      `;
      productsContainer.appendChild(card);
    });
  },

  renderCart() {
    cartContainer.innerHTML = "";

    if (this.cart.length === 0) {
      cartContainer.innerHTML = "<p class='muted'>Корзина пуста.</p>";
      totalEl.textContent = "0 ₸";
      return;
    }

    this.cart.forEach((item) => {
      const row = document.createElement("article");
      row.className = "cart-item";
      row.innerHTML = `
        <strong>${item.title}</strong>
        <p>${item.qty} x ${item.price.toLocaleString("ru-RU")} ₸ = ${(item.qty * item.price).toLocaleString("ru-RU")} ₸</p>
        <div class="actions">
          <button class="secondary" data-action="plus" data-id="${item.id}">+</button>
          <button class="danger" data-action="minus" data-id="${item.id}">-</button>
        </div>
      `;
      cartContainer.appendChild(row);
    });

    totalEl.textContent = `${this.getCartTotal().toLocaleString("ru-RU")} ₸`;
  }
};

function redrawCatalog() {
  const searched = store.searchProducts(searchInput.value);
  const sorted = store.sortProducts(searched, sortSelect.value);
  store.renderProducts(sorted);
}

productsContainer.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  if (target.dataset.action !== "add") return;
  store.addToCart(Number(target.dataset.id));
});

cartContainer.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const id = Number(target.dataset.id);
  if (target.dataset.action === "plus") {
    store.addToCart(id);
  }
  if (target.dataset.action === "minus") {
    store.removeFromCart(id);
  }
});

searchInput.addEventListener("input", redrawCatalog);
sortSelect.addEventListener("change", redrawCatalog);
clearCartBtn.addEventListener("click", () => store.clearCart());

store.renderProducts();
store.renderCart();
