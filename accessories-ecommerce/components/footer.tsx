export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Lumière</h3>
            <p className="text-background/70 font-light text-sm leading-relaxed">
              Premium accessories for the modern woman.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide">Shop</h4>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <a href="#" className="hover:text-primary transition">
                  Bracelets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Earrings
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Necklaces
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Hair Accessories
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide">Support</h4>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <a href="#" className="hover:text-primary transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide">Legal</h4>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <a href="#" className="hover:text-primary transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm font-light text-background/70">
          <p>&copy; 2025 Lumière Accessories. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
