import { useState } from "react"
import { RevealOnScroll } from "../RevealOnScroll"
import { CareerCarousel3D } from "../CareerCarousel3D"
import { TiltCard } from "../TiltCard"
import GenoaImg from "../../assets/images/GenoaDesign.jpg"
import WaterWerksImg from "../../assets/images/WaterWerksAgency.jpg"
import JACImg from "../../assets/images/JAC.jpg"

const careerMilestones = [
  {
    id: "jac-2020",
    image: JACImg,
    year: "2020",
    yearLabel: "2020 – 2021",
    title: "Full Stack Web Developer",
    company: "JAC.We Create",
    location: "St. John's, NL",
    period: "Dec 2020 – Sept 2021",
    summary:
      "Maintained and enhanced large-scale client websites with modular WordPress architecture while managing cloud hosting and deployments.",
    metrics: ["Large-Scale Client Websites", "AWS & Cloudflare Ops"],
    tech: ["WordPress", "PHP", "JavaScript", "AWS", "Cloudflare", "cPanel"],
    details: [
      "Maintained and enhanced large-scale client websites, building modular, reusable WordPress themes.",
      "Managed cloud hosting infrastructure and deployments across AWS, Cloudflare, and cPanel."
    ]
  },
  {
    id: "waterwerks-2021",
    image: WaterWerksImg,
    year: "2021",
    yearLabel: "2021 – 2022",
    title: "Full Stack Web Developer",
    company: "WaterWerks Agency",
    location: "St. John's, NL",
    period: "Oct 2021 – Jul 2022",
    summary:
      "Delivered responsive full-stack web features, reusable WordPress block themes, React/MongoDB SPAs, and Node.js/Express RESTful APIs.",
    metrics: ["Production Client Websites", "Full-Stack SPAs & APIs"],
    tech: ["React", "Node.js", "Express", "MongoDB", "WordPress Blocks", "REST APIs"],
    details: [
      "Delivered full-stack web features, responsive UIs, and performance improvements across multiple production client websites.",
      "Built reusable WordPress block themes, React/MongoDB single-page applications, and Node.js/Express RESTful APIs."
    ]
  },
  {
    id: "genoa-2022",
    image: GenoaImg,
    year: "2022+",
    yearLabel: "2022 – Present",
    title: "Software Developer",
    company: "Genoa Design International",
    location: "Mount Pearl, NL",
    period: "Sept 2022 – Present",
    summary:
      "Building AI-driven developer tools, multi-agent automation workflows, C#/.NET cloud microservices, and 3D ship model engineering data systems.",
    metrics: ["AI Agent Tooling & RAG", "10-Person Engineering Team", "3D Ship Model Systems"],
    tech: ["Claude Code", "GitHub Copilot", "RAG", "C#", ".NET", "SQL Server", "Azure DevOps", "xUnit"],
    details: [
      "Built AI-driven developer tools with Claude Code and GitHub Copilot (LLM orchestration, prompt engineering, RAG) to automate repetitive engineering and file-processing workflows.",
      "Designed agent-based architectures (skills, tools, sub-agents) with structured tool-calling and context management for autonomous multi-step task delegation.",
      "Developed cloud-based microservices and RESTful APIs in C#/.NET supporting core enterprise systems for a 10-person engineering team.",
      "Focused on 3D ship model detail design and engineering file management, ensuring version accuracy, structural consistency, and streamlined asset organization.",
      "Optimized Microsoft SQL Server schemas and implemented CI/CD pipelines in Azure DevOps with xUnit testing across Agile sprints."
    ]
  }
]

export const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(careerMilestones.length - 1)
  const activeRole = careerMilestones[activeIndex]

  return (
    <section id="experience" className="min-h-screen flex items-center justify-center py-24 overflow-hidden">
      <RevealOnScroll>
        <div className="max-w-5xl w-full mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-cyan-400 mb-2">
              2020 — Present
            </p>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Career Journey &amp; Experience
            </h2>
          </div>

          {/* 3D Interactive Coverflow Timeline */}
          <CareerCarousel3D
            items={careerMilestones}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
          />

          {/* Synchronized 3D Tilt Dark Glass Detail Card */}
          <div key={activeRole.id} className="mt-10 career-panel-enter">
            <TiltCard
              glowColor="rgba(6, 182, 212, 0.14)"
              maxTilt={3}
              className="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#0f172a]/85 via-[#0b1120]/90 to-[#0a0a0a]/95 backdrop-blur-md border border-cyan-400/20 shadow-[0_12px_45px_rgba(0,0,0,0.45)]"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-white/95 p-1.5 flex items-center justify-center shrink-0 ring-1 ring-cyan-400/40">
                    <img
                      src={activeRole.image}
                      alt={activeRole.company}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{activeRole.title}</h3>
                    <p className="text-sm sm:text-base font-medium bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                      {activeRole.company}
                      {activeRole.location ? ` · ${activeRole.location}` : ""}
                    </p>
                  </div>
                </div>

                <span className="self-start sm:self-center text-xs sm:text-sm font-mono px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                  {activeRole.period}
                </span>
              </div>

              {/* Summary + Impact Metrics */}
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mt-5">
                {activeRole.summary}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {activeRole.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-400/25"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {metric}
                  </span>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-3 pb-6 border-b border-white/10">
                {activeRole.tech.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-400/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Detailed Achievements */}
              <ul className="mt-6 space-y-3">
                {activeRole.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="text-sm sm:text-[15px] text-gray-300 leading-relaxed pl-4 border-l-2 border-cyan-500/40 hover:border-cyan-400 transition-colors"
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
