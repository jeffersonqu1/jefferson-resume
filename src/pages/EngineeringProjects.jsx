import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaExpandAlt,
  FaTimes,
  FaCube,
  FaCogs,
  FaRobot,
  FaComments,
  FaCompressArrowsAlt,
  FaPalette,
  FaFileAlt
} from "react-icons/fa"
import { TiltCard } from "../components/TiltCard"
import Footer from "../components/sections/Footer"
import chatbotVisual from "../assets/images/projects/hybrid-rag-ai-chatbot.webp"
import viewerVisual from "../assets/images/projects/ai-3d-model-viewer.webp"
import godotVisual from "../assets/images/projects/godot-mmorpg-pipeline.webp"
import unityVisual from "../assets/images/projects/unity-ai-workflow.webp"

const filterCategories = ["All", "AI & 3D", "Game & Tooling", "Live Web Apps"]

const featuredProjects = [
  {
    id: "hybrid-rag-ai-chatbot",
    title: "Hybrid RAG AI Portfolio Assistant",
    eyebrow: "Gemini API · Cloudflare Workers · $0 Architecture",
    categories: ["AI & 3D"],
    accent: "blue",
    glowColor: "rgba(59, 130, 246, 0.2)",
    badgeClass: "bg-blue-500/10 text-blue-300 border-blue-400/30",
    pillClass: "bg-blue-500/10 text-blue-300 border-blue-400/20",
    image: chatbotVisual,
    imageAlt: "Hybrid RAG AI Portfolio Assistant connecting React chat UI through Cloudflare Workers edge security to Gemini API and local RAG",
    icon: FaComments,
    summary:
      "Architected and deployed a zero-cost bilingual (EN/ZH) AI chatbot and site-search engine for this live portfolio—combining client-side RAG retrieval and deep-link navigation with a Cloudflare Workers serverless proxy.",
    workflowSteps: [
      "Client-Side RAG",
      "Cloudflare Edge Proxy",
      "Gemini Free Tier",
      "Auto Local Fallback"
    ],
    highlights: [
      "Built a structured bilingual (EN/ZH) knowledge base with weighted token/bigram retrieval and clickable section/page deep-link actions.",
      "Deployed a Cloudflare Workers edge proxy isolating GEMINI_API_KEY server-side with strict CORS allowlists, per-IP rate limiting, and token caps.",
      "Engineered automatic graceful fallback to local RAG on HTTP 429 or network timeouts so the assistant remains 100% available at $0 cost."
    ],
    tech: ["React", "Gemini API", "Cloudflare Workers", "RAG", "Edge Security", "Bilingual Search"],
    openAssistantLabel: "Try Live AI Assistant"
  },
  {
    id: "ai-3d-model-viewer",
    title: "AI-Assisted 3D Model Viewer",
    eyebrow: "Claude Code Multi-Agent Workflow",
    categories: ["AI & 3D"],
    accent: "cyan",
    glowColor: "rgba(6, 182, 212, 0.18)",
    badgeClass: "bg-cyan-500/10 text-cyan-300 border-cyan-400/30",
    pillClass: "bg-cyan-500/10 text-cyan-300 border-cyan-400/20",
    image: viewerVisual,
    imageAlt: "AI-Assisted 3D Model Viewer with HDRI studio lighting and multi-agent nodes",
    icon: FaCube,
    summary:
      "Built a web-based GLB 3D model viewer via a Claude Code multi-agent workflow that orchestrated specialized sub-agents across rendering, HDRI lighting, animation playback, camera controls, and UI integration.",
    workflowSteps: [
      "Rendering Sub-Agent",
      "HDRI Lighting Rig",
      "Animation & Orbit Camera",
      "Zustand + React UI"
    ],
    highlights: [
      "Coordinated parallel Claude Code sub-agents with scoped responsibilities and structured integration contracts.",
      "Implemented real-time PBR rendering, HDRI environment lighting, and smooth GLB animation playback in Three.js.",
      "Managed scene state, camera presets, and viewer controls cleanly with Zustand and Vite."
    ],
    tech: ["React", "Three.js", "React Three Fiber", "Vite", "Zustand", "Claude Code", "Sub-Agents"],
    liveUrl: "https://3d-model-viewer-opal-iota.vercel.app/",
    liveLabel: "Launch 3D Viewer"
  },
  {
    id: "godot-mmorpg-pipeline",
    title: "Automated Asset Extraction Pipeline & 2D Isometric MMORPG",
    eyebrow: "Python Automation · Godot 4.8",
    categories: ["Game & Tooling"],
    accent: "emerald",
    glowColor: "rgba(16, 185, 129, 0.18)",
    badgeClass: "bg-emerald-500/10 text-emerald-300 border-emerald-400/30",
    pillClass: "bg-emerald-500/10 text-emerald-300 border-emerald-400/20",
    image: godotVisual,
    imageAlt: "Automated Python innoextract pipeline feeding 2D isometric MMORPG assets into Godot 4.8",
    icon: FaCogs,
    summary:
      "Created an automated Python asset-extraction pipeline powered by innoextract with headless import validation to unpack, normalize, and verify resources for a 2D isometric MMORPG remake in Godot 4.8.",
    workflowSteps: [
      "innoextract Unpack",
      "Python Asset Pipeline",
      "Headless Import Validation",
      "Godot 4.8 Isometric Runtime"
    ],
    highlights: [
      "Automated extraction and conversion of legacy installer assets using Python scripting and innoextract.",
      "Built headless import validation checks to catch broken paths, corrupt sprites, and metadata mismatches early.",
      "Structured repeatable asset layouts tailored for 2D isometric tilemaps and GDScript runtime loading."
    ],
    tech: ["Python", "innoextract", "Godot 4.8", "GDScript", "Headless Validation", "2D Isometric"]
  },
  {
    id: "unity-ai-workflow",
    title: "AI-Assisted Unity & VS Code Engineering Workflow",
    eyebrow: "Antigravity CLI (agy) · Unity 6.7",
    categories: ["AI & 3D", "Game & Tooling"],
    accent: "purple",
    glowColor: "rgba(168, 85, 247, 0.18)",
    badgeClass: "bg-purple-500/10 text-purple-300 border-purple-400/30",
    pillClass: "bg-purple-500/10 text-purple-300 border-purple-400/20",
    image: unityVisual,
    imageAlt: "VS Code and Antigravity CLI connected to a Unity 6.7 3D scene viewport",
    icon: FaRobot,
    summary:
      "Configured an end-to-end AI-assisted Unity 6.7 and VS Code development workflow using Antigravity CLI (agy) and structured AI_CONTEXT.md specifications for consistent, context-aware engineering.",
    workflowSteps: [
      "Structured AI_CONTEXT.md",
      "Antigravity CLI (agy)",
      "VS Code C# Authoring",
      "Unity 6.7 Iteration"
    ],
    highlights: [
      "Designed a structured AI_CONTEXT.md architecture encoding project conventions, scene hierarchy rules, and C# boundaries.",
      "Integrated Antigravity CLI (agy) into VS Code for rapid agent-assisted script generation and refactoring.",
      "Reduced context drift across multi-file Unity 6.7 gameplay and tooling updates."
    ],
    tech: ["Unity 6.7", "C#", "Antigravity CLI (agy)", "VS Code", "AI_CONTEXT.md", "MCP"]
  }
]

const liveWebApps = [
  {
    id: "picture-compressor",
    title: "Picture Compressor",
    subtitle: "Client-Side Media Optimization",
    description:
      "Fast web utility for compressing and optimizing images directly in the browser with streamlined quality controls.",
    url: "https://picture-compression-ruddy.vercel.app",
    icon: FaCompressArrowsAlt,
    accentClass: "from-blue-500/20 via-cyan-500/10 to-transparent border-blue-400/25",
    iconClass: "text-cyan-300 bg-cyan-500/10 border-cyan-400/30",
    glowColor: "rgba(6, 182, 212, 0.16)",
    tags: ["React", "Canvas API", "Web Performance"]
  },
  {
    id: "drawing-different",
    title: "Drawing Different",
    subtitle: "Interactive Visual Web App",
    description:
      "Interactive visual comparison and drawing web application crafted with responsive frontend interactions.",
    url: "https://frontend-five-gamma-49.vercel.app",
    icon: FaPalette,
    accentClass: "from-purple-500/20 via-pink-500/10 to-transparent border-purple-400/25",
    iconClass: "text-purple-300 bg-purple-500/10 border-purple-400/30",
    glowColor: "rgba(168, 85, 247, 0.16)",
    tags: ["React", "Interactive UI", "Frontend"]
  },
  {
    id: "doc-flow",
    title: "Doc Flow",
    subtitle: "Document Workflow Platform",
    description:
      "Modern document processing and workflow application designed for structured authoring and rapid navigation.",
    url: "https://docflow-app-zeta.vercel.app/",
    icon: FaFileAlt,
    accentClass: "from-emerald-500/20 via-teal-500/10 to-transparent border-emerald-400/25",
    iconClass: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
    glowColor: "rgba(16, 185, 129, 0.16)",
    tags: ["Full-Stack", "Workflows", "Web App"]
  }
]

export default function EngineeringProjects() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [lightboxImage, setLightboxImage] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  useEffect(() => {
    if (!lightboxImage) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxImage(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [lightboxImage])

  const visibleFeatured =
    activeFilter === "All"
      ? featuredProjects
      : activeFilter === "Live Web Apps"
        ? []
        : featuredProjects.filter((p) => p.categories.includes(activeFilter))

  const showLiveWebApps = activeFilter === "All" || activeFilter === "Live Web Apps"

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 pt-24">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        {/* Top Navigation & Hero */}
        <div className="mb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-400 hover:text-cyan-300 transition-colors mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
          >
            <FaArrowLeft className="text-xs" />
            Back to Resume
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/25 text-purple-300 text-xs font-medium tracking-wider uppercase mb-4">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                Additional Engineering Highlights
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent leading-tight">
                Engineering Projects &amp; Tooling
              </h1>
              <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mt-3 leading-relaxed">
                Deep dives into AI-assisted multi-agent workflows, automated Python/Godot game pipelines, Unity developer tooling, and interactive web applications.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {filterCategories.map((cat) => {
                const isActive = activeFilter === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? "bg-cyan-500/20 text-cyan-200 border-cyan-400/60 shadow-[0_0_16px_rgba(6,182,212,0.22)]"
                        : "bg-white/[0.03] text-gray-400 border-white/10 hover:text-white hover:border-white/25"
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Featured Resume Engineering Highlights */}
        {visibleFeatured.length > 0 && (
          <section aria-label="Featured engineering projects" className="space-y-10">
            {visibleFeatured.map((project, index) => {
              const Icon = project.icon
              const reverseLayout = index % 2 === 1

              return (
                <TiltCard
                  key={project.id}
                  glowColor={project.glowColor}
                  maxTilt={2.5}
                  className="rounded-2xl bg-gradient-to-br from-[#0f172a]/85 via-[#0b1120]/90 to-[#0a0a0a]/95 border border-white/10 hover:border-cyan-400/30 shadow-[0_14px_45px_rgba(0,0,0,0.45)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-8 items-center">
                    {/* Project Visual Showcase */}
                    <div className={`lg:col-span-6 ${reverseLayout ? "lg:order-2" : ""}`}>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: project.image,
                            alt: project.imageAlt,
                            title: project.title,
                            eyebrow: project.eyebrow
                          })
                        }
                        aria-label={`Expand visual for ${project.title}`}
                        className="group relative block w-full overflow-hidden rounded-xl border border-white/15 bg-[#070b14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-zoom-in"
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/75 via-transparent to-transparent opacity-70 group-hover:opacity-45 transition-opacity" />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-black/70 text-gray-200 border border-white/15 backdrop-blur-sm group-hover:border-cyan-400/50 group-hover:text-cyan-200 transition-colors">
                          <FaExpandAlt className="text-[10px]" />
                          Preview
                        </span>
                      </button>

                      {/* Architecture / Pipeline Flow Strip */}
                      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {project.workflowSteps.map((step, stepIdx) => (
                          <div
                            key={step}
                            className="rounded-lg px-2.5 py-2 bg-white/[0.03] border border-white/10 text-center"
                          >
                            <span className="block text-[10px] font-mono text-gray-500">
                              0{stepIdx + 1}
                            </span>
                            <span className="block text-[11px] font-medium text-gray-200 leading-tight mt-0.5">
                              {step}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className={`lg:col-span-6 ${reverseLayout ? "lg:order-1" : ""}`}>
                      <div className="flex items-center gap-2.5 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${project.badgeClass}`}
                        >
                          <Icon className="text-xs" />
                          {project.eyebrow}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-3">
                        {project.title}
                      </h2>

                      <p className="text-gray-300 text-sm sm:text-[15px] leading-relaxed mb-5">
                        {project.summary}
                      </p>

                      <ul className="space-y-2.5 mb-6">
                        {project.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-300 leading-relaxed pl-3.5 border-l-2 border-cyan-500/40"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className={`text-xs px-2.5 py-1 rounded-md border ${project.pillClass}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.28)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          {project.liveLabel}
                          <FaExternalLinkAlt className="text-xs" />
                        </a>
                      )}

                      {project.openAssistantLabel && (
                        <button
                          type="button"
                          onClick={() => window.dispatchEvent(new Event("open-ai-assistant"))}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          <FaComments className="text-xs" />
                          {project.openAssistantLabel}
                        </button>
                      )}
                    </div>
                  </div>
                </TiltCard>
              )
            })}
          </section>
        )}

        {/* Live Web Applications Section */}
        {showLiveWebApps && (
          <section aria-label="Live web applications" className="mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
                  Deployed Demos
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Live Web Applications
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-gray-400">
                Interactive tools deployed on Vercel
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {liveWebApps.map((app) => {
                const Icon = app.icon
                return (
                  <TiltCard
                    key={app.id}
                    glowColor={app.glowColor}
                    maxTilt={4}
                    className="rounded-2xl bg-white/[0.025] border border-white/10 hover:border-white/25 flex flex-col"
                  >
                    <div className="p-6 flex flex-col h-full">
                      {/* Visual Motif Header */}
                      <div
                        className={`rounded-xl p-4 mb-5 bg-gradient-to-br border ${app.accentClass} flex items-center justify-between`}
                      >
                        <div
                          className={`w-11 h-11 rounded-lg border flex items-center justify-center text-lg ${app.iconClass}`}
                        >
                          <Icon />
                        </div>
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-white/20" />
                          <span className="w-2 h-2 rounded-full bg-white/30" />
                          <span className="w-6 h-2 rounded-full bg-cyan-400/50" />
                        </div>
                      </div>

                      <p className="text-xs font-mono text-gray-400 mb-1">{app.subtitle}</p>
                      <h3 className="text-lg font-bold text-white mb-2">{app.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">
                        {app.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {app.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg text-sm font-medium text-cyan-300 border border-cyan-400/30 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-400/60 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        Open Live App
                        <FaExternalLinkAlt className="text-xs" />
                      </a>
                    </div>
                  </TiltCard>
                )
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Lightbox Preview Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-[#0b1120] border border-cyan-400/30 shadow-[0_25px_80px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <p className="text-xs font-mono text-cyan-300">{lightboxImage.eyebrow}</p>
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  {lightboxImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaTimes />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full max-h-[75vh] object-contain bg-[#060911]"
            />
          </div>
        </div>
      )}
    </div>
  )
}
