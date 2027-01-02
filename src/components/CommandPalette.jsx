import { useEffect, useMemo, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import {
  FaSearch,
  FaCompass,
  FaRobot,
  FaBriefcase,
  FaDownload,
  FaExternalLinkAlt,
  FaMusic,
  FaEnvelope,
  FaLinkedin,
  FaProjectDiagram,
  FaTerminal,
  FaCode
} from "react-icons/fa"

const resumePdfUrl = `${import.meta.env.BASE_URL}Jefferson_Qu_Resume_FullStack_AI.pdf`

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)

  const inputRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  const goSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/")
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      }, 120)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  const commands = useMemo(
    () => [
      {
        id: "ai-chat",
        group: "AI & Quick Actions",
        label: "Open Jefferson AI Chat",
        hint: "Ask EN/ZH questions about resume & projects",
        keywords: "ai chat bot assistant ask search 机器人 对话",
        icon: FaRobot,
        run: () => window.dispatchEvent(new Event("open-ai-assistant"))
      },
      {
        id: "ai-jd-match",
        group: "AI & Quick Actions",
        label: "Analyze Job Description Fit (JD Match)",
        hint: "Paste a JD to match skills & project evidence",
        keywords: "jd job match recruiter fit role 岗位 匹配 招聘",
        icon: FaBriefcase,
        run: () => window.dispatchEvent(new Event("open-ai-jd-match"))
      },
      {
        id: "download-resume",
        group: "AI & Quick Actions",
        label: "Download Resume PDF",
        hint: "Jefferson_Qu_Resume_FullStack_AI.pdf",
        keywords: "resume cv pdf download 简历 下载",
        icon: FaDownload,
        run: () => {
          const link = document.createElement("a")
          link.href = resumePdfUrl
          link.download = "Jefferson_Qu_Resume_FullStack_AI.pdf"
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
        }
      },
      {
        id: "toggle-music",
        group: "AI & Quick Actions",
        label: "Toggle Background Music",
        hint: "Play or pause ambient audio",
        keywords: "music audio sound play pause 音乐",
        icon: FaMusic,
        run: () => window.dispatchEvent(new Event("toggle-bg-music"))
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About, Pillars & Technical Skills",
        hint: "Skills, AI/RAG stack & Education",
        keywords: "about skills education mun vit c# react 关于 技能 学历",
        icon: FaCompass,
        run: () => goSection("about")
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Career Journey & 3D Experience",
        hint: "Genoa Design, WaterWerks, JAC.We Create",
        keywords: "experience career genoa waterwerks jac marine 工作 经历",
        icon: FaCompass,
        run: () => goSection("experience")
      },
      {
        id: "nav-architecture",
        group: "Navigate",
        label: "Interactive Architecture Blueprints",
        hint: "Multi-Agent RAG & Marine .NET Pipelines",
        keywords: "architecture diagram system design rag agents 架构",
        icon: FaProjectDiagram,
        run: () => goSection("architecture")
      },
      {
        id: "nav-log",
        group: "Navigate",
        label: "Engineering Log (Currently Building)",
        hint: "Godot 4.8 pipeline, Unity 6.7 agy, Hybrid RAG",
        keywords: "log building now godot unity 日志",
        icon: FaTerminal,
        run: () => goSection("engineering-log")
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Engineering Projects & Tooling Page",
        hint: "Case studies, visuals & live demos",
        keywords: "projects portfolio viewer godot unity chatbot 项目",
        icon: FaCode,
        run: () => navigate("/projects")
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact Me Form (Database Backed)",
        hint: "Leave your name, email & message directly",
        keywords: "contact message form inquiry hire 联系 留言",
        icon: FaEnvelope,
        run: () => navigate("/contact")
      },
      {
        id: "demo-3d-viewer",
        group: "Live Demos & Contact",
        label: "Launch AI-Assisted 3D Model Viewer",
        hint: "3d-model-viewer-opal-iota.vercel.app",
        keywords: "3d viewer glb three.js demo vercel 模型",
        icon: FaExternalLinkAlt,
        run: () => window.open("https://3d-model-viewer-opal-iota.vercel.app/", "_blank", "noopener,noreferrer")
      },
      {
        id: "demo-compressor",
        group: "Live Demos & Contact",
        label: "Open Picture Compressor",
        hint: "Client-side image optimization app",
        keywords: "picture compressor image vercel 图片 压缩",
        icon: FaExternalLinkAlt,
        run: () => window.open("https://picture-compression-ruddy.vercel.app", "_blank", "noopener,noreferrer")
      },
      {
        id: "demo-docflow",
        group: "Live Demos & Contact",
        label: "Open Doc Flow",
        hint: "Document workflow web app",
        keywords: "doc flow document vercel 文档",
        icon: FaExternalLinkAlt,
        run: () => window.open("https://docflow-app-zeta.vercel.app/", "_blank", "noopener,noreferrer")
      },
      {
        id: "contact-linkedin",
        group: "Live Demos & Contact",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com/in/zhaopeng-qu",
        keywords: "linkedin profile connect social 领英",
        icon: FaLinkedin,
        run: () => window.open("https://www.linkedin.com/in/zhaopeng-qu/", "_blank", "noopener,noreferrer")
      },
      {
        id: "contact-email",
        group: "Live Demos & Contact",
        label: "Email Jefferson Qu",
        hint: "Jeffersonqu0428@gmail.com",
        keywords: "email mail contact 邮箱 联系",
        icon: FaEnvelope,
        run: () => {
          window.location.href = "mailto:Jeffersonqu0428@gmail.com"
        }
      }
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [location.pathname]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((item) =>
      `${item.label} ${item.hint} ${item.group} ${item.keywords}`.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query, open])

  useEffect(() => {
    const onGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (e.key === "Escape" && open) {
        setOpen(false)
      }
    }
    const onCustomOpen = () => setOpen(true)

    window.addEventListener("keydown", onGlobalKey)
    window.addEventListener("open-command-palette", onCustomOpen)
    return () => {
      window.removeEventListener("keydown", onGlobalKey)
      window.removeEventListener("open-command-palette", onCustomOpen)
    }
  }, [open])

  useEffect(() => {
    if (open) {
      setQuery("")
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  const executeItem = (item) => {
    setOpen(false)
    item.run()
  }

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault()
      executeItem(filtered[selectedIndex])
    }
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-[#0b1120]/95 border border-cyan-400/30 shadow-[0_28px_80px_rgba(0,0,0,0.8)] overflow-hidden"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <FaSearch className="text-cyan-400 text-sm shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to section, run JD Match, open project, download resume..."
            aria-label="Search commands"
            className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none"
          />
          <kbd className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/15 text-gray-400">
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div className="max-h-[56vh] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-gray-400">
              No matching commands. Press{" "}
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  window.dispatchEvent(new Event("open-ai-assistant"))
                }}
                className="text-cyan-300 hover:underline cursor-pointer"
              >
                Ask Jefferson AI
              </button>{" "}
              instead.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon
              const isSelected = idx === selectedIndex
              const showGroupHeader = idx === 0 || filtered[idx - 1].group !== item.group

              return (
                <div key={item.id}>
                  {showGroupHeader && (
                    <p className="px-4 pt-2.5 pb-1 text-[10px] font-mono uppercase tracking-widest text-gray-500">
                      {item.group}
                    </p>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => executeItem(item)}
                    className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-cyan-500/15 text-white"
                        : "text-gray-300 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-cyan-500/20 border-cyan-400/50 text-cyan-300"
                            : "bg-white/[0.03] border-white/10 text-gray-400"
                        }`}
                      >
                        <Icon className="text-xs" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{item.label}</p>
                        <p className="text-xs text-gray-500 truncate">{item.hint}</p>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="text-[11px] font-mono text-cyan-300 shrink-0">↵</span>
                    )}
                  </button>
                </div>
              )
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-white/10 bg-black/30 flex items-center justify-between text-[11px] font-mono text-gray-500">
          <span>↑↓ Navigate &middot; ↵ Select</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  )
}
