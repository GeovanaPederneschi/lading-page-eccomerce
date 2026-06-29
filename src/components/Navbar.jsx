import { ShoppingCart, Search, Menu, Zap } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [cartCount] = useState(0)

  return (
    <header className="sticky top-0 z-50 bg-[#0D0D0D] border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1.5 shrink-0">
          <Zap className="w-6 h-6 text-[#FF6B00] fill-[#FF6B00]" />
          <span className="text-white font-black text-2xl tracking-tight">
            Tech<span className="text-[#FF6B00]">Now</span>
          </span>
        </a>

        {/* Search bar */}
        <div className="hidden md:flex flex-1 max-w-xl relative">
          <input
            type="text"
            placeholder="Buscar produtos, marcas e categorias..."
            className="w-full bg-white/10 text-white placeholder-white/40 rounded-full px-5 pr-12 py-2.5 text-sm border border-white/10 focus:outline-none focus:border-[#FF6B00] transition-colors"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="md:hidden text-white/70 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="relative text-white/70 hover:text-white transition-colors">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#FF6B00] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden text-white/70 hover:text-white transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <button className="hidden md:block bg-[#FF6B00] hover:bg-[#D95800] text-white text-sm font-bold px-5 py-2 rounded-full transition-colors">
            Entrar
          </button>
        </div>
      </div>
    </header>
  )
}
