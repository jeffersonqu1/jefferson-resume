import { portfolioKnowledge } from "../data/portfolioKnowledge.js"

export function detectChinese(text = "") {
  return /[\u4e00-\u9fff]/.test(text)
}

function normalize(text) {
  return text.toLowerCase().trim()
}

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "are", "was", "were",
  "have", "has", "had", "what", "when", "where", "who", "why", "how", "can",
  "you", "your", "his", "her", "tell", "show", "give", "did", "does", "about",
  "me", "to", "of", "in", "on", "at", "is", "it", "be", "or", "an", "as", "by"
])

function tokenize(text) {
  const lower = normalize(text)
  const latinTokens = (lower.match(/[a-z0-9+#.]+/g) || []).filter(
    (t) => !STOP_WORDS.has(t) && (t.length >= 2 || t === "c#")
  )
  const cjkRuns = lower.match(/[\u4e00-\u9fff]{2,}/g) || []
  const cjkBigrams = []
  for (const run of cjkRuns) {
    cjkBigrams.push(run)
    for (let i = 0; i < run.length - 1; i++) {
      cjkBigrams.push(run.slice(i, i + 2))
    }
  }
  return Array.from(new Set([...latinTokens, ...cjkBigrams]))
}

export function retrievePortfolioChunks(query, limit = 3) {
  const normQuery = normalize(query)
  if (!normQuery) return portfolioKnowledge.slice(0, limit)

  const tokens = tokenize(normQuery)

  const scored = portfolioKnowledge.map((chunk) => {
    let score = 0
    const titleText = `${chunk.title} ${chunk.titleZh}`.toLowerCase()
    const bodyText = `${chunk.summaryEn} ${chunk.summaryZh} ${chunk.facts.join(" ")}`.toLowerCase()

    // Direct keyword phrase matches (highest weight)
    for (const kw of chunk.keywords) {
      const kwNorm = kw.toLowerCase()
      if (normQuery.includes(kwNorm)) {
        score += kwNorm.length >= 4 ? 8 : 5
      }
    }

    // Token matches across keywords, titles, and body
    for (const token of tokens) {
      if (chunk.keywords.some((kw) => kw.toLowerCase() === token)) {
        score += 6
      } else if (chunk.keywords.some((kw) => kw.toLowerCase().includes(token))) {
        score += 2.5
      }
      if (titleText.includes(token)) score += 3.5
      if (bodyText.includes(token)) score += 1.5
    }

    return { chunk, score }
  })

  scored.sort((a, b) => b.score - a.score)

  const top = scored.filter((item) => item.score >= 4).slice(0, limit)
  return top.map((item) => item.chunk)
}

export function buildRagContext(chunks) {
  const source = chunks.length > 0 ? chunks : portfolioKnowledge.slice(0, 4)
  return source
    .map((c) => `[${c.title}]\n${c.facts.join("\n")}`)
    .join("\n\n")
}

function collectActions(chunks) {
  const seen = new Set()
  const actions = []

  for (const chunk of chunks) {
    for (const candidate of [chunk.action, chunk.secondaryAction]) {
      if (!candidate) continue
      const key = `${candidate.type}:${candidate.target}`
      if (!seen.has(key)) {
        seen.add(key)
        actions.push(candidate)
      }
    }
  }

  return actions.slice(0, 3)
}

export function answerLocally(query) {
  const isZh = detectChinese(query)
  const norm = normalize(query)

  // Greeting intent
  if (/^(hi|hello|hey|你好|您好|哈喽|嗨)[!！.。\s]*$/i.test(norm)) {
    return {
      text: isZh
        ? "你好！我是 Jefferson 的个人网站助手。你可以问我关于他的全栈/AI 工程经验、Genoa 海工 3D 项目、Godot/Unity 工具链、技术栈、教育背景或简历下载。"
        : "Hi! I'm Jefferson's portfolio assistant. Ask me about his Full-Stack & AI engineering experience, Genoa 3D marine systems, 3D Viewer & game tooling projects, skills, education, or resume download.",
      actions: [
        { label: "Engineering Projects", labelZh: "浏览工程项目", type: "route", target: "/projects" },
        { label: "Download Resume PDF", labelZh: "下载 PDF 简历", type: "resume", target: "Jefferson_Qu_Resume_FullStack_AI.pdf" }
      ],
      sources: [],
      mode: "local"
    }
  }

  const matched = retrievePortfolioChunks(query, 2)

  if (matched.length === 0) {
    return {
      text: isZh
        ? "我目前专注于回答 Jefferson Qu 的个人简历、技术栈、工作经历与项目信息。你可以试试问我：\n• 他的 AI / RAG 与多智能体项目经验\n• 在 Genoa 的海工与 3D 船舶数据工作\n• 3D Model Viewer 或 Godot / Unity 工具链"
        : "I'm focused specifically on Jefferson Qu's resume, technical skills, career experience, and engineering projects. Try asking about:\n• AI, RAG & multi-agent engineering workflows\n• Genoa Design marine systems & 3D ship data\n• 3D Model Viewer, Godot 4.8 pipeline, or Unity 6.7 tooling",
      actions: [
        { label: "Explore Projects", labelZh: "查看项目页", type: "route", target: "/projects" },
        { label: "Career Timeline", labelZh: "查看工作经历", type: "section", target: "experience" }
      ],
      sources: [],
      mode: "local"
    }
  }

  const primary = matched[0]
  const secondary = matched[1]

  const parts = [isZh ? primary.summaryZh : primary.summaryEn]
  if (secondary && secondary.id !== primary.id) {
    parts.push(isZh ? secondary.summaryZh : secondary.summaryEn)
  }

  return {
    text: parts.join("\n\n"),
    actions: collectActions(matched),
    sources: matched.map((c) => (isZh ? c.titleZh : c.title)),
    mode: "local"
  }
}
