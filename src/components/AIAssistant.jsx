import { useEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaTrashAlt,
  FaArrowRight,
  FaExternalLinkAlt,
  FaDownload,
  FaBriefcase,
  FaComments,
  FaCheckCircle
} from "react-icons/fa"
import { starterPrompts } from "../data/portfolioKnowledge"
import {
  analyzeJobMatch,
  answerLocally,
  buildRagContext,
  detectChinese,
  retrievePortfolioChunks
} from "../utils/portfolioSearch"

const PROXY_URL = import.meta.env.VITE_AI_PROXY_URL?.trim() || ""
const MAX_INPUT_LEN = 300
const MAX_JD_LEN = 2000

const sampleJDs = [
  {
    label: "Full-Stack + AI Engineer",
    text: "Seeking a Full-Stack Software Developer with React, Node.js, TypeScript, C#/.NET, REST APIs, and hands-on experience building AI developer tools, RAG pipelines, multi-agent workflows, and cloud deployments."
  },
  {
    label: ".NET Cloud + React Dev",
    text: "Hiring a Senior Software Developer experienced in C#, .NET microservices, SQL Server optimization, Azure DevOps CI/CD pipelines, xUnit testing, React frontend architecture, and complex engineering data."
  }
]

const welcomeMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hi! Ask me anything about Jefferson's Full-Stack & AI engineering experience, projects, or search sections on this site. (支持中英文提问)",
  actions: [],
  sources: [],
  mode: PROXY_URL ? "gemini" : "local"
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("chat")
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [proxyDegraded, setProxyDegraded] = useState(false)
  const [messages, setMessages] = useState([welcomeMessage])
  const [jdText, setJdText] = useState("")
  const [jdLoading, setJdLoading] = useState(false)
  const [jdResult, setJdResult] = useState(null)

  const navigate = useNavigate()
  const location = useLocation()
  const scrollEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  useEffect(() => {
    const onOpenEvent = () => {
      setActiveTab("chat")
      setOpen(true)
    }
    const onOpenJdEvent = () => {
      setActiveTab("jd")
      setOpen(true)
    }
    window.addEventListener("open-ai-assistant", onOpenEvent)
    window.addEventListener("open-ai-jd-match", onOpenJdEvent)
    return () => {
      window.removeEventListener("open-ai-assistant", onOpenEvent)
      window.removeEventListener("open-ai-jd-match", onOpenJdEvent)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  const handleAction = (action) => {
    if (action.type === "section") {
      if (location.pathname !== "/") {
        navigate("/")
        setTimeout(() => {
          document.getElementById(action.target)?.scrollIntoView({ behavior: "smooth" })
        }, 120)
      } else {
        document.getElementById(action.target)?.scrollIntoView({ behavior: "smooth" })
      }
      if (window.innerWidth < 640) setOpen(false)
      return
    }

    if (action.type === "route") {
      navigate(action.target)
      if (window.innerWidth < 640) setOpen(false)
      return
    }

    if (action.type === "resume") {
      const link = document.createElement("a")
      link.href = `${import.meta.env.BASE_URL}${action.target}`
      link.download = action.target
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      return
    }

    if (action.type === "external") {
      window.open(action.target, "_blank", "noopener,noreferrer")
    }
  }

  const sendMessage = async (rawText) => {
    const query = rawText.trim().slice(0, MAX_INPUT_LEN)
    if (!query || loading) return

    const isZh = detectChinese(query)
    const userMsg = { id: `u-${Date.now()}`, role: "user", text: query }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setLoading(true)

    const retrieved = retrievePortfolioChunks(query, 3)
    const localResult = answerLocally(query)

    // Zero-cost local RAG path when proxy URL is not configured
    if (!PROXY_URL) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: localResult.text,
            actions: localResult.actions,
            sources: localResult.sources,
            mode: "local"
          }
        ])
        setLoading(false)
      }, 180)
      return
    }

    // Hybrid path: call free-tier Gemini Cloudflare Worker proxy, fallback seamlessly on 429/error
    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 15000)

      const recentHistory = messages
        .filter((m) => m.id !== "welcome")
        .slice(-4)
        .map((m) => ({ role: m.role, text: m.text.slice(0, 300) }))

      const res = await fetch(PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: query,
          lang: isZh ? "zh" : "en",
          context: buildRagContext(retrieved),
          history: recentHistory
        })
      })

      clearTimeout(timer)

      if (!res.ok) {
        throw new Error(`Proxy returned ${res.status}`)
      }

      const data = await res.json()
      if (!data?.reply) {
        throw new Error("Empty reply from proxy")
      }

      setProxyDegraded(false)
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply,
          actions: localResult.actions,
          sources: localResult.sources,
          mode: "gemini"
        }
      ])
    } catch {
      setProxyDegraded(true)
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: localResult.text,
          actions: localResult.actions,
          sources: localResult.sources,
          mode: "fallback"
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  const runJdMatch = async (rawJd) => {
    const trimmed = rawJd.trim().slice(0, MAX_JD_LEN)
    if (!trimmed || jdLoading) return

    setJdLoading(true)
    const isZh = detectChinese(trimmed)
    const localMatch = analyzeJobMatch(trimmed)

    if (!PROXY_URL) {
      setTimeout(() => {
        setJdResult({ ...localMatch, mode: "local", isZh })
        setJdLoading(false)
      }, 180)
      return
    }

    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 15000)
      const promptMsg = isZh
        ? `请基于简历上下文分析 Jefferson 与以下岗位的匹配度（用 3 条简洁要点列出核心匹配与项目证据）：${trimmed.slice(0, 240)}`
        : `Evaluate Jefferson's fit for this role in 3 crisp bullets with specific experience/project evidence: ${trimmed.slice(0, 240)}`

      const res = await fetch(PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          mode: "jd_match",
          message: promptMsg,
          jd: trimmed.slice(0, 1200),
          lang: isZh ? "zh" : "en",
          context: `${localMatch.ragContext}\n\n[Matched Skills]\n${localMatch.matchedSkills.join(", ")}`
        })
      })
      clearTimeout(timer)

      if (!res.ok) throw new Error(`Proxy ${res.status}`)
      const data = await res.json()
      if (!data?.reply) throw new Error("Empty reply")

      setProxyDegraded(false)
      setJdResult({
        ...localMatch,
        summaryText: data.reply,
        mode: "gemini",
        isZh
      })
    } catch {
      setProxyDegraded(true)
      setJdResult({ ...localMatch, mode: "fallback", isZh })
    } finally {
      setJdLoading(false)
    }
  }

  const resetChat = () => {
    if (activeTab === "jd") {
      setJdText("")
      setJdResult(null)
    } else {
      setMessages([welcomeMessage])
      setInput("")
    }
  }

  const statusLabel = !PROXY_URL
    ? "Local RAG · $0"
    : proxyDegraded
      ? "Local Fallback · $0"
      : "Gemini Free Tier · RAG"

  return (
    <>
      {/* Floating Chat Drawer */}
      {open && (
        <aside
          role="dialog"
          aria-label="Jefferson Portfolio AI Assistant"
          className="fixed bottom-20 right-4 sm:right-5 z-50 w-[375px] max-w-[calc(100vw-2rem)] h-[540px] max-h-[calc(100vh-7rem)] rounded-2xl bg-[#0b1120]/95 backdrop-blur-xl border border-cyan-400/30 shadow-[0_24px_70px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#0f172a] via-[#13112a] to-[#0f172a] border-b border-white/10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600/30 to-purple-600/30 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                <FaRobot className="text-base" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-white truncate">Jefferson AI</h2>
                <p className="text-[11px] font-mono text-cyan-300/90 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {statusLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Clear conversation"
                title="Clear chat"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaTrashAlt className="text-xs" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                title="Close (Esc)"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>
          </div>

          {/* Mode Tabs: Chat vs JD Match */}
          <div className="px-4 py-2 bg-[#090e1c] border-b border-white/10 grid grid-cols-2 gap-1.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "chat"}
              onClick={() => setActiveTab("chat")}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeTab === "chat"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/45"
                  : "text-gray-400 hover:text-white border border-transparent"
              }`}
            >
              <FaComments className="text-[11px]" />
              Chat &amp; Search
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "jd"}
              onClick={() => setActiveTab("jd")}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeTab === "jd"
                  ? "bg-purple-500/20 text-purple-200 border border-purple-400/45"
                  : "text-gray-400 hover:text-white border border-transparent"
              }`}
            >
              <FaBriefcase className="text-[11px]" />
              JD Match
            </button>
          </div>

          {activeTab === "chat" ? (
            <>
              {/* Messages */}
              <div
                aria-live="polite"
                className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5"
              >
                {messages.map((msg) => {
                  const isUser = msg.role === "user"
                  const isZh = detectChinese(msg.text)

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                          isUser
                            ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-br-sm"
                            : "bg-white/[0.05] text-gray-200 border border-white/10 rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>

                      {/* Clickable Deep-Link Action Chips */}
                      {!isUser && msg.actions?.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                          {msg.actions.map((action) => (
                            <button
                              key={`${action.type}:${action.target}`}
                              type="button"
                              onClick={() => handleAction(action)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-400/25 hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                            >
                              {action.type === "resume" ? (
                                <FaDownload className="text-[10px]" />
                              ) : action.type === "external" ? (
                                <FaExternalLinkAlt className="text-[10px]" />
                              ) : (
                                <FaArrowRight className="text-[10px]" />
                              )}
                              {isZh ? action.labelZh || action.label : action.label}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Grounded Source Tags */}
                      {!isUser && msg.sources?.length > 0 && (
                        <p className="mt-1 text-[10px] font-mono text-gray-500">
                          {isZh ? "信息来源: " : "Sources: "}
                          {msg.sources.join(" · ")}
                        </p>
                      )}
                    </div>
                  )
                })}

                {/* Starter Quick Prompts (shown on fresh chat) */}
                {messages.length === 1 && !loading && (
                  <div className="pt-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                      Quick Search
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {starterPrompts.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => sendMessage(item.query)}
                          className="text-xs px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-200 border border-purple-400/25 hover:bg-purple-500/20 hover:border-purple-400/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {loading && (
                  <div className="flex items-center gap-2 text-xs text-cyan-300/80 pl-1">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:120ms]" />
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:240ms]" />
                    <span className="font-mono text-[11px] text-gray-400">Searching portfolio...</span>
                  </div>
                )}

                <div ref={scrollEndRef} />
              </div>

              {/* Input Bar */}
              <form
                onSubmit={handleSubmit}
                className="p-3 border-t border-white/10 bg-[#080d19]/90 flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  maxLength={MAX_INPUT_LEN}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, projects, or resume..."
                  aria-label="Ask Jefferson AI"
                  className="flex-1 bg-white/[0.04] border border-white/10 focus:border-cyan-400/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-500 hover:to-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <FaPaperPlane className="text-xs" />
                </button>
              </form>
            </>
          ) : (
            /* JD Match Mode Panel */
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              <div>
                <p className="text-xs text-gray-300 leading-relaxed mb-2">
                  Paste a Job Description (EN or 中文) to match Jefferson&apos;s verified skills and project evidence:
                </p>
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  {sampleJDs.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => {
                        setJdText(sample.text)
                        runJdMatch(sample.text)
                      }}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-200 border border-purple-400/25 hover:bg-purple-500/20 transition-colors cursor-pointer"
                    >
                      Try: {sample.label}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={4}
                  maxLength={MAX_JD_LEN}
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste role requirements (e.g. React, C#/.NET, RAG, Azure DevOps, AI agents...)"
                  aria-label="Job description text"
                  className="w-full rounded-xl p-3 text-xs sm:text-sm bg-white/[0.04] border border-white/10 focus:border-purple-400/60 text-white placeholder-gray-500 focus:outline-none resize-none"
                />
                <button
                  type="button"
                  disabled={!jdText.trim() || jdLoading}
                  onClick={() => runJdMatch(jdText)}
                  className="mt-2 w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {jdLoading ? "Analyzing Fit..." : "Analyze Role Fit"}
                </button>
              </div>

              {jdResult && (
                <div className="rounded-xl p-3.5 bg-white/[0.04] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <FaCheckCircle />
                      {jdResult.fitLabel}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">
                      {jdResult.mode === "gemini" ? "Gemini RAG" : "Local Match · $0"}
                    </span>
                  </div>

                  {jdResult.matchedSkills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {jdResult.matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-400/25"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed whitespace-pre-line">
                    {jdResult.summaryText}
                  </p>

                  {jdResult.actions?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                      {jdResult.actions.map((action) => (
                        <button
                          key={`${action.type}:${action.target}`}
                          type="button"
                          onClick={() => handleAction(action)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-400/25 hover:bg-cyan-500/20 transition-colors cursor-pointer"
                        >
                          <FaArrowRight className="text-[10px]" />
                          {jdResult.isZh ? action.labelZh || action.label : action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </aside>
      )}

      {/* Bottom-Right Floating Action Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close AI assistant" : "Open AI portfolio assistant"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 h-12 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white font-medium text-sm shadow-[0_0_26px_rgba(6,182,212,0.42)] hover:shadow-[0_0_34px_rgba(168,85,247,0.55)] hover:scale-[1.03] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
      >
        {open ? (
          <>
            <FaTimes className="text-sm" />
            <span className="hidden sm:inline">Close</span>
          </>
        ) : (
          <>
            <FaRobot className="text-base" />
            <span className="hidden sm:inline">Ask AI</span>
          </>
        )}
      </button>
    </>
  )
}
