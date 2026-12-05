import { useRef } from "react"

export const TiltCard = ({
  children,
  className = "",
  glowColor = "rgba(6, 182, 212, 0.16)",
  maxTilt = 6
}) => {
  const cardRef = useRef(null)
  const glowRef = useRef(null)

  const handlePointerMove = (e) => {
    if (e.pointerType === "touch") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height

    const rotateY = (px - 0.5) * maxTilt * 2
    const rotateX = (0.5 - py) * maxTilt * 2

    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`

    if (glowRef.current) {
      glowRef.current.style.opacity = "1"
      glowRef.current.style.background = `radial-gradient(420px circle at ${x}px ${y}px, ${glowColor}, transparent 60%)`
    }
  }

  const handlePointerLeave = () => {
    const card = cardRef.current
    if (card) {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = "0"
    }
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-0"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
