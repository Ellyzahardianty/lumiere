import { CartManager } from "../components/CartManager.jsx"

let products = []
const cartManager = new CartManager()
let currentFilter = "All"

async function initApp() {
  await loadProducts()
  renderProducts()
  updateCartUI()
  setupEventListeners()
}

async function loadProducts() {
  try {
    const response = await fetch("/data/products.json")
    const data = await response.json()
    products = data.products
  } catch (error) {
    console.error("Error loading products:", error)
  }
}

function renderProducts() {
  const productsGrid = document.getElementById("products-grid")

  if (!productsGrid) return

  const filteredProducts = currentFilter === "All" ? products : products.filter((p) => p.category === currentFilter)

  productsGrid.innerHTML = filteredProducts
    .map(
      (product) => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <div class="product-actions">
          <button class="btn btn-secondary btn-small" onclick="addToCart(${product.id})">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
    )
    .join("")
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId)
  if (product) {
    cartManager.addItem(product, 1)
    updateCartUI()
    showNotification(`${product.name} added to cart!`)
  }
}

function removeFromCart(productId) {
  cartManager.removeItem(productId)
  renderCart()
  updateCartUI()
}

function updateItemQuantity(productId, quantity) {
  const newQuantity = Number.parseInt(quantity)
  if (newQuantity > 0) {
    cartManager.updateQuantity(productId, newQuantity)
    renderCart()
    updateCartUI()
  }
}

function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items")
  const cartEmpty = document.getElementById("cart-empty")
  const cart = cartManager.getCart()

  if (!cartItemsContainer) return

  if (cart.length === 0) {
    cartItemsContainer.style.display = "none"
    if (cartEmpty) cartEmpty.style.display = "block"
    return
  }

  if (cartEmpty) cartEmpty.style.display = "none"
  cartItemsContainer.style.display = "block"

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="quantity-control">
          <button onclick="updateItemQuantity(${item.id}, ${item.quantity - 1})">−</button>
          <input type="number" class="quantity-input" value="${item.quantity}" 
                 onchange="updateItemQuantity(${item.id}, this.value)">
          <button onclick="updateItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <div>
        <div style="margin-bottom: 1rem; font-weight: 600; color: var(--primary-color);">
          $${(item.price * item.quantity).toFixed(2)}
        </div>
        <button class="btn btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `,
    )
    .join("")

  updateCartSummary()
}

function updateCartSummary() {
  const subtotal = cartManager.getTotal()
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const summaryContainer = document.getElementById("cart-summary")
  if (summaryContainer) {
    summaryContainer.innerHTML = `
      <div class="summary-row">
        <span>Subtotal:</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      <div class="summary-row">
        <span>Tax (10%):</span>
        <span>$${tax.toFixed(2)}</span>
      </div>
      <div class="summary-row total">
        <span>Total:</span>
        <span>$${total.toFixed(2)}</span>
      </div>
      <button class="btn checkout-btn" onclick="checkout()">Proceed to Checkout</button>
    `
  }
}

function updateCartUI() {
  const cartCount = cartManager.getCartCount()
  const cartCountElement = document.getElementById("cart-count")

  if (cartCountElement) {
    cartCountElement.textContent = cartCount
    cartCountElement.style.display = cartCount > 0 ? "flex" : "none"
  }
}

function setupEventListeners() {
  const filterButtons = document.querySelectorAll(".filter-btn")
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      filterButtons.forEach((b) => b.classList.remove("active"))
      e.target.classList.add("active")
      currentFilter = e.target.textContent
      renderProducts()
    })
  })

  // Set first filter as active
  if (filterButtons.length > 0) {
    filterButtons[0].classList.add("active")
  }
}

function showNotification(message) {
  const notification = document.createElement("div")
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: var(--success);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 4px;
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.remove()
  }, 3000)
}

function checkout() {
  alert("Thank you for your purchase! This is a demo checkout.")
  cartManager.clearCart()
  renderCart()
  updateCartUI()
}

document.addEventListener("DOMContentLoaded", initApp)

// Make functions globally available
window.addToCart = addToCart
window.removeFromCart = removeFromCart
window.updateItemQuantity = updateItemQuantity
window.checkout = checkout
