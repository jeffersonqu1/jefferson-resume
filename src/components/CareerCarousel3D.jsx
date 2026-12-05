import { useRef, useState } from "react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"

export const CareerCarousel3D = ({ items, activeIndex, onChange }) => {
  const dragStartX = useRef(null)
  const didDrag = useRef(false)
  const [dragOffset, setDragOffset] = useState(0)

  const goPrev = () => {
    if (activeIndex > 0) onChange(activeIndex - 1)
  }

  const goNext = () => {
    if (activeIndex < items.length - 1) onChange(activeIndex + 1)
  }

  const handlePointerDown = (e) => {
    if (e.target.closest("button[data-nav-control='true']")) return
    dragStartX.current = e.clientX
    didDrag.current = false
  }

  const handlePointerMove = (e) => {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    if (Math.abs(delta) > 8) {
      didDrag.current = true
    }
    setDragOffset(Math.max(-90, Math.min(90, delta * 0.45)))
  }

  const handlePointerEnd = (e) => {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    if (delta > 45 && activeIndex > 0) {
      onChange(activeIndex - 1)
    } else if (delta < -45 && activeIndex < items.length - 1) {
      onChange(activeIndex + 1)
    }
    dragStartX.current = null
    setDragOffset(0)
  }

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      goPrev()
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      goNext()
    }
  }

  const progressPct = items.length > 1 ? (activeIndex / (items.length - 1)) * 100 : 100

  return (
    <div
      className="w-full select-none outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="3D Career Timeline"
    >
      {/* 3D Perspective Coverflow Stage */}
      <div
        className="career-stage relative w-full h-[250px] sm:h-[280px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
        style={{ perspective: "1200px" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
      >
        {/* Subtle floor ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-64 sm:w-80 h-12 rounded-full bg-cyan-500/20 blur-2xl"
        />

        {/* Prev / Next Controls */}
        <button
          type="button"
          data-nav-control="true"
          onClick={goPrev}
          disabled={activeIndex === 0}
          aria-label="Previous role"
          className="absolute left-0 sm:left-2 z-30 w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.05] border border-white/15 text-gray-200 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:text-cyan-300 disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <FaChevronLeft className="text-sm" />
        </button>

        <button
          type="button"
          data-nav-control="true"
          onClick={goNext}
          disabled={activeIndex === items.length - 1}
          aria-label="Next role"
          className="absolute right-0 sm:right-2 z-30 w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.05] border border-white/15 text-gray-200 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:text-cyan-300 disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <FaChevronRight className="text-sm" />
        </button>

        {/* 3D Cards */}
        <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
          {items.map((item, idx) => {
            const offset = idx - activeIndex
            const abs = Math.abs(offset)
            const sign = Math.sign(offset)
            const isActive = offset === 0

            const stepFactor = abs === 0 ? 0 : abs === 1 ? 1 : 1 + (abs - 1) * 0.7
            const translateZ = isActive ? 70 : abs === 1 ? -95 : -205
            const rotateY = -sign * Math.min(abs * 32, 48)
            const scale = isActive ? 1 : abs === 1 ? 0.85 : 0.7
            const opacity = isActive ? 1 : abs === 1 ? 0.72 : 0.36

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (!didDrag.current) onChange(idx)
                }}
                aria-pressed={isActive}
                style={{
                  transform: `translateX(calc(${sign * stepFactor} * var(--carousel-step) + ${dragOffset}px)) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 20 - abs,
                  transition: dragOffset !== 0
                    ? "opacity 0.3s ease"
                    : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, border-color 0.35s ease, box-shadow 0.35s ease"
                }}
                className={`absolute w-[210px] sm:w-[255px] p-5 rounded-2xl text-left backdrop-blur-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? "bg-gradient-to-br from-[#0f1f38]/95 via-[#0c1629]/95 to-[#08101d]/95 border border-cyan-400/60 shadow-[0_18px_45px_rgba(6,182,212,0.22)]"
                    : "bg-[#0d1320]/85 border border-white/10 hover:border-cyan-400/35"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl overflow-hidden bg-white/95 p-1 flex items-center justify-center shrink-0 ring-2 transition-all ${
                      isActive ? "ring-cyan-400/70 shadow-[0_0_16px_rgba(6,182,212,0.35)]" : "ring-white/15 opacity-80"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.company}
                      draggable={false}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-full border ${
                      isActive
                        ? "bg-cyan-500/15 text-cyan-300 border-cyan-400/40"
                        : "bg-white/5 text-gray-400 border-white/10"
                    }`}
                  >
                    {item.yearLabel}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-white leading-snug line-clamp-2 mb-1">
                  {item.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm font-medium truncate ${
                    isActive
                      ? "bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent"
                      : "text-gray-400"
                  }`}
                >
                  {item.company}
                </p>
                <p className="text-[11px] text-gray-500 mt-2">{item.period}</p>

                {isActive && (
                  <div className="mt-3 h-0.5 w-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Interactive Year Timeline Scrubber Rail */}
      <div className="max-w-xl mx-auto mt-4 px-4">
        <div className="relative flex items-center justify-between">
          {/* Base line */}
          <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-white/10 rounded-full" />
          {/* Active glowing progress */}
          <div
            className="absolute left-3 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
            style={{ width: `calc(${progressPct}% - ${progressPct === 0 ? 0 : 24 * (progressPct / 100)}px)` }}
          />

          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            const isPast = idx < activeIndex

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange(idx)}
                className="relative z-10 flex flex-col items-center gap-2 group cursor-pointer focus-visible:outline-none"
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                    isActive
                      ? "bg-cyan-400 border-cyan-200 scale-125 shadow-[0_0_14px_rgba(34,211,238,0.85)]"
                      : isPast
                        ? "bg-blue-500 border-blue-300"
                        : "bg-[#0a0a0a] border-white/30 group-hover:border-cyan-400/70"
                  }`}
                />
                <span
                  className={`text-xs font-mono transition-colors ${
                    isActive ? "text-cyan-300 font-bold" : "text-gray-500 group-hover:text-gray-300"
                  }`}
                >
                  {item.year}
                </span>
              </button>
            )
          })}
        </div>

        <p className="text-center text-xs text-gray-500 mt-4">
          Click card, drag horizontally, or use arrow keys to explore
        </p>
      </div>
    </div>
  )
}
