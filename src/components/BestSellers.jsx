import ProductCard from './ProductCard'
import { products } from '../data/products'
import { TrendingUp } from 'lucide-react'

export default function BestSellers() {
  return (
    <section className="bg-[#0D0D0D] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-[#FF6B00]" />
              <span className="text-[#FF6B00] text-sm font-bold uppercase tracking-wider">
                Top Produtos
              </span>
            </div>
            <h2 className="text-white font-black text-3xl md:text-4xl leading-tight">
              Mais Vendidos
            </h2>
            <p className="text-white/40 mt-1">
              Os produtos que estão bombando agora
            </p>
          </div>
          <button className="hidden md:flex items-center gap-1 text-[#FF6B00] font-semibold text-sm hover:text-white transition-colors border border-[#FF6B00]/30 hover:border-white/30 px-4 py-2 rounded-full">
            Ver todos
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Mobile "see all" */}
        <div className="mt-8 flex justify-center md:hidden">
          <button className="text-[#FF6B00] font-semibold border border-[#FF6B00]/30 px-6 py-2.5 rounded-full text-sm hover:bg-[#FF6B00]/10 transition-colors">
            Ver todos os produtos
          </button>
        </div>
      </div>
    </section>
  )
}
