"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import CartItems from "@/components/cart-items"
import Footer from "@/components/footer"

const PRODUCTS = [
  {
    id: "1",
    name: "Delicate Gold Bracelet",
    price: 45.0,
    image: "/elegant-gold-bracelet-for-women.jpg",
  },
  {
    id: "2",
    name: "Pearl Drop Earrings",
    price: 55.0,
    image: "/pearl-drop-earrings-elegant.jpg",
  },
  {
    id: "3",
    name: "Layered Gold Necklace",
    price: 65.0,
    image: "/layered-gold-necklace-women.jpg",
  },
  {
    id: "4",
    name: "Crystal Hair Clip",
    price: 35.0,
    image: "/crystal-hair-clip-elegant.jpg",
  },
  {
    id: "5",
    name: "Rose Gold Bangle",
    price: 50.0,
    image: "/rose-gold-bangle-bracelet.jpg",
  },
  {
    id: "6",
    name: "Vintage Headband",
    price: 40.0,
    image: "/vintage-headband-women.jpg",
  },
]

export default function CartPage() {
  const [cart, setCart] = useState<{ [key: string]: number }>({})
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart)
      setCart(parsedCart)
      setCartCount(Object.values(parsedCart).reduce((a: number, b: number) => a + b, 0))
    }
  }, [])

  const handleUpdateCart = (updatedCart: { [key: string]: number }) => {
    setCart(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
    setCartCount(Object.values(updatedCart).reduce((a: number, b: number) => a + b, 0))
  }

  const cartItems = Object.entries(cart)
    .filter(([_, quantity]) => quantity > 0)
    .map(([productId, quantity]) => {
      const product = PRODUCTS.find((p) => p.id === productId)
      return product ? { ...product, quantity } : null
    })
    .filter(Boolean)

  const totalPrice = cartItems.reduce((sum, item) => sum + (item?.price || 0) * (item?.quantity || 0), 0)

  return (
    <main className="min-h-screen bg-background">
      <Header cartCount={cartCount} />
      <CartItems items={cartItems} totalPrice={totalPrice} onUpdateCart={handleUpdateCart} />
      <Footer />
    </main>
  )
}
