import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })
const lato = Lato({ weight: ["300", "400", "700"], subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Lumière Accessories - Premium Women's Accessories",
  description: "Discover elegant and modern women's accessories including bracelets, earrings, necklaces, and more.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable} font-sans bg-background text-foreground`}>
        {children}
      </body>
    </html>
  )
}
