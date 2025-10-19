"use client"

import Link from "next/link"
import Image from "next/image"
import { Plus, Minus, Trash2 } from "lucide-react"

interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

interface CartItemsProps {
  items: CartItem[]
  totalPrice: number
  onUpdateCart: (cart: { [key: string]: number }) => void
}

export default function CartItems({ items, totalPrice, onUpdateCart }: CartItemsProps) {
  const handleQuantityChange = (productId: string, newQuantity: number) => {
    const updatedCart: { [key: string]: number } = {}
    items.forEach((item) => {
      if (item.id === productId) {
        if (newQuantity > 0) {
          updatedCart[item.id] = newQuantity
        }
      } else {
        updatedCart[item.id] = item.quantity
      }
    })
    onUpdateCart(updatedCart)
  }

  const handleRemove = (productId: string) => {
    const updatedCart: { [key: string]: number } = {}
    items.forEach((item) => {
      if (item.id !== productId) {
        updatedCart[item.id] = item.quantity
      }
    })
    onUpdateCart(updatedCart)
  }

  if (items.length === 0) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Your Cart is Empty</h2>
          <p className="text-muted font-light mb-8">
            Explore our collection and add some beautiful accessories to your cart.
          </p>
          <Link
            href="/products"
            className="inline-block px-8 py-4 bg-primary text-background font-serif text-lg font-semibold hover:bg-primary-dark rounded-sm transition-all duration-300"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">Shopping Cart</h1>
          <p className="text-muted font-light">
            {items.length} item{items.length !== 1 ? "s" : ""} in your cart
          </p>
        </div>

        {/* Cart Items */}
        <div className="space-y-6 mb-12">
          {items.map((item) => (
            <div key={item.id} className="flex gap-6 pb-6 border-b border-border">
              {/* Product Image */}
              <div className="relative w-24 h-24 flex-shrink-0 rounded-sm overflow-hidden bg-accent-light">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{item.name}</h3>
                <p className="text-primary font-semibold mb-4">${item.price.toFixed(2)} each</p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-sm">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-accent transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-4 py-2 font-light">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-accent transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="p-2 text-muted hover:text-primary transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Item Total */}
              <div className="text-right">
                <p className="font-serif text-lg font-semibold text-foreground">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-accent-light rounded-sm p-8 mb-8">
          <div className="flex justify-between items-center mb-6 pb-6 border-b border-border">
            <span className="text-foreground font-light">Subtotal</span>
            <span className="font-serif text-lg font-semibold">${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center mb-6 pb-6 border-b border-border">
            <span className="text-foreground font-light">Shipping</span>
            <span className="font-serif text-lg font-semibold">Free</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-foreground font-semibold text-lg">Total</span>
            <span className="font-serif text-2xl font-bold text-primary">${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Button */}
        <button className="w-full py-4 bg-primary text-background font-serif text-lg font-semibold hover:bg-primary-dark rounded-sm transition-all duration-300 mb-4">
          Proceed to Checkout
        </button>

        {/* Coming Soon Message */}
        <p className="text-center text-muted text-sm font-light mb-6">Checkout feature coming soon!</p>

        {/* Continue Shopping */}
        <Link
          href="/products"
          className="block text-center py-3 border border-border text-foreground hover:bg-accent transition-colors rounded-sm font-light"
        >
          Continue Shopping
        </Link>
      </div>
    </section>
  )
}
