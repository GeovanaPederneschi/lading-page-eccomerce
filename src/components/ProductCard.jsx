import { useState, useRef, useEffect } from 'react'
import { ShoppingCart, Star, Heart } from 'lucide-react'

export default function ProductCard({ product, index }) {
  const [visible, setVisible] = useState(false)
  const [liked, setLiked] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`,
      }}
      className="group relative bg-[#141414] border border-white/8 rounded-2xl overflow-hidden hover:border-[#FF6B00]/40 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(255,107,0,0.12)]"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.badge && (
          <span className="bg-[#FF6B00] text-white text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wide">
            {product.badge}
          </span>
        )}
        {product.isNew && (
          <span className="bg-green-500 text-white text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
            Novo
          </span>
        )}
      </div>

      {/* Wishlist */}
      <button
        onClick={() => setLiked(l => !l)}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
      >
        <Heart
          className={`w-4 h-4 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-white/60'}`}
        />
      </button>

      {/* Product image */}
      <div className="relative bg-[#0D0D0D] h-52 flex items-center justify-center overflow-hidden px-6 pt-4 pb-2">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF6B00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {product.svg}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-white/40 text-xs font-medium mb-1 uppercase tracking-wider">
          {product.brand}
        </p>
        <h3 className="text-white font-bold text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#FF6B00] transition-colors">
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(i => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${i <= Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`}
              />
            ))}
          </div>
          <span className="text-white/40 text-xs">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="mb-4">
          <p className="text-white/30 text-xs line-through">
            R$ {product.originalPrice}
          </p>
          <p className="text-[#FF6B00] font-black text-2xl leading-tight">
            R$ {product.price}
          </p>
          <p className="text-white/40 text-xs mt-0.5">
            12x R$ {product.installment} s/ juros
          </p>
        </div>

        {/* Button */}
        <button className="w-full flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#D95800] text-white font-bold text-sm py-3 rounded-xl transition-all duration-200 hover:shadow-[0_4px_20px_rgba(255,107,0,0.4)] active:scale-[0.98]">
          <ShoppingCart className="w-4 h-4" />
          Adicionar ao carrinho
        </button>
      </div>
    </div>
  )
}
