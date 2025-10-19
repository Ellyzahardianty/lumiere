"use client"

import { useState } from "react"
import Header from "@/components/header"
import ProductGrid from "@/components/product-grid"
import Footer from "@/components/footer"

export default function ProductsPage() {
  const [cartCount, setCartCount] = useState(0)
  const [cart, setCart] = useState<{ [key: string]: number }>({})

  const handleAddToCart = (productId: string) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }))
    setCartCount((prev) => prev + 1)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header cartCount={cartCount} />
      <ProductGrid onAddToCart={handleAddToCart} addedItems={cart} />
      <Footer />
    </main>
  )
}
