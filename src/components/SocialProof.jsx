import { Star, Users, ThumbsUp } from 'lucide-react'

const reviews = [
  {
    name: 'Carlos M.',
    avatar: 'CM',
    rating: 5,
    date: '2 dias atrás',
    product: 'Notebook Pro X Ultra Slim',
    text: 'Produto incrível! Chegou antes do prazo, embalagem perfeita. O notebook é rápido demais, estou amando. Vale cada centavo.',
    helpful: 47,
  },
  {
    name: 'Fernanda S.',
    avatar: 'FS',
    rating: 5,
    date: '5 dias atrás',
    product: 'Smartphone Galaxy Neo 5G',
    text: 'Superou todas as minhas expectativas! A câmera é fantástica e a bateria dura o dia todo. Melhor compra que fiz esse ano.',
    helpful: 83,
  },
  {
    name: 'Rafael O.',
    avatar: 'RO',
    rating: 5,
    date: '1 semana atrás',
    product: 'Headphone Pro BT',
    text: 'O cancelamento de ruído é perfeito para trabalhar de casa. Som de altíssima qualidade. Entrega super rápida pela TechNow.',
    helpful: 62,
  },
]

const stats = [
  { value: '97%', label: 'Clientes satisfeitos' },
  { value: '4.9★', label: 'Nota média' },
  { value: '+180k', label: 'Pedidos entregues' },
  { value: '< 24h', label: 'Tempo de despacho' },
]

export default function SocialProof() {
  return (
    <section className="bg-[#111] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Users className="w-5 h-5 text-[#FF6B00]" />
            <span className="text-[#FF6B00] text-sm font-bold uppercase tracking-wider">
              Prova Social
            </span>
          </div>
          <h2 className="text-white font-black text-3xl md:text-4xl mb-3">
            Quem compra, aprova
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-white font-black text-2xl">4.9</span>
          </div>
          <p className="text-white/40">
            Baseado em <span className="text-white font-bold">47.382 avaliações</span> verificadas
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center bg-white/5 border border-white/8 rounded-2xl py-5 px-4">
              <p className="text-[#FF6B00] font-black text-3xl mb-1">{value}</p>
              <p className="text-white/50 text-sm">{label}</p>
            </div>
          ))}
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-[#141414] border border-white/8 rounded-2xl p-5 hover:border-[#FF6B00]/20 transition-colors"
            >
              {/* Stars */}
              <div className="flex mb-3">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-white/80 text-sm leading-relaxed mb-4">
                "{r.text}"
              </p>

              {/* Product */}
              <p className="text-[#FF6B00] text-xs font-semibold mb-4">
                ✓ Compra verificada · {r.product}
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#FF6B00] flex items-center justify-center text-white font-black text-xs">
                    {r.avatar}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{r.name}</p>
                    <p className="text-white/30 text-xs">{r.date}</p>
                  </div>
                </div>
                <button className="flex items-center gap-1 text-white/30 hover:text-white/60 text-xs transition-colors">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {r.helpful}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Social counters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-center">
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span><span className="text-white font-bold">1.247</span> pessoas compraram nas últimas 24h</span>
          </div>
          <div className="w-px h-4 bg-white/10 hidden md:block" />
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
            <span><span className="text-white font-bold">38</span> pessoas estão vendo este produto agora</span>
          </div>
        </div>
      </div>
    </section>
  )
}
