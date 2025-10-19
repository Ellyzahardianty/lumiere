"use client"

import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-accent-light via-background to-accent flex items-center justify-center overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Company Name */}
        <p className="text-primary font-light text-sm tracking-widest uppercase mb-6">Lumière Accessories</p>

        {/* Main Heading */}
        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          Elegance in Every Detail
        </h1>

        {/* Description */}
        <p className="text-muted text-lg sm:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
          Discover our curated collection of premium women's accessories. From delicate bracelets to statement
          necklaces, each piece is crafted with sophistication and grace.
        </p>

        {/* CTA Button */}
        <Link
          href="/products"
          className="inline-block px-8 py-4 bg-primary text-background font-serif text-lg font-semibold hover:bg-primary-dark rounded-sm transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Start Shopping
        </Link>
      </div>
    </section>
  )
}
