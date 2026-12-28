import { Link } from "react-router-dom"
import { FaTerminal, FaArrowRight } from "react-icons/fa"
import { RevealOnScroll } from "../RevealOnScroll"
import { TiltCard } from "../TiltCard"

const logEntries = [
  {
    id: "hybrid-rag-edge",
    status: "LIVE",
    statusClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/35",
    date: "Dec 2026",
    title: "Hybrid RAG Portfolio Assistant & Edge Proxy",
    summary:
      "Shipped a zero-cost bilingual AI search & JD-match assistant backed by Cloudflare Workers + Google AI Studio Free Tier, with per-IP rate limiting and instant client-side RAG fallback.",
    tags: ["Gemini API", "Cloudflare Workers", "RAG", "React"],
    glowColor: "rgba(16, 185, 129, 0.15)"
  },
  {
    id: "godot-pipeline",
    status: "ACTIVE",
    statusClass: "bg-cyan-500/15 text-cyan-300 border-cyan-400/35",
    date: "2026",
    title: "Godot 4.8 Isometric MMORPG Asset Pipeline",
    summary:
      "Automating legacy installer unpacking with Python (innoextract) and headless Godot import validation to catch broken textures, tile metadata, and scene references before runtime.",
    tags: ["Python", "innoextract", "Godot 4.8", "Headless CI"],
    glowColor: "rgba(6, 182, 212, 0.15)"
  },
  {
    id: "unity-ai-context",
    status: "ITERATING",
    statusClass: "bg-purple-500/15 text-purple-300 border-purple-400/35",
    date: "2026",
    title: "Context-Driven Unity 6.7 / VS Code Workflow",
    summary:
      "Refining structured AI_CONTEXT.md contracts and Antigravity CLI (agy) workflows so multi-file C# gameplay refactors stay deterministic with minimal prompt overhead.",
    tags: ["Unity 6.7", "C#", "Antigravity CLI", "AI_CONTEXT.md"],
    glowColor: "rgba(168, 85, 247, 0.15)"
  }
]

export const EngineeringLog = () => {
  return (
    <section id="engineering-log" className="py-20 px-4">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-widest text-cyan-400 mb-2">
                <FaTerminal className="text-xs" />
                Currently Building
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Engineering Log
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              View All Projects &amp; Visuals
              <FaArrowRight className="text-xs" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {logEntries.map((entry) => (
              <TiltCard
                key={entry.id}
                glowColor={entry.glowColor}
                maxTilt={4}
                className="rounded-2xl p-6 bg-white/[0.025] backdrop-blur-md border border-white/10 hover:border-white/25 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${entry.statusClass}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    {entry.status}
                  </span>
                  <span className="text-xs font-mono text-gray-500">{entry.date}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white leading-snug mb-2.5">
                  {entry.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">
                  {entry.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.04] text-gray-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
