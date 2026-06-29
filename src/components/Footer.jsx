import { Zap, MapPin, Phone, Mail, Camera, MessageCircle, Users, PlayCircle } from 'lucide-react'

const links = {
  'TechNow': ['Sobre nós', 'Carreiras', 'Blog', 'Imprensa'],
  'Suporte': ['Central de ajuda', 'Política de trocas', 'Rastrear pedido', 'Fale conosco'],
  'Comprar': ['Todas as categorias', 'Mais vendidos', 'Ofertas', 'Lançamentos'],
}

const socials = [
  { icon: Camera,        label: 'Instagram' },
  { icon: MessageCircle, label: 'Twitter'   },
  { icon: Users,         label: 'Facebook'  },
  { icon: PlayCircle,    label: 'YouTube'   },
]

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/8">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-1.5 mb-4">
              <Zap className="w-6 h-6 text-[#FF6B00] fill-[#FF6B00]" />
              <span className="text-white font-black text-2xl">
                Tech<span className="text-[#FF6B00]">Now</span>
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-xs">
              Os melhores eletrônicos com preços imbatíveis, entrega rápida e suporte completo para você.
            </p>
            <div className="space-y-2 text-sm text-white/40 mb-6">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FF6B00]" />
                <span>Av. Tecnologia, 1000 – São Paulo, SP</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FF6B00]" />
                <span>(11) 4000-1234</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF6B00]" />
                <span>suporte@technow.com.br</span>
              </div>
            </div>
            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-[#FF6B00]/20 hover:border-[#FF6B00]/40 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Security seals & payments */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Security seals */}
            <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
              {[
                { label: 'SSL', desc: 'Seguro' },
                { label: 'PCI', desc: 'Certificado' },
                { label: '256\nBit', desc: 'Criptografia' },
                { label: 'LGPD', desc: 'Conformidade' },
              ].map(({ label, desc }) => (
                <div key={label} className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5">
                  <div className="w-6 h-6 rounded bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-400 font-black text-[8px] leading-none text-center whitespace-pre">
                      {label}
                    </span>
                  </div>
                  <span className="text-white/40 text-xs">{desc}</span>
                </div>
              ))}
            </div>

            {/* Payment methods */}
            <div className="flex flex-wrap items-center gap-2 justify-center">
              <span className="text-white/30 text-xs mr-1">Aceitamos:</span>
              {['Visa', 'Master', 'Amex', 'Elo', 'Pix', 'Boleto', 'Hipercard'].map(m => (
                <div
                  key={m}
                  className="bg-white/8 border border-white/10 rounded-md px-2.5 py-1 text-white/50 text-xs font-bold"
                >
                  {m}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-white/25 text-xs">
          <p>© 2025 TechNow. Todos os direitos reservados. CNPJ 00.000.000/0001-00</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white/50 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white/50 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white/50 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
