import { useState } from "react"
import {
  FaRobot,
  FaProjectDiagram,
  FaDatabase,
  FaShieldAlt,
  FaCheckCircle,
  FaServer,
  FaCube,
  FaCloud,
  FaCodeBranch,
  FaArrowRight
} from "react-icons/fa"
import { RevealOnScroll } from "../RevealOnScroll"
import { TiltCard } from "../TiltCard"

const blueprints = [
  {
    id: "ai-rag",
    label: "Multi-Agent & RAG Workflow",
    subtitle: "How Jefferson orchestrates autonomous sub-agents, RAG retrieval, and edge-secured LLM pipelines",
    accent: "purple",
    nodes: [
      {
        id: "task-spec",
        step: "01",
        title: "Task & AI_CONTEXT",
        short: "Scoped Spec & Prompt",
        icon: FaProjectDiagram,
        role: "Entry & Context Grounding",
        tech: ["AI_CONTEXT.md", "Prompt Engineering", "Antigravity CLI (agy)"],
        summary:
          "Encodes repo conventions, architecture constraints, and strict output schemas before any agent executes—preventing multi-file context drift.",
        tradeoff:
          "Explicit context specs take 2 minutes up front but eliminate repetitive prompt retries and inconsistent refactors across large codebases."
      },
      {
        id: "orchestrator",
        step: "02",
        title: "Sub-Agent Router",
        short: "Delegation & Tool Calling",
        icon: FaRobot,
        role: "Multi-Step Task Orchestration",
        tech: ["Claude Code", "GitHub Copilot", "Sub-Agents", "MCP"],
        summary:
          "Splits complex engineering work (e.g., 3D rendering, HDRI lighting, UI state, or file processing) into parallel specialized sub-agents with structured tool contracts.",
        tradeoff:
          "Isolated sub-agent contexts keep token budgets lean and allow independent verification of each module before integration."
      },
      {
        id: "rag-layer",
        step: "03",
        title: "RAG Retrieval",
        short: "Grounded Docs & Files",
        icon: FaDatabase,
        role: "Domain Knowledge Injection",
        tech: ["RAG Pipelines", "Weighted Search", "Graph / SQL Data"],
        summary:
          "Retrieves only relevant engineering specs, file metadata, or portfolio chunks so model responses stay factual, concise, and verifiable.",
        tradeoff:
          "Compact retrieved snippets (<2 KB) slash latency and keep free-tier LLM usage strictly within $0 quotas."
      },
      {
        id: "edge-guard",
        step: "04",
        title: "Edge Guardrails",
        short: "CORS · Rate Limit · Fallback",
        icon: FaShieldAlt,
        role: "Security & Cost Control",
        tech: ["Cloudflare Workers", "Gemini API", "Local Fallback"],
        summary:
          "Isolates API secrets server-side behind strict CORS allowlists, per-IP rate limiting, and token caps—automatically falling back to local retrieval on HTTP 429.",
        tradeoff:
          "Delivers live LLM quality for recruiters while mathematically guaranteeing $0 bills and zero exposed keys on static GitHub Pages."
      },
      {
        id: "validation",
        step: "05",
        title: "Automated Checks",
        short: "Headless & Unit Validation",
        icon: FaCheckCircle,
        role: "Deterministic Verification",
        tech: ["xUnit", "Headless Godot", "Vite Build"],
        summary:
          "Every AI-assisted change passes deterministic builds, headless asset validation, or automated unit tests before shipping.",
        tradeoff:
          "Pairs probabilistic AI speed with deterministic engineering gates so production reliability never regresses."
      }
    ]
  },
  {
    id: "marine-enterprise",
    label: "Marine .NET & 3D Data Pipeline",
    subtitle: "Enterprise backend microservices, 3D ship model file governance, and Azure DevOps delivery",
    accent: "cyan",
    nodes: [
      {
        id: "client-ui",
        step: "01",
        title: "Web & 3D Interface",
        short: "React · TypeScript · Three.js",
        icon: FaCube,
        role: "Engineering Frontend",
        tech: ["React", "TypeScript", "Three.js", "Zustand"],
        summary:
          "Delivers responsive enterprise dashboards and interactive 3D inspection interfaces tailored for marine engineering teams.",
        tradeoff:
          "Code-splitting heavy 3D bundles keeps initial page loads fast while delivering smooth interactive viewports on demand."
      },
      {
        id: "rest-api",
        step: "02",
        title: "RESTful API Layer",
        short: "ASP.NET Core & Node.js",
        icon: FaServer,
        role: "Service Integration Gateway",
        tech: ["C#", ".NET", "ASP.NET Core", "Node.js / Express"],
        summary:
          "Exposes strongly typed, secure REST APIs connecting internal engineering tools, authentication, and downstream reporting workflows.",
        tradeoff:
          "Clean DTO contracts decouple frontend iterations from backend enterprise database evolution."
      },
      {
        id: "microservices",
        step: "03",
        title: "Cloud Microservices",
        short: "Scalable Domain Services",
        icon: FaCloud,
        role: "Core Enterprise Logic",
        tech: ["C#", ".NET", "Cloud Microservices", "Agile Sprints"],
        summary:
          "Modular C#/.NET services supporting core engineering systems for a 10-person team with maintainable service boundaries.",
        tradeoff:
          "Scoped domain services isolate failure domains and simplify incremental sprint deployments."
      },
      {
        id: "ship-data",
        step: "04",
        title: "3D Ship Data & SQL",
        short: "Version & Schema Integrity",
        icon: FaDatabase,
        role: "Engineering Asset Governance",
        tech: ["SQL Server", "3D Ship Modeling", "File Versioning"],
        summary:
          "Combines optimized Microsoft SQL Server schemas with structured 3D ship model file management to protect version accuracy and structural consistency.",
        tradeoff:
          "Strict naming, indexing, and version-tracking conventions prevent costly downstream rework in multi-discipline ship design."
      },
      {
        id: "cicd",
        step: "05",
        title: "Azure CI/CD + xUnit",
        short: "Automated Test & Release",
        icon: FaCodeBranch,
        role: "Continuous Delivery",
        tech: ["Azure DevOps", "Azure Pipelines", "xUnit", "Git"],
        summary:
          "Automated build, xUnit test execution, and staged release pipelines across Agile sprints in Azure DevOps.",
        tradeoff:
          "Catches regressions automatically on pull requests and standardizes repeatable, low-risk releases."
      }
    ]
  }
]

export const ArchitectureShowcase = () => {
  const [activeBlueprintId, setActiveBlueprintId] = useState(blueprints[0].id)
  const [selectedNodeIndex, setSelectedNodeIndex] = useState(0)

  const blueprint = blueprints.find((b) => b.id === activeBlueprintId) || blueprints[0]
  const activeNode = blueprint.nodes[selectedNodeIndex] || blueprint.nodes[0]
  const ActiveIcon = activeNode.icon

  const handleSwitchBlueprint = (id) => {
    setActiveBlueprintId(id)
    setSelectedNodeIndex(0)
  }

  return (
    <section id="architecture" className="py-24 px-4">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-purple-300 mb-2">
              System Design &amp; Workflows
            </p>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Interactive Architecture Blueprints
            </h2>
            <p className="text-sm sm:text-base text-gray-400 mt-3 max-w-2xl mx-auto">
              Click any node in the pipeline to inspect stack choices, design trade-offs, and production safeguards.
            </p>
          </div>

          {/* Blueprint Switcher */}
          <div className="flex flex-wrap justify-center gap-3 mb-8" role="tablist" aria-label="Architecture blueprints">
            {blueprints.map((bp) => {
              const isActive = bp.id === activeBlueprintId
              return (
                <button
                  key={bp.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSwitchBlueprint(bp.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600/25 via-cyan-500/20 to-purple-600/25 text-white border-cyan-400/60 shadow-[0_0_22px_rgba(6,182,212,0.2)]"
                      : "bg-white/[0.03] text-gray-400 border-white/10 hover:text-white hover:border-white/25"
                  }`}
                >
                  {bp.label}
                </button>
              )
            })}
          </div>

          <div className="rounded-2xl p-5 sm:p-8 bg-white/[0.02] backdrop-blur-md border border-white/10 shadow-[0_14px_45px_rgba(0,0,0,0.4)]">
            <p className="text-xs sm:text-sm text-gray-400 text-center mb-6">
              {blueprint.subtitle}
            </p>

            {/* Connected Interactive Pipeline Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative">
              {blueprint.nodes.map((node, idx) => {
                const Icon = node.icon
                const isSelected = idx === selectedNodeIndex
                const isLast = idx === blueprint.nodes.length - 1

                return (
                  <div key={node.id} className="relative flex items-center">
                    <button
                      type="button"
                      onClick={() => setSelectedNodeIndex(idx)}
                      aria-pressed={isSelected}
                      className={`w-full h-full text-left rounded-xl p-4 border transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isSelected
                          ? "bg-gradient-to-br from-[#0f1f38] via-[#13142d] to-[#0a1220] border-cyan-400/70 shadow-[0_0_24px_rgba(6,182,212,0.22)] -translate-y-0.5"
                          : "bg-white/[0.025] border-white/10 hover:border-cyan-400/35 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
                            isSelected
                              ? "bg-cyan-500/20 border-cyan-400/50 text-cyan-300"
                              : "bg-white/[0.04] border-white/10 text-gray-400"
                          }`}
                        >
                          <Icon className="text-sm" />
                        </div>
                        <span
                          className={`text-[11px] font-mono ${
                            isSelected ? "text-cyan-300 font-bold" : "text-gray-500"
                          }`}
                        >
                          {node.step}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-white leading-snug mb-1">
                        {node.title}
                      </h3>
                      <p className="text-[11px] text-gray-400 leading-snug">{node.short}</p>
                    </button>

                    {!isLast && (
                      <FaArrowRight
                        aria-hidden="true"
                        className="hidden lg:block absolute -right-2.5 z-10 text-[10px] text-cyan-400/60 pointer-events-none"
                      />
                    )}
                  </div>
                )
              })}
            </div>

            {/* Synchronized Deep-Dive Inspector */}
            <div key={`${blueprint.id}-${activeNode.id}`} className="mt-6 career-panel-enter">
              <TiltCard
                glowColor={blueprint.accent === "purple" ? "rgba(168, 85, 247, 0.16)" : "rgba(6, 182, 212, 0.16)"}
                maxTilt={2}
                className="rounded-xl p-5 sm:p-6 bg-gradient-to-br from-[#0d1526]/95 to-[#090d16]/95 border border-white/10"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 flex items-center justify-center shrink-0">
                      <ActiveIcon className="text-base" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                        Step {activeNode.step} &middot; {activeNode.role}
                      </p>
                      <h3 className="text-lg font-bold text-white">{activeNode.title}</h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeNode.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-400/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-1.5">
                      Implementation
                    </p>
                    <p className="text-sm text-gray-300 leading-relaxed">{activeNode.summary}</p>
                  </div>
                  <div className="md:border-l md:border-white/10 md:pl-5">
                    <p className="text-xs font-mono uppercase tracking-wider text-purple-300 mb-1.5">
                      Engineering Trade-Off
                    </p>
                    <p className="text-sm text-gray-300 leading-relaxed">{activeNode.tradeoff}</p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
