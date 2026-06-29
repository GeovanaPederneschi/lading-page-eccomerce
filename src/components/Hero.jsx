import { ShoppingCart, Shield, Truck, Star, ChevronRight } from 'lucide-react'
import CountdownTimer from './CountdownTimer'

export default function Hero() {
  return (
    <section className="relative bg-[#0D0D0D] overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF6B00]/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FF6B00]/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left – copy */}
          <div className="animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FF6B00]/15 border border-[#FF6B00]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span className="text-[#FF6B00] text-sm font-semibold uppercase tracking-wider">
                Oferta Exclusiva · Só hoje
              </span>
            </div>

            <h1 className="text-white font-black leading-[1.05] mb-4">
              <span className="text-4xl md:text-5xl lg:text-6xl block">
                Notebook Pro X
              </span>
              <span className="text-4xl md:text-5xl lg:text-6xl block text-[#FF6B00]">
                Ultra Slim
              </span>
            </h1>

            <p className="text-white/60 text-lg mb-6 max-w-md font-medium">
              Intel Core i7 · 16GB RAM · SSD 512GB · Tela 15.6" Full HD IPS.
              Perfeito para trabalho e criação de conteúdo.
            </p>

            {/* Ratings */}
            <div className="flex items-center gap-3 mb-7">
              <div className="flex">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-white font-bold">4.9</span>
              <span className="text-white/40 text-sm">· 2.847 avaliações</span>
            </div>

            {/* Price block */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 inline-block">
              <p className="text-white/40 text-sm line-through font-medium mb-0.5">
                De: R$ 8.999,00
              </p>
              <p className="text-white/60 text-sm font-medium mb-2">
                Por apenas:
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-white/60 text-xl font-bold">R$</span>
                <span className="text-[#FF6B00] text-5xl font-black leading-none">5.799</span>
                <span className="text-white/60 text-xl font-bold">,90</span>
              </div>
              <p className="text-white/50 text-sm mt-2">
                ou <span className="text-white font-bold">12x R$ 483,32</span> sem juros
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-green-500/15 border border-green-500/30 rounded-full px-3 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-green-400 text-xs font-bold">
                  Você economiza R$ 3.199,10 (36% OFF)
                </span>
              </div>
            </div>

            {/* Countdown */}
            <div className="mb-7">
              <p className="text-white/50 text-sm font-medium mb-3 uppercase tracking-wider">
                ⚡ Oferta expira em:
              </p>
              <CountdownTimer targetHours={4} />
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="group flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#D95800] text-white font-black text-lg px-8 py-4 rounded-full transition-all duration-200 animate-pulse-glow shadow-[0_0_30px_rgba(255,107,0,0.4)] hover:shadow-[0_0_50px_rgba(255,107,0,0.6)] hover:scale-[1.02] active:scale-[0.98]">
                <ShoppingCart className="w-5 h-5" />
                Comprar Agora
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button className="flex items-center justify-center gap-2 border border-white/20 hover:border-[#FF6B00]/50 text-white/70 hover:text-white font-semibold text-lg px-8 py-4 rounded-full transition-all duration-200 hover:bg-white/5">
                Ver detalhes
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-6">
              <div className="flex items-center gap-1.5 text-white/40 text-sm">
                <Shield className="w-4 h-4 text-green-400" />
                <span>Compra 100% segura</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/40 text-sm">
                <Truck className="w-4 h-4 text-[#FF6B00]" />
                <span>Frete grátis</span>
              </div>
            </div>
          </div>

          {/* Right – product image */}
          <div className="relative flex items-center justify-center animate-fade-up-delay">
            <div className="absolute inset-0 bg-[#FF6B00]/20 rounded-full blur-[80px] scale-75" />
            <div className="relative">
              {/* Discount badge */}
              <div className="absolute -top-4 -right-4 z-10 w-20 h-20 bg-[#FF6B00] rounded-full flex flex-col items-center justify-center shadow-lg shadow-[#FF6B00]/40">
                <span className="text-white font-black text-xl leading-none">36%</span>
                <span className="text-white/80 text-xs font-bold">OFF</span>
              </div>

              {/* Laptop SVG illustration */}
              <svg viewBox="0 0 480 320" className="w-full max-w-[480px] drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Screen body */}
                <rect x="60" y="20" width="360" height="230" rx="12" fill="#1a1a1a" stroke="#333" strokeWidth="2"/>
                {/* Screen bezel */}
                <rect x="72" y="32" width="336" height="206" rx="6" fill="#111"/>
                {/* Display */}
                <rect x="78" y="38" width="324" height="194" rx="4" fill="#0a0a0a"/>
                {/* Screen content – code lines */}
                <rect x="100" y="70" width="120" height="6" rx="3" fill="#FF6B00" opacity="0.9"/>
                <rect x="100" y="86" width="200" height="5" rx="2.5" fill="#555"/>
                <rect x="100" y="99" width="160" height="5" rx="2.5" fill="#444"/>
                <rect x="116" y="112" width="180" height="5" rx="2.5" fill="#3a3a3a"/>
                <rect x="116" y="125" width="140" height="5" rx="2.5" fill="#3a3a3a"/>
                <rect x="100" y="138" width="80" height="5" rx="2.5" fill="#FF6B00" opacity="0.7"/>
                <rect x="116" y="151" width="200" height="5" rx="2.5" fill="#444"/>
                <rect x="116" y="164" width="160" height="5" rx="2.5" fill="#3a3a3a"/>
                <rect x="100" y="177" width="100" height="5" rx="2.5" fill="#555"/>
                <rect x="100" y="190" width="240" height="5" rx="2.5" fill="#3a3a3a"/>
                {/* TechNow branding on screen */}
                <text x="240" y="135" textAnchor="middle" fill="#FF6B00" fontSize="22" fontWeight="900" fontFamily="Barlow, sans-serif" opacity="0.2">TechNow</text>
                {/* Webcam */}
                <circle cx="240" cy="44" r="4" fill="#222" stroke="#333"/>
                <circle cx="240" cy="44" r="2" fill="#1a1a1a"/>
                {/* Base */}
                <rect x="40" y="252" width="400" height="16" rx="4" fill="#222" stroke="#333" strokeWidth="1.5"/>
                {/* Trackpad */}
                <rect x="190" y="256" width="100" height="8" rx="3" fill="#2a2a2a"/>
                {/* Bottom feet */}
                <rect x="30" y="268" width="420" height="8" rx="4" fill="#1a1a1a"/>
                <rect x="55" y="272" width="14" height="4" rx="2" fill="#111"/>
                <rect x="411" y="272" width="14" height="4" rx="2" fill="#111"/>
                {/* Ports */}
                <rect x="64" y="180" width="4" height="12" rx="1" fill="#333"/>
                <rect x="64" y="198" width="4" height="12" rx="1" fill="#333"/>
                {/* Power LED */}
                <circle cx="240" cy="270" r="2" fill="#FF6B00" opacity="0.8"/>
              </svg>

              {/* Floating specs cards */}
              <div className="absolute top-8 -left-6 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3 text-white text-xs font-bold shadow-xl">
                <p className="text-[#FF6B00] text-base font-black">i7</p>
                <p className="text-white/60">Core i7</p>
              </div>
              <div className="absolute bottom-16 -right-4 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3 text-white text-xs font-bold shadow-xl">
                <p className="text-[#FF6B00] text-base font-black">16GB</p>
                <p className="text-white/60">RAM DDR5</p>
              </div>
              <div className="absolute bottom-8 left-0 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3 text-white text-xs font-bold shadow-xl">
                <p className="text-[#FF6B00] text-base font-black">512</p>
                <p className="text-white/60">SSD NVMe</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
