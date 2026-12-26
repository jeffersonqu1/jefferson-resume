import { FaServer, FaRobot, FaCubes } from "react-icons/fa"
import { RevealOnScroll } from "../RevealOnScroll"
import { TiltCard } from "../TiltCard"

const engineeringPillars = [
  {
    title: "Marine Enterprise & Cloud",
    icon: FaServer,
    iconClass: "text-blue-400 bg-blue-500/10 border-blue-400/25",
    glowColor: "rgba(59, 130, 246, 0.16)",
    description:
      "Architecting C#/.NET microservices, RESTful APIs, React/Node.js applications, SQL Server schemas, and Azure DevOps CI/CD pipelines powering marine engineering systems."
  },
  {
    title: "Daily AI & RAG Automation",
    icon: FaRobot,
    iconClass: "text-purple-300 bg-purple-500/10 border-purple-400/25",
    glowColor: "rgba(168, 85, 247, 0.16)",
    description:
      "Integrating multi-agent orchestration, structured tool-calling, and RAG pipelines into day-to-day R&D automation with Claude Code, GitHub Copilot, and Antigravity CLI to streamline repetitive engineering workflows."
  },
  {
    title: "3D Ship Data Management",
    icon: FaCubes,
    iconClass: "text-cyan-300 bg-cyan-500/10 border-cyan-400/25",
    glowColor: "rgba(6, 182, 212, 0.16)",
    description:
      "Practicing 3D ship model detail design and engineering file management — ensuring version accuracy, structural consistency, and organized asset pipelines across complex marine datasets."
  }
]

const skillGroups = [
  {
    title: "AI & Agent Engineering",
    skills: [
      "Claude Code",
      "GitHub Copilot",
      "Antigravity CLI (agy)",
      "Sub-Agent Architecture",
      "Prompt Engineering",
      "RAG",
      "Tool/Function Calling",
      "MCP",
      "Gemini API"
    ],
    pillClass: "bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 hover:shadow-[0_2px_8px_rgba(168,85,247,0.25)]",
    glowColor: "rgba(168, 85, 247, 0.16)",
    spanClass: ""
  },
  {
    title: "Web & Full-Stack",
    skills: [
      "React",
      "Node.js",
      "Express",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "SCSS",
      "Zustand",
      "Vite",
      "Three.js",
      "React Three Fiber",
      "jQuery",
      "Bootstrap",
      "WordPress"
    ],
    pillClass: "bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.25)]",
    glowColor: "rgba(59, 130, 246, 0.16)",
    spanClass: ""
  },
  {
    title: "Languages & Databases",
    skills: [
      "C#",
      "Python",
      "PHP",
      "Java",
      "GDScript",
      "SQL Server",
      "MySQL",
      "MongoDB",
      "Graph Databases"
    ],
    pillClass: "bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 hover:shadow-[0_2px_8px_rgba(244,63,94,0.25)]",
    glowColor: "rgba(244, 63, 94, 0.15)",
    spanClass: ""
  },
  {
    title: "Cloud, DevOps & Tools",
    skills: [
      "Azure DevOps",
      "Azure Pipelines",
      "AWS",
      "Cloudflare Workers",
      "CI/CD",
      "Git",
      "Bitbucket",
      "Jenkins",
      ".NET",
      "xUnit",
      "VS Code",
      "Unity 6.7",
      "Godot 4.8"
    ],
    pillClass: "bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 hover:shadow-[0_2px_8px_rgba(16,185,129,0.25)]",
    glowColor: "rgba(16, 185, 129, 0.15)",
    spanClass: ""
  }
]

export const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            About Me
          </h2>

          <div className="rounded-2xl p-6 sm:p-8 bg-white/[0.02] backdrop-blur-md border border-white/10 shadow-[0_0_40px_rgba(6,182,212,0.05)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 pb-8 border-b border-white/10">
              {engineeringPillars.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <TiltCard
                    key={pillar.title}
                    glowColor={pillar.glowColor}
                    maxTilt={4}
                    className="rounded-xl p-5 bg-white/[0.025] border border-white/10 hover:border-white/20"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center mb-3.5 ${pillar.iconClass}`}
                    >
                      <Icon className="text-base" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{pillar.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{pillar.description}</p>
                  </TiltCard>
                )
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {skillGroups.map((group) => (
                <TiltCard
                  key={group.title}
                  glowColor={group.glowColor}
                  maxTilt={5}
                  className={`rounded-xl p-6 bg-white/[0.025] border border-white/10 hover:border-white/20 ${group.spanClass}`}
                >
                  <h3 className="text-lg font-bold text-gray-100 mb-4">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((tech) => (
                      <span
                        key={tech}
                        className={`py-1 px-3 rounded-full text-sm transition ${group.pillClass}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <TiltCard
              glowColor="rgba(6, 182, 212, 0.16)"
              maxTilt={4}
              className="p-6 sm:p-8 rounded-2xl bg-white/[0.025] backdrop-blur-md border border-white/10 hover:border-cyan-400/30"
            >
              <h3 className="text-xl font-bold mb-4 text-gray-100">Education</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span>
                      <strong className="text-white">Master of Applied Science, Computer Engineering</strong> — Memorial University of Newfoundland, St. John&apos;s, NL
                    </span>
                  </div>
                  <span className="text-xs font-mono text-cyan-300/90 pl-4 sm:pl-0 shrink-0">Sept 2013 – Apr 2016</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span>
                      <strong className="text-white">Bachelor of Computer Science</strong> — Vellore Institute of Technology, India
                    </span>
                  </div>
                  <span className="text-xs font-mono text-blue-300/90 pl-4 sm:pl-0 shrink-0">July 2007 – July 2011</span>
                </li>
              </ul>
            </TiltCard>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
