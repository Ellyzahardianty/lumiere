"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"

interface HeaderProps {
  cartCount: number
}

export default function Header({ cartCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-background font-serif text-lg font-bold">L</span>
            </div>
            <span className="font-serif text-xl font-bold text-foreground hidden sm:inline">Lumière</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-foreground hover:text-primary font-light">
              Shop
            </Link>
            <Link href="/products" className="text-foreground hover:text-primary font-light">
              Collections
            </Link>
            <Link href="/" className="text-foreground hover:text-primary font-light">
              About
            </Link>
          </nav>

          {/* Cart Icon */}
          <Link href="/cart" className="relative flex items-center gap-2 hover:text-primary">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-background text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
