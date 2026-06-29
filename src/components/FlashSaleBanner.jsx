import { Zap, ArrowRight } from 'lucide-react'
import CountdownTimer from './CountdownTimer'

const ticker = [
  'FRETE GRÁTIS EM TODO BRASIL',
  '⚡ OFERTA RELÂMPAGO ATIVA',
  'PARCELE EM 12X SEM JUROS',
  '🔥 DESCONTO DE ATÉ 40% OFF',
  'ENTREGA EM 24H NAS CAPITAIS',
  '✓ COMPRA 100% SEGURA',
]

export default function FlashSaleBanner() {
  const items = [...ticker, ...ticker]

  return (
    <>
      {/* Ticker tape */}
      <div className="bg-[#FF6B00] overflow-hidden py-2.5">
        <div className="flex gap-10 animate-ticker whitespace-nowrap">
          {items.map((t, i) => (
            <span key={i} className="text-white font-black text-sm uppercase tracking-widest shrink-0">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Flash sale banner */}
      <section className="bg-gradient-to-r from-[#FF4500] via-[#FF6B00] to-[#FF8C00] py-12 px-4 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-black/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left */}
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
                <Zap className="w-6 h-6 text-white fill-white animate-pulse" />
                <span className="text-white/90 font-black text-sm uppercase tracking-widest">
                  Oferta Relâmpago
                </span>
              </div>
              <h2 className="text-white font-black text-4xl md:text-5xl leading-tight mb-2">
                ATÉ 40% OFF
              </h2>
              <p className="text-white/80 text-lg font-medium">
                Nos melhores eletrônicos do mercado
              </p>
            </div>

            {/* Center – countdown */}
            <div className="text-center">
              <p className="text-white/70 text-sm font-bold uppercase tracking-wider mb-3">
                Termina em:
              </p>
              <CountdownTimer targetHours={2} />
            </div>

            {/* Right – CTA */}
            <div className="text-center">
              <button className="group flex items-center gap-3 bg-white text-[#FF6B00] font-black text-lg px-8 py-4 rounded-full hover:bg-[#0D0D0D] hover:text-[#FF6B00] transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-[1.03] active:scale-[0.97]">
                Aproveitar agora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-white/60 text-xs mt-2 font-medium">
                *Enquanto durar o estoque
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
