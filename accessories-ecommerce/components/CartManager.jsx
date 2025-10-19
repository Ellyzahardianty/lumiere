export class CartManager {
  constructor() {
    this.cart = this.loadCart()
  }

  loadCart() {
    const saved = localStorage.getItem("cart")
    return saved ? JSON.parse(saved) : []
  }

  saveCart() {
    localStorage.setItem("cart", JSON.stringify(this.cart))
  }

  addItem(product, quantity = 1) {
    const existingItem = this.cart.find((item) => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      this.cart.push({
        ...product,
        quantity: quantity,
      })
    }

    this.saveCart()
    return this.cart
  }

  removeItem(productId) {
    this.cart = this.cart.filter((item) => item.id !== productId)
    this.saveCart()
    return this.cart
  }

  updateQuantity(productId, quantity) {
    const item = this.cart.find((item) => item.id === productId)

    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId)
      } else {
        item.quantity = quantity
        this.saveCart()
      }
    }

    return this.cart
  }

  getTotal() {
    return this.cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  getCartCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0)
  }

  getCart() {
    return this.cart
  }

  clearCart() {
    this.cart = []
    this.saveCart()
    return this.cart
  }
}

export default CartManager
