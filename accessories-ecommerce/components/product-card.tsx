"use client"

import Image from "next/image"
import { ShoppingCart, Check } from "lucide-react"

interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
}

interface ProductCardProps {
  product: Product
  onAddToCart: (productId: string) => void
  isAdded: boolean
}

export default function ProductCard({ product, onAddToCart, isAdded }: ProductCardProps) {
  return (
    <div className="group">
      {/* Image Container */}
      <div className="relative mb-4 overflow-hidden rounded-sm bg-accent-light aspect-square">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Product Info */}
      <div className="mb-4">
        <p className="text-primary text-xs font-light tracking-widest uppercase mb-2">{product.category}</p>
        <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{product.name}</h3>
        <p className="text-primary font-semibold text-lg">${product.price.toFixed(2)}</p>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={() => onAddToCart(product.id)}
        disabled={isAdded}
        className={`w-full py-3 px-4 rounded-sm font-light text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
          isAdded ? "bg-accent text-muted cursor-not-allowed" : "bg-primary text-background hover:bg-primary-dark"
        }`}
      >
        {isAdded ? (
          <>
            <Check size={18} />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingCart size={18} />
            Add to Cart
          </>
        )}
      </button>
    </div>
  )
}
