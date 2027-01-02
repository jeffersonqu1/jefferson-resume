import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  FaArrowLeft,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaEnvelope,
  FaLinkedin,
  FaMapMarkerAlt,
  FaDownload,
  FaCopy,
  FaCheck,
  FaRobot,
  FaDatabase
} from "react-icons/fa"
import { TiltCard } from "../components/TiltCard"
import Footer from "../components/sections/Footer"

const CONTACT_TOPICS = [
  "Job Opportunity",
  "Full-Stack / AI Role",
  "Project Collaboration",
  "General Inquiry"
]

const MAX_DESC_LEN = 2000
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const API_BASE = (
  import.meta.env.VITE_CONTACT_API_URL ||
  import.meta.env.VITE_AI_PROXY_URL ||
  ""
)
  .trim()
  .replace(/\/+$/, "")

const resumePdfUrl = `${import.meta.env.BASE_URL}Jefferson_Qu_Resume_FullStack_AI.pdf`

const initialForm = {
  name: "",
  email: "",
  company: "",
  topic: CONTACT_TOPICS[0],
  description: "",
  website: "" // hidden honeypot field for bots
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | submitting | success | error
  const [serverError, setServerError] = useState("")
  const [submittedRecord, setSubmittedRecord] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  const validate = (values) => {
    const nextErrors = {}
    const name = values.name.trim()
    const email = values.email.trim()
    const desc = values.description.trim()

    if (name.length < 2 || name.length > 100) {
      nextErrors.name = "Please enter your name (2–100 characters)."
    }
    if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = "Please enter a valid email address."
    }
    if (desc.length < 10) {
      nextErrors.description = "Please provide at least 10 characters so I can respond helpfully."
    } else if (desc.length > MAX_DESC_LEN) {
      nextErrors.description = `Message must be under ${MAX_DESC_LEN} characters.`
    }
    return nextErrors
  }

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status === "error") {
      setStatus("idle")
      setServerError("")
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    if (!API_BASE) {
      setStatus("error")
      setServerError("Contact API endpoint is not configured yet. Please email directly below.")
      return
    }

    setStatus("submitting")
    setServerError("")

    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 12000)

      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          topic: form.topic,
          description: form.description.trim(),
          website: form.website
        })
      })
      clearTimeout(timer)

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`)
      }

      setSubmittedRecord({
        id: data?.id || null,
        name: form.name.trim(),
        email: form.email.trim(),
        topic: form.topic
      })
      setStatus("success")
      setForm(initialForm)
      setErrors({})
    } catch (err) {
      setStatus("error")
      setServerError(
        err?.name === "AbortError"
          ? "Request timed out. Please try again or use direct email below."
          : err?.message || "Could not send message right now. Please try again or email directly."
      )
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("Jeffersonqu0428@gmail.com")
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = "mailto:Jeffersonqu0428@gmail.com"
    }
  }

  const mailtoFallback = `mailto:Jeffersonqu0428@gmail.com?subject=${encodeURIComponent(
    `[Portfolio] ${form.topic}${form.name ? ` — ${form.name}` : ""}`
  )}&body=${encodeURIComponent(form.description)}`

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 pt-24">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-400 hover:text-cyan-300 transition-colors mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
        >
          <FaArrowLeft className="text-xs" />
          Back to Resume
        </Link>

        {/* Page Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs font-medium tracking-wider uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Full-Stack &amp; AI Engineering Roles
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent leading-tight">
            Contact Me
          </h1>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mt-3 leading-relaxed">
            Have an engineering role, AI automation project, or technical question? Leave your details below—submissions are stored directly in my Cloudflare D1 database with instant notification.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard
              glowColor="rgba(6, 182, 212, 0.14)"
              maxTilt={2}
              className="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#0f172a]/85 via-[#0b1120]/90 to-[#0a0a0a]/95 border border-white/10 shadow-[0_14px_45px_rgba(0,0,0,0.45)]"
            >
              {status === "success" ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 flex items-center justify-center text-2xl shadow-[0_0_25px_rgba(16,185,129,0.2)]">
                    <FaCheckCircle />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Message Saved!</h2>
                  <p className="text-sm sm:text-base text-gray-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{submittedRecord?.name}</strong>. Your inquiry regarding{" "}
                    <span className="text-cyan-300">{submittedRecord?.topic}</span> has been recorded, and I&apos;ll reply to{" "}
                    <span className="text-white">{submittedRecord?.email}</span> shortly.
                  </p>
                  {submittedRecord?.id ? (
                    <p className="text-xs font-mono text-gray-500">
                      Reference ID: #{submittedRecord.id}
                    </p>
                  ) : null}
                  <div className="pt-3 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle")
                        setSubmittedRecord(null)
                      }}
                      className="px-5 py-2.5 rounded-lg text-sm font-medium text-cyan-300 border border-cyan-400/35 bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                    <Link
                      to="/projects"
                      className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-200 border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] transition-colors"
                    >
                      Explore Projects &rarr;
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden Honeypot Field for Anti-Spam */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => handleChange("website", e.target.value)}
                    />
                  </div>

                  {/* Topic Selector */}
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                      Topic
                    </span>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Inquiry topic">
                      {CONTACT_TOPICS.map((topic) => {
                        const isActive = form.topic === topic
                        return (
                          <button
                            key={topic}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => handleChange("topic", topic)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                              isActive
                                ? "bg-cyan-500/20 text-cyan-200 border-cyan-400/60"
                                : "bg-white/[0.03] text-gray-400 border-white/10 hover:text-white hover:border-white/25"
                            }`}
                          >
                            {topic}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                        Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Jane Doe"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-xl px-4 py-3 text-sm bg-white/[0.04] border text-white placeholder-gray-500 focus:outline-none transition-colors ${
                          errors.name
                            ? "border-rose-400/70 focus:border-rose-400"
                            : "border-white/10 focus:border-cyan-400/70"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                        Email <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={160}
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="jane@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-xl px-4 py-3 text-sm bg-white/[0.04] border text-white placeholder-gray-500 focus:outline-none transition-colors ${
                          errors.email
                            ? "border-rose-400/70 focus:border-rose-400"
                            : "border-white/10 focus:border-cyan-400/70"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Company (Optional) */}
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                      Company / Organization <span className="text-gray-600">(Optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      maxLength={120}
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      placeholder="Acme Corp"
                      className="w-full rounded-xl px-4 py-3 text-sm bg-white/[0.04] border border-white/10 focus:border-cyan-400/70 text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Description / Message */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="contact-description" className="block text-xs font-mono uppercase tracking-wider text-gray-400">
                        Description / Message <span className="text-cyan-400">*</span>
                      </label>
                      <span className="text-[11px] font-mono text-gray-500">
                        {form.description.length} / {MAX_DESC_LEN}
                      </span>
                    </div>
                    <textarea
                      id="contact-description"
                      rows={5}
                      required
                      maxLength={MAX_DESC_LEN}
                      value={form.description}
                      onChange={(e) => handleChange("description", e.target.value)}
                      placeholder="Tell me about the role, project scope, timeline, or how I can help..."
                      aria-invalid={Boolean(errors.description)}
                      className={`w-full rounded-xl px-4 py-3 text-sm bg-white/[0.04] border text-white placeholder-gray-500 focus:outline-none resize-y transition-colors ${
                        errors.description
                          ? "border-rose-400/70 focus:border-rose-400"
                          : "border-white/10 focus:border-cyan-400/70"
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.description}</p>
                    )}
                  </div>

                  {/* Server Error Banner with Mailto Fallback */}
                  {status === "error" && serverError && (
                    <div
                      role="alert"
                      className="rounded-xl p-3.5 bg-rose-500/10 border border-rose-400/30 text-xs sm:text-sm text-rose-200 flex items-start gap-2.5"
                    >
                      <FaExclamationCircle className="text-rose-400 mt-0.5 shrink-0" />
                      <div>
                        <p>{serverError}</p>
                        <a
                          href={mailtoFallback}
                          className="inline-block mt-1.5 text-cyan-300 underline hover:text-cyan-200"
                        >
                          Send via your email client instead &rarr;
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_24px_rgba(6,182,212,0.28)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <FaPaperPlane className="text-xs" />
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </TiltCard>
          </div>

          {/* Right: Direct Contact & Quick Actions */}
          <div className="lg:col-span-5 space-y-5">
            <TiltCard
              glowColor="rgba(168, 85, 247, 0.14)"
              maxTilt={3}
              className="rounded-2xl p-6 bg-white/[0.025] border border-white/10 space-y-4"
            >
              <h2 className="text-lg font-bold text-white">Direct Channels</h2>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="flex items-center gap-3 min-w-0">
                    <FaEnvelope className="text-cyan-400 shrink-0" />
                    <a
                      href="mailto:Jeffersonqu0428@gmail.com"
                      className="text-gray-200 hover:text-cyan-300 truncate transition-colors"
                    >
                      Jeffersonqu0428@gmail.com
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-200 border border-white/10 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <FaCheck className="text-emerald-400 text-[10px]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <FaCopy className="text-[10px]" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href="https://www.linkedin.com/in/zhaopeng-qu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/35 text-gray-200 hover:text-cyan-300 transition-colors"
                >
                  <FaLinkedin className="text-blue-400 shrink-0" />
                  <span>linkedin.com/in/zhaopeng-qu</span>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-gray-300">
                  <FaMapMarkerAlt className="text-purple-400 shrink-0" />
                  <span>Calgary, AB, Canada (MST)</span>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <a
                  href={resumePdfUrl}
                  download="Jefferson_Qu_Resume_FullStack_AI.pdf"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium text-gray-200 bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 transition-colors"
                >
                  <FaDownload className="text-xs text-cyan-400" />
                  Download Resume PDF
                </a>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("open-ai-jd-match"))}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium text-purple-200 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-400/30 transition-colors cursor-pointer"
                >
                  <FaRobot className="text-xs text-purple-300" />
                  Run Instant JD Match
                </button>
              </div>
            </TiltCard>

            {/* Architecture Note Card */}
            <div className="rounded-2xl p-5 bg-white/[0.02] border border-white/10 text-xs text-gray-400 leading-relaxed">
              <div className="flex items-center gap-2 text-cyan-300 font-mono uppercase tracking-wider mb-2">
                <FaDatabase className="text-[11px]" />
                Edge Storage Architecture
              </div>
              <p>
                Submissions are validated and persisted via parameterized SQL into{" "}
                <span className="text-gray-200">Cloudflare D1</span> behind an edge Worker with strict CORS, honeypot filtering, and per-IP rate limiting.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
