"use client"

import { useState } from "react"
import ProductCard from "./product-card"

interface ProductGridProps {
  onAddToCart: (productId: string) => void
  addedItems: { [key: string]: number }
}

const PRODUCTS = [
  {
    id: "1",
    name: "Delicate Gold Bracelet",
    category: "Bracelets",
    price: 45.0,
    image: "/elegant-gold-bracelet-for-women.jpg",
  },
  {
    id: "2",
    name: "Pearl Drop Earrings",
    category: "Earrings",
    price: 55.0,
    image: "/pearl-drop-earrings-elegant.jpg",
  },
  {
    id: "3",
    name: "Layered Gold Necklace",
    category: "Necklaces",
    price: 65.0,
    image: "/layered-gold-necklace-women.jpg",
  },
  {
    id: "4",
    name: "Crystal Hair Clip",
    category: "Hair Accessories",
    price: 35.0,
    image: "/crystal-hair-clip-elegant.jpg",
  },
  {
    id: "5",
    name: "Rose Gold Bangle",
    category: "Bracelets",
    price: 50.0,
    image: "/rose-gold-bangle-bracelet.jpg",
  },
  {
    id: "6",
    name: "Vintage Headband",
    category: "Hair Accessories",
    price: 40.0,
    image: "/vintage-headband-women.jpg",
  },
]

const CATEGORIES = ["All", "Bracelets", "Earrings", "Necklaces", "Hair Accessories"]

export default function ProductGrid({ onAddToCart, addedItems }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProducts =
    selectedCategory === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === selectedCategory)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-light text-sm tracking-widest uppercase mb-4">Our Collection</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Curated Accessories</h2>
          <p className="text-muted font-light max-w-2xl mx-auto">
            Each piece is carefully selected to bring elegance and sophistication to your everyday style.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-light text-sm transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-background"
                  : "bg-accent text-foreground hover:bg-accent-light"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              isAdded={!!addedItems[product.id]}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
