const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 1499, icon: "🎧" },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 2199, icon: "⌚" },
  { id: 3, name: "Backpack", category: "Fashion", price: 899, icon: "🎒" },
  { id: 4, name: "Sneakers", category: "Fashion", price: 1299, icon: "👟" },
  { id: 5, name: "Desk Lamp", category: "Home", price: 699, icon: "💡" },
  { id: 6, name: "Coffee Mug", category: "Home", price: 499, icon: "☕" }
];

let cart = [];
let selectedCategory = "All";

const grid = document.getElementById("product-grid");
const search = document.getElementById("search");

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function displayProducts() {
  const term = search.value.trim().toLowerCase();

  const result = products.filter(product =>
    (selectedCategory === "All" || product.category === selectedCategory) &&
    product.name.toLowerCase().includes(term)
  );

  grid.innerHTML = result.length
    ? result.map(product => `
        <article class="product-card">
          <div class="product-art">${product.icon}</div>
          <h3>${product.name}</h3>
          <p class="price">${formatPrice(product.price)}</p>
          <button class="add" data-id="${product.id}">Add to Cart</button>
        </article>
      `).join("")
    : "<p>No products found.</p>";
}

function addToCart(id) {
  const item = cart.find(product => product.id === id);

  if (item) {
    item.quantity += 1;
  } else {
    const product = products.find(product => product.id === id);
    cart.push({ ...product, quantity: 1 });
  }

  displayCart();
}

function removeItem(id) {
  cart = cart.filter(product => product.id !== id);
  displayCart();
}

function displayCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = formatPrice(total);

  const cartItems = document.getElementById("cart-items");

  cartItems.innerHTML = cart.length
    ? cart.map(item => `
        <div class="cart-row">
          ${item.name} × ${item.quantity}<br>
          ${formatPrice(item.price * item.quantity)}
          <button class="remove" data-remove="${item.id}">Remove</button>
        </div>
      `).join("")
    : "<p>Your cart is empty.</p>";
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (button) addToCart(Number(button.dataset.id));
});

document.getElementById("cart-items").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (button) removeItem(Number(button.dataset.remove));
});

document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    displayProducts();
  });
});

search.addEventListener("input", displayProducts);

document.getElementById("cart-toggle").addEventListener("click", () => {
  document.getElementById("cart-panel").classList.add("open");
});

document.getElementById("cart-close").addEventListener("click", () => {
  document.getElementById("cart-panel").classList.remove("open");
});

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty.");
  } else {
    alert("Thank you for shopping with ShopSmart! This is a demo checkout; no payment is collected.");
  }
});

displayProducts();
displayCart();
