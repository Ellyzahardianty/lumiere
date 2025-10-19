"use client"

import { useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Footer from "@/components/footer"

export default function Home() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <main className="min-h-screen bg-background">
      <Header cartCount={cartCount} />
      <Hero />
      <Footer />
    </main>
  )
}
