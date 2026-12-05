import { RevealOnScroll } from "../RevealOnScroll"
import { TiltCard } from "../TiltCard"

const skillGroups = [
  {
    title: "Web Development",
    skills: ["React", "Node.js", "Express", "HTML5", "CSS3", "SCSS", "jQuery", "Bootstrap", "TypeScript", "JavaScript"],
    pillClass: "bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.25)]",
    glowColor: "rgba(59, 130, 246, 0.16)",
    spanClass: ""
  },
  {
    title: "Programming & Databases",
    skills: ["Python", "C#", "PHP", "Java", "Microsoft SQL Server", "MySQL", "MongoDB"],
    pillClass: "bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:shadow-[0_2px_8px_rgba(239,68,68,0.25)]",
    glowColor: "rgba(239, 68, 68, 0.15)",
    spanClass: ""
  },
  {
    title: "AI & Agent Development",
    skills: ["Claude Code", "Sub-Agent Architecture", "AI Agents", "Prompt Engineering", "Tool-based Workflows"],
    pillClass: "bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 hover:shadow-[0_2px_8px_rgba(168,85,247,0.25)]",
    glowColor: "rgba(168, 85, 247, 0.16)",
    spanClass: ""
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure DevOps", "Azure Pipelines", "AWS", "Cloudflare", "CI/CD Automation"],
    pillClass: "bg-green-500/10 text-green-400 hover:bg-green-500/20 hover:shadow-[0_2px_8px_rgba(34,197,94,0.25)]",
    glowColor: "rgba(34, 197, 94, 0.15)",
    spanClass: ""
  },
  {
    title: "Tools",
    skills: ["Git", "Bitbucket", "Jenkins", "NPM", "Yarn", "Composer", ".NET"],
    pillClass: "bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 hover:shadow-[0_2px_8px_rgba(234,179,8,0.25)]",
    glowColor: "rgba(234, 179, 8, 0.15)",
    spanClass: "md:col-span-2"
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
            <p className="text-gray-300 leading-relaxed mb-4">
              Full Stack Software Developer with 5+ years of experience building enterprise web applications, cloud-native microservices, and scalable REST APIs using C#, .NET, React, TypeScript, and Node.js. Experienced in SQL Server database design, Azure DevOps CI/CD, and Agile software delivery.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              Passionate about AI-assisted software engineering, leveraging Claude Code, GitHub Copilot, and multi-agent workflows to accelerate development and improve engineering productivity.
            </p>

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
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span>
                    <strong className="text-white">Master of Applied Science — Computer Engineering</strong> — Memorial University of Newfoundland, St. John&apos;s NL
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  <span>
                    <strong className="text-white">Bachelor of Computer Science</strong> — Vellore Institute of Technology, India
                  </span>
                </li>
              </ul>
            </TiltCard>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
