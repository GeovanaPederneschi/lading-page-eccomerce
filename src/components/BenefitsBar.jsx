import { Truck, CreditCard, RefreshCw, Headphones } from 'lucide-react'

const benefits = [
  {
    icon: Truck,
    title: 'Frete Grátis',
    desc: 'Em todo o Brasil',
    color: 'text-[#FF6B00]',
  },
  {
    icon: CreditCard,
    title: 'Parcele em 12x',
    desc: 'Sem juros no cartão',
    color: 'text-[#FF6B00]',
  },
  {
    icon: RefreshCw,
    title: 'Troca Fácil',
    desc: 'Em até 30 dias',
    color: 'text-[#FF6B00]',
  },
  {
    icon: Headphones,
    title: 'Suporte 24h',
    desc: 'Atendimento humano',
    color: 'text-[#FF6B00]',
  },
]

export default function BenefitsBar() {
  return (
    <section className="bg-[#141414] border-y border-white/8">
      <div className="max-w-7xl mx-auto px-4 py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-white/10">
          {benefits.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="flex items-center gap-3 px-4 py-2 group"
            >
              <div className="shrink-0 w-10 h-10 rounded-full bg-[#FF6B00]/10 flex items-center justify-center group-hover:bg-[#FF6B00]/20 transition-colors">
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight">{title}</p>
                <p className="text-white/40 text-xs">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
