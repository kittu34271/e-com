const API_URL = window.location.protocol === "file:"\n  ? "http://localhost:8080/api/products"\n  : "/api/products";
const productGrid = document.getElementById("product-grid");
const statusText = document.getElementById("product-status");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");
const cartPanel = document.getElementById("cart-panel");
let products = [];
let cart = JSON.parse(localStorage.getItem("shopease-cart") || "[]");

document.getElementById("year").textContent = new Date().getFullYear();

async function loadProducts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("API returned " + response.status);
    products = await response.json();
    populateCategories();
    renderProducts();
    statusText.textContent = products.length + " products available";
  } catch (error) {
    statusText.textContent = "Could not connect to the product API.";
    productGrid.innerHTML = '<p class="empty-message">Start the Spring Boot backend and make sure MySQL is configured. ' + escapeHtml(error.message) + '</p>';
  }
}

function populateCategories() {
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))].sort();
  categoryFilter.innerHTML = '<option value="all">All categories</option>';
  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let shown = products.filter(p =>
    (p.name || "").toLowerCase().includes(query) ||
    (p.description || "").toLowerCase().includes(query)
  );
  if (categoryFilter.value !== "all") shown = shown.filter(p => p.category === categoryFilter.value);
  if (sortSelect.value === "price-asc") shown.sort((a,b) => a.price-b.price);
  if (sortSelect.value === "price-desc") shown.sort((a,b) => b.price-a.price);
  if (sortSelect.value === "name") shown.sort((a,b) => a.name.localeCompare(b.name));
  productGrid.innerHTML = "";
  if (!shown.length) {
    productGrid.innerHTML = '<p class="empty-message">No products found.</p>';
    return;
  }
  shown.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    const image = product.imageUrl
      ? '<img src="' + escapeAttribute(product.imageUrl) + '" alt="' + escapeAttribute(product.name) + '" style="width:100%;height:145px;object-fit:cover;border-radius:10px">'
      : '<div class="product-image" aria-hidden="true">🛍️</div>';
    card.innerHTML = image +
      '<h3>' + escapeHtml(product.name) + '</h3>' +
      '<p>' + escapeHtml(product.description || "Quality product from ShopEase.") + '</p>' +
      '<div class="product-meta"><span class="price">' + formatPrice(product.price) + '</span>' +
      '<button class="add-button" type="button" ' + (product.stock <= 0 ? "disabled" : "") + '>Add to cart</button></div>';
    card.querySelector("button").addEventListener("click", () => addToCart(product));
    productGrid.appendChild(card);
  });
}

function addToCart(product) {
  const item = cart.find(row => row.id === product.id);
  if (item) item.quantity += 1;
  else cart.push({id: product.id, name: product.name, price: product.price, quantity: 1});
  saveCart();
}

function saveCart() {
  localStorage.setItem("shopease-cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = formatPrice(cart.reduce((sum,item) => sum + item.price * item.quantity, 0));
  const container = document.getElementById("cart-items");
  container.innerHTML = "";
  if (!cart.length) {
    container.innerHTML = '<p class="empty-message">Your cart is empty.</p>';
    return;
  }
  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = '<div><strong>' + escapeHtml(item.name) + '</strong><small>' + formatPrice(item.price) + ' × ' + item.quantity + '</small></div>' +
      '<button type="button" aria-label="Remove ' + escapeAttribute(item.name) + '">Remove</button>';
    row.querySelector("button").addEventListener("click", () => {
      cart = cart.filter(product => product.id !== item.id);
      saveCart();
    });
    container.appendChild(row);
  });
}

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR"}).format(Number(value) || 0);
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function escapeAttribute(value) { return escapeHtml(value); }

document.getElementById("cart-toggle").addEventListener("click", () => { cartPanel.hidden = false; });
document.getElementById("cart-close").addEventListener("click", () => { cartPanel.hidden = true; });
document.getElementById("checkout-button").addEventListener("click", () => {
  if (!cart.length) { alert("Your cart is empty."); return; }
  alert("Demo checkout only. Payment and order processing are not connected yet.");
});
[searchInput, categoryFilter, sortSelect].forEach(control => control.addEventListener("input", renderProducts));
renderCart();
loadProducts();
