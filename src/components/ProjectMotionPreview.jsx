import { useRef, useState } from "react"
import { FaExpandAlt, FaPause, FaPlay } from "react-icons/fa"

const HUD_LABELS = {
  "hybrid-rag-ai-chatbot": {
    badge: "EDGE 200 · RAG STREAM",
    dot: "bg-cyan-400"
  },
  "ai-3d-model-viewer": {
    badge: "60 FPS · GLB PBR · HDRI",
    dot: "bg-blue-400"
  },
  "godot-mmorpg-pipeline": {
    badge: "INNOEXTRACT · HEADLESS PASS",
    dot: "bg-emerald-400"
  },
  "unity-ai-workflow": {
    badge: "agy CLI · AI_CONTEXT SYNCED",
    dot: "bg-purple-400"
  }
}

function MotionOverlay({ projectId }) {
  if (projectId === "hybrid-rag-ai-chatbot") {
    return (
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="ragBeamCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {/* Flowing data streams: Chat -> Edge Shield -> Gemini/RAG */}
        <path
          d="M 410 350 C 570 350, 620 430, 790 450 C 960 470, 1020 380, 1280 320"
          fill="none"
          stroke="url(#ragBeamCyan)"
          strokeWidth="4"
          strokeLinecap="round"
          className="motion-beam"
        />
        <path
          d="M 410 470 C 580 470, 640 450, 790 450 C 960 450, 1040 460, 1290 455"
          fill="none"
          stroke="url(#ragBeamCyan)"
          strokeWidth="4.5"
          strokeLinecap="round"
          className="motion-beam-slow"
        />
        <path
          d="M 410 565 C 580 565, 640 480, 790 455 C 960 430, 1040 550, 1275 585"
          fill="none"
          stroke="#c084fc"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="motion-beam"
          style={{ animationDelay: "-1.1s" }}
        />
        {/* Pulsing Edge Security Shield & Neural Core Rings */}
        <circle cx="790" cy="450" r="105" fill="none" stroke="#38bdf8" strokeWidth="2.5" className="motion-pulse-ring" />
        <circle
          cx="1165"
          cy="450"
          r="72"
          fill="none"
          stroke="#a855f7"
          strokeWidth="2.5"
          className="motion-pulse-ring"
          style={{ animationDelay: "-1.4s" }}
        />
      </svg>
    )
  }

  if (projectId === "ai-3d-model-viewer") {
    const orbitalNodes = [
      { cx: 482, cy: 222, color: "#38bdf8", delay: "0s" },
      { cx: 1236, cy: 238, color: "#c084fc", delay: "-0.7s" },
      { cx: 296, cy: 656, color: "#22d3ee", delay: "-1.4s" },
      { cx: 1244, cy: 656, color: "#a855f7", delay: "-2.1s" }
    ]

    return (
      <>
        {/* Subtle HDRI Studio Light Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/18 to-transparent motion-scan-sweep"
        />

        {/* Orbiting Sub-Agent Pulses */}
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {orbitalNodes.map((n) => (
            <circle
              key={`${n.cx}-${n.cy}`}
              cx={n.cx}
              cy={n.cy}
              r="46"
              fill="none"
              stroke={n.color}
              strokeWidth="3"
              className="motion-pulse-ring"
              style={{ animationDelay: n.delay }}
            />
          ))}
        </svg>

        {/* Live Animated Playback Scrubber Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6.8%] left-[24%] right-[24%] h-1.5 rounded-full bg-white/10 overflow-hidden"
        >
          <div className="w-1/3 h-full rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-blue-400 shadow-[0_0_12px_rgba(34,211,238,0.9)] motion-playhead" />
        </div>
      </>
    )
  }

  if (projectId === "godot-mmorpg-pipeline") {
    const portalParticles = [
      { left: "70%", top: "54%", delay: "0s", size: "w-1.5 h-1.5", color: "bg-cyan-300" },
      { left: "73%", top: "50%", delay: "-0.8s", size: "w-2 h-2", color: "bg-emerald-300" },
      { left: "75.5%", top: "55%", delay: "-1.5s", size: "w-1.5 h-1.5", color: "bg-cyan-200" },
      { left: "71.5%", top: "48%", delay: "-2.1s", size: "w-1 h-1", color: "bg-emerald-400" },
      { left: "74%", top: "53%", delay: "-2.7s", size: "w-1.5 h-1.5", color: "bg-teal-300" }
    ]

    return (
      <>
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {/* Extraction & Headless Validation Streams */}
          <path
            d="M 480 235 C 630 235, 680 435, 835 450"
            fill="none"
            stroke="#34d399"
            strokeWidth="4"
            strokeLinecap="round"
            className="motion-beam"
          />
          <path
            d="M 480 450 C 620 450, 700 450, 845 450"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="4.5"
            strokeLinecap="round"
            className="motion-beam-slow"
          />
          <path
            d="M 480 685 C 630 685, 685 470, 835 455"
            fill="none"
            stroke="#10b981"
            strokeWidth="4"
            strokeLinecap="round"
            className="motion-beam"
            style={{ animationDelay: "-1.3s" }}
          />
          {/* Validation Check Pulses */}
          <circle cx="545" cy="235" r="34" fill="none" stroke="#34d399" strokeWidth="3" className="motion-pulse-ring" />
          <circle
            cx="545"
            cy="685"
            r="34"
            fill="none"
            stroke="#34d399"
            strokeWidth="3"
            className="motion-pulse-ring"
            style={{ animationDelay: "-1.4s" }}
          />
        </svg>

        {/* Rising Isometric Portal Particles */}
        {portalParticles.map((p, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
            className={`pointer-events-none absolute rounded-full ${p.size} ${p.color} shadow-[0_0_10px_rgba(34,211,238,0.9)] motion-portal-particle`}
          />
        ))}
      </>
    )
  }

  if (projectId === "unity-ai-workflow") {
    return (
      <>
        {/* Vertical Code Scanner Gliding Over IDE Panes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] bottom-[22%] left-[12%] w-[24%] overflow-hidden rounded-lg"
        >
          <div className="w-full h-10 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent border-y border-cyan-400/25 motion-code-scan" />
        </div>

        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {/* Fiber-optic Agent Beams: VS Code -> Unity 6.7 Viewport */}
          <path
            d="M 590 390 C 760 410, 820 460, 1040 460"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="4"
            strokeLinecap="round"
            className="motion-beam"
          />
          <path
            d="M 590 500 C 760 490, 830 460, 1045 460"
            fill="none"
            stroke="#a855f7"
            strokeWidth="4.5"
            strokeLinecap="round"
            className="motion-beam-slow"
          />
          <path
            d="M 590 615 C 760 580, 840 475, 1040 465"
            fill="none"
            stroke="#818cf8"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="motion-beam"
            style={{ animationDelay: "-1.2s" }}
          />
          {/* Unity Transform Gizmo Pulse */}
          <circle cx="1205" cy="468" r="58" fill="none" stroke="#38bdf8" strokeWidth="2.5" className="motion-pulse-ring" />
        </svg>
      </>
    )
  }

  return null
}

export const ProjectMotionPreview = ({
  projectId,
  image,
  imageAlt,
  onExpand,
  isLightbox = false
}) => {
  const [paused, setPaused] = useState(false)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  const hud = HUD_LABELS[projectId]

  const handlePointerMove = (e) => {
    if (paused || e.pointerType === "touch") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setParallax({ x: -(nx * 14), y: -(ny * 10) })
  }

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 })
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={!isLightbox && onExpand ? onExpand : undefined}
      role={!isLightbox && onExpand ? "button" : undefined}
      tabIndex={!isLightbox && onExpand ? 0 : undefined}
      onKeyDown={
        !isLightbox && onExpand
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onExpand()
              }
            }
          : undefined
      }
      aria-label={!isLightbox && onExpand ? `Expand animated preview for ${imageAlt}` : undefined}
      className={`group relative w-full aspect-video overflow-hidden bg-[#060911] select-none ${
        isLightbox
          ? "max-h-[75vh]"
          : "rounded-xl border border-white/15 hover:border-cyan-400/45 transition-colors cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      } ${paused ? "motion-paused" : ""}`}
    >
      {/* Pointer Parallax Layer + Ken Burns Slow Drift */}
      <div
        className="w-full h-full transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0)`
        }}
      >
        <img
          src={image}
          alt={imageAlt}
          loading={isLightbox ? "eager" : "lazy"}
          draggable={false}
          className="w-full h-full object-cover motion-ken-burns"
        />

        {/* Project-Specific 60fps Animated SVG & HUD Layer */}
        <MotionOverlay projectId={projectId} />
      </div>

      {/* Subtle Vignette Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/75 via-transparent to-[#0a0a0a]/25"
      />

      {/* Top-Left Live Telemetry Pill */}
      {hud && (
        <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/65 border border-white/15 backdrop-blur-sm text-[10px] font-mono tracking-wider text-gray-200">
          <span className={`w-1.5 h-1.5 rounded-full ${hud.dot} ${paused ? "" : "animate-pulse"}`} />
          {paused ? "PAUSED" : hud.badge}
        </div>
      )}

      {/* Bottom-Right Controls: Play/Pause + Expand */}
      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setPaused((prev) => !prev)
          }}
          aria-label={paused ? "Play animation" : "Pause animation"}
          aria-pressed={paused}
          title={paused ? "Play motion" : "Pause motion"}
          className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-black/70 text-gray-200 border border-white/15 backdrop-blur-sm hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {paused ? <FaPlay className="text-[9px] ml-0.5" /> : <FaPause className="text-[9px]" />}
        </button>

        {!isLightbox && onExpand && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onExpand()
            }}
            aria-label={`Open full preview for ${imageAlt}`}
            className="inline-flex items-center gap-1.5 px-2.5 h-7 rounded-md text-xs font-medium bg-black/70 text-gray-200 border border-white/15 backdrop-blur-sm hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <FaExpandAlt className="text-[10px]" />
            Preview
          </button>
        )}
      </div>
    </div>
  )
}
