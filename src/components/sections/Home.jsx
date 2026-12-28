import { lazy, Suspense } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FaDownload } from "react-icons/fa"

const HeroScene3D = lazy(() => import("../HeroScene3D"))
const resumePdfUrl = `${import.meta.env.BASE_URL}Jefferson_Qu_Resume_FullStack_AI.pdf`

const impactMetrics = [
  { value: "5+ Years", label: "Full-Stack & Cloud", dot: "bg-cyan-400", targetType: "section", target: "experience" },
  { value: "C# / .NET · React", label: "Enterprise Microservices", dot: "bg-blue-400", targetType: "section", target: "about" },
  { value: "Multi-Agent & RAG", label: "Claude · Copilot · agy", dot: "bg-purple-400", targetType: "section", target: "architecture" },
  { value: "3D Marine Data", label: "Ship Model & File Systems", dot: "bg-emerald-400", targetType: "section", target: "experience" },
  { value: "M.A.Sc. CE", label: "Memorial University", dot: "bg-amber-400", targetType: "section", target: "about" }
]

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

export const Home = () => {
  const navigate = useNavigate()

  const handleMetricClick = (metric) => {
    if (metric.targetType === "route") {
      navigate(metric.target)
    } else {
      scrollToId(metric.target)
    }
  }
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-24 pb-12 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Hero copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs sm:text-sm font-medium tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Full-Stack Software Developer &middot; AI Engineering
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent leading-tight">
              Hi, I&apos;m Jefferson Qu
            </h1>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              5+ years building scalable full-stack web systems, cloud microservices, and AI-assisted developer tooling — bridging enterprise C#/.NET &amp; React engineering with multi-agent workflows.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollToId("experience")}
                className="px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-[0_0_24px_rgba(6,182,212,0.28)] hover:shadow-[0_0_32px_rgba(6,182,212,0.45)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Explore Career 3D
              </button>
              <Link
                to="/projects"
                className="px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-purple-200 border border-purple-400/35 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-400/65 shadow-[0_0_20px_rgba(168,85,247,0.16)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                Engineering Projects &rarr;
              </Link>
              <button
                type="button"
                onClick={() => scrollToId("about")}
                className="px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-cyan-300 border border-cyan-400/30 bg-white/[0.02] hover:bg-cyan-500/10 hover:border-cyan-400/60 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                About &amp; Skills
              </button>
              <a
                href={resumePdfUrl}
                download="Jefferson_Qu_Resume_FullStack_AI.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm sm:text-base text-gray-200 border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/35 hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaDownload className="text-xs text-cyan-400" />
                Resume PDF
              </a>
            </div>
          </div>

          {/* Right: 3D Interactive Tech Core */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            <div className="w-full h-[290px] sm:h-[360px] lg:h-[460px]">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full border border-cyan-400/30 bg-cyan-500/5 animate-pulse shadow-[0_0_50px_rgba(6,182,212,0.18)]" />
                  </div>
                }
              >
                <HeroScene3D />
              </Suspense>
            </div>
            <p className="text-xs tracking-widest uppercase text-gray-500 mt-1 select-none">
              Interactive 3D Core &middot; Move Cursor
            </p>
          </div>
        </div>

        {/* Impact Metrics Strip */}
        <div
          aria-label="Key engineering highlights"
          className="mt-10 lg:mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          {impactMetrics.map((metric) => (
            <button
              key={metric.value}
              type="button"
              onClick={() => handleMetricClick(metric)}
              className="group text-left rounded-xl px-4 py-3.5 bg-white/[0.025] hover:bg-white/[0.05] backdrop-blur-md border border-white/10 hover:border-cyan-400/35 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-1.5 h-1.5 rounded-full ${metric.dot} shrink-0`} />
                <span className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-200 transition-colors truncate">
                  {metric.value}
                </span>
              </div>
              <p className="text-xs text-gray-400 truncate pl-3.5">{metric.label}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
