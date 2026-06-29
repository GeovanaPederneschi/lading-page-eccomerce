import { Laptop, Smartphone, Headphones, Tablet, Watch, Monitor, Camera, Gamepad2, Tv, Speaker } from 'lucide-react'

const categories = [
  { icon: Laptop,      label: 'Notebooks',    count: '234 produtos' },
  { icon: Smartphone,  label: 'Smartphones',  count: '518 produtos' },
  { icon: Headphones,  label: 'Áudio',        count: '187 produtos' },
  { icon: Tablet,      label: 'Tablets',      count: '96 produtos'  },
  { icon: Watch,       label: 'Wearables',    count: '143 produtos' },
  { icon: Monitor,     label: 'Monitores',    count: '78 produtos'  },
  { icon: Camera,      label: 'Câmeras',      count: '112 produtos' },
  { icon: Gamepad2,    label: 'Games',        count: '329 produtos' },
  { icon: Tv,          label: 'Smart TVs',    count: '65 produtos'  },
  { icon: Speaker,     label: 'Caixas de Som', count: '201 produtos' },
]

export default function Categories() {
  return (
    <section className="bg-[#0D0D0D] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-[#FF6B00] text-sm font-bold uppercase tracking-wider block mb-2">
            Explore
          </span>
          <h2 className="text-white font-black text-3xl md:text-4xl">
            Categorias
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {categories.map(({ icon: Icon, label, count }) => (
            <button
              key={label}
              className="group flex flex-col items-center gap-3 bg-[#141414] border border-white/8 rounded-2xl p-5 hover:border-[#FF6B00]/50 hover:bg-[#FF6B00]/5 transition-all duration-200 hover:shadow-[0_4px_24px_rgba(255,107,0,0.1)] hover:-translate-y-0.5"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 group-hover:bg-[#FF6B00]/15 flex items-center justify-center transition-colors">
                <Icon className="w-6 h-6 text-white/50 group-hover:text-[#FF6B00] transition-colors" />
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-sm group-hover:text-[#FF6B00] transition-colors">
                  {label}
                </p>
                <p className="text-white/30 text-xs mt-0.5">{count}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
