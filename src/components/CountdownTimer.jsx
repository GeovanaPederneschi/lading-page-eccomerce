import { useState, useEffect } from 'react'

function pad(n) {
  return String(n).padStart(2, '0')
}

export default function CountdownTimer({ targetHours = 4 }) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const end = Date.now() + targetHours * 60 * 60 * 1000
    return end
  })
  const [display, setDisplay] = useState({ h: '04', m: '00', s: '00' })

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, timeLeft - Date.now())
      const h = Math.floor(diff / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      setDisplay({ h: pad(h), m: pad(m), s: pad(s) })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timeLeft])

  const Unit = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className="bg-[#0D0D0D] border border-[#FF6B00]/40 rounded-lg px-3 py-1.5 min-w-[56px] text-center">
        <span className="font-black text-3xl text-white tabular-nums leading-none">
          {value}
        </span>
      </div>
      <span className="text-white/50 text-xs mt-1 uppercase tracking-wider font-medium">
        {label}
      </span>
    </div>
  )

  return (
    <div className="flex items-end gap-2">
      <Unit value={display.h} label="horas" />
      <span className="text-[#FF6B00] font-black text-2xl mb-5 leading-none">:</span>
      <Unit value={display.m} label="min" />
      <span className="text-[#FF6B00] font-black text-2xl mb-5 leading-none">:</span>
      <Unit value={display.s} label="seg" />
    </div>
  )
}
