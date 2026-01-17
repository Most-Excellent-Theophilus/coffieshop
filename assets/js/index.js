/* ============================
   DOM REFERENCES
============================ */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const cartIcon = document.getElementById("cartIcon");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

/* ============================
   CART STORAGE
============================ */
const CART_KEY = "cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/* ============================
   NAVIGATION
============================ */
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });
});

/* ============================
   CART SIDEBAR
============================ */
cartIcon.addEventListener("click", () => {
  cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
});

function closeCartSidebar() {
  cartSidebar.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

closeCart.addEventListener("click", closeCartSidebar);
cartOverlay.addEventListener("click", closeCartSidebar);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeCartSidebar();
});

/* ============================
   ADD TO CART
============================ */
document.addEventListener("click", e => {
  if (!e.target.classList.contains("add-to-cart")) return;

  const product = JSON.parse(e.target.dataset.product);
  const cart = getCart();

  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  renderCart();

  e.target.textContent = "Added ✓";
  setTimeout(() => (e.target.textContent = "Add to Cart"), 1000);
 cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
});

/* ============================
   CART RENDERING
============================ */
function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    showEmptyCart();
    cartCount.textContent = 0;
    cartTotal.textContent = "$0.00";
    return;
  }

  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <div class="cart-item-info">
      <img src='${item.image}'/>
     
        <h4>${item.name}</h4>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
      </div>

      <div class="cart-controls">
        <button onclick="updateQuantity(${index}, -1)">−</button>
        <span class="qty-value">${item.quantity}</span>
        <button onclick="updateQuantity(${index}, 1)">+</button>
        <button class="remove-btn" onclick="removeItem(${index})">✕</button>
      </div>
    `;

    cartItems.appendChild(div);
  });

  updateCartCount();
  updateCartTotal();
}

/* ============================
   CART ACTIONS
============================ */
function updateQuantity(index, change) {
  const cart = getCart();
  cart[index].quantity = Math.max(1, cart[index].quantity + change);
  saveCart(cart);
  renderCart();
}

function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

/* ============================
   CART TOTALS
============================ */
function updateCartCount() {
  const cart = getCart();
  cartCount.textContent = cart.reduce((sum, i) => sum + i.quantity, 0);
}

function updateCartTotal() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

/* ============================
   EMPTY CART
============================ */
function showEmptyCart() {
  cartItems.innerHTML = `
    <div class="empty-cart">
      <div class="empty-cart-icon">🛒</div>
      <p>Your cart is empty</p>
    </div>
  `;
}

/* ============================
   CHECKOUT
============================ */
function checkout() {
  alert("Proceeding to checkout!");
}

/* ============================
   INIT
============================ */
document.addEventListener("DOMContentLoaded", renderCart);
