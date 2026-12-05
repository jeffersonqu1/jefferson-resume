import { useState } from "react"
import { RevealOnScroll } from "../RevealOnScroll"
import { CareerCarousel3D } from "../CareerCarousel3D"
import { TiltCard } from "../TiltCard"
import GenoaImg from "../../assets/images/GenoaDesign.jpg"
import WaterWerksImg from "../../assets/images/WaterWerksAgency.jpg"
import JACImg from "../../assets/images/JAC.jpg"
import MemorialLogo from "../../assets/images/MemorialLogo.png"

const careerMilestones = [
  {
    id: "memorial-2019",
    image: MemorialLogo,
    year: "2019",
    yearLabel: "2019",
    title: "Java-based Application Developer",
    company: "Memorial University",
    period: "2019",
    summary:
      "Built a geospatial radar data desktop application visualizing large-scale radar files and real-time movement trajectories.",
    metrics: ["Massive Radar Datasets", "North-Up Orientation", "Google Maps Integration"],
    tech: ["Java", "Google Maps API", "Geospatial Data", "Data Visualization"],
    details: [
      "Developed a Java-based application to parse and display radar metadata and operational details.",
      "Implemented a north-up orientation function for accurate geospatial alignment.",
      "Built movement visualization pipelines processing massive radar datasets.",
      "Displayed tracked positions directly on Google Maps from provided radar files."
    ]
  },
  {
    id: "jac-2020",
    image: JACImg,
    year: "2020",
    yearLabel: "2020 – 2021",
    title: "Full Stack Web Developer",
    company: "JAC.We Create",
    period: "Dec 2020 – Sept 2021",
    summary:
      "Executed full-stack web engineering across agency client projects while managing cloud hosting and edge performance.",
    metrics: ["Multi-Client Delivery", "AWS & Cloudflare Ops"],
    tech: ["WordPress", "PHP", "JavaScript", "AWS", "Cloudflare", "cPanel"],
    details: [
      "Delivered full-stack enhancements across multiple client websites, improving page performance, maintainability, and customer satisfaction.",
      "Built modular, reusable WordPress themes and managed hosting infrastructure across AWS, Cloudflare, and cPanel."
    ]
  },
  {
    id: "waterwerks-2021",
    image: WaterWerksImg,
    year: "2021",
    yearLabel: "2021 – 2022",
    title: "Full Stack Web Developer",
    company: "WaterWerks Agency",
    period: "Oct 2021 – Jul 2022",
    summary:
      "Shipped full-stack SPAs, modular block themes, and performant backend APIs powering 10+ production client platforms.",
    metrics: ["10+ Production Websites", "Improved API Latency"],
    tech: ["React", "MongoDB", "Node.js", "WordPress Blocks", "REST APIs"],
    details: [
      "Delivered full-stack development across 10+ production websites, implementing new features and performance improvements.",
      "Built reusable WordPress block-based themes and React/MongoDB single-page applications for scalable client projects.",
      "Built backend services supporting over 10 production client websites with improved API response times and maintainable architecture."
    ]
  },
  {
    id: "genoa-2022",
    image: GenoaImg,
    year: "2022+",
    yearLabel: "2022 – Present",
    title: "Software Developer",
    company: "Genoa Design International",
    period: "Sept 2022 – Present",
    summary:
      "Architecting cloud-native .NET microservices, Azure DevOps pipelines, and AI agent workflows supporting mission-critical marine engineering systems.",
    metrics: ["200+ Internal Users", "40% Faster Releases", "80% Fewer Prod Bugs"],
    tech: ["C#", ".NET", "ASP.NET Core", "React", "SQL Server", "Azure DevOps", "xUnit", "Claude Code"],
    details: [
      "Designed, developed, and maintained cloud-native microservices using C# and .NET, supporting mission-critical engineering applications for more than 200 internal users.",
      "Designed and implemented secure RESTful APIs using ASP.NET Core, enabling integration across enterprise engineering systems.",
      "Designed and optimized Microsoft SQL Server database models for complex application workflows, to support faster reporting for downstream teams.",
      "Implemented CI/CD pipelines in Azure DevOps and Azure Pipelines, reducing release time by 40%.",
      "Performed unit and integration testing with xUnit, reducing production bugs by 80%.",
      "Owned the full Agile development lifecycle from requirements analysis through deployment across many sprints/releases.",
      "Built AI-driven developer tools with Claude Code and GitHub Copilot — combining LLM orchestration, prompt engineering, and RAG pipelines — to automate repetitive workflows and cut manual research time.",
      "Designed AI agent workflows using Claude Code, tool calling, context management, and sub-agent orchestration to automate multi-step engineering tasks."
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
              2019 — Present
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
