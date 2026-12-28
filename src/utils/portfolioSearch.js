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

const VERIFIED_SKILLS = [
  { name: "React", patterns: ["react", "reactjs", "react.js", "frontend", "spa"] },
  { name: "TypeScript / JS", patterns: ["typescript", "javascript", "es6", "ts"] },
  { name: "Node.js / Express", patterns: ["node.js", "nodejs", "node", "express"] },
  { name: "C# / .NET", patterns: ["c#", "csharp", ".net", "dotnet", "asp.net"] },
  { name: "REST APIs & Microservices", patterns: ["rest", "restful", "api", "microservice", "microservices", "backend"] },
  { name: "SQL Server / Databases", patterns: ["sql server", "mssql", "sql", "mysql", "mongodb", "database", "graph database"] },
  { name: "Azure DevOps / CI/CD", patterns: ["azure", "devops", "ci/cd", "pipeline", "pipelines", "jenkins", "xunit", "agile"] },
  { name: "AWS & Cloudflare Workers", patterns: ["aws", "cloudflare", "worker", "workers", "serverless", "edge", "cloud"] },
  { name: "AI Agents & Multi-Agent", patterns: ["agent", "agents", "multi-agent", "sub-agent", "claude", "copilot", "mcp", "tool calling", "orchestration", "ai", "llm"] },
  { name: "RAG & Prompt Engineering", patterns: ["rag", "retrieval", "prompt", "embedding", "vector", "gemini", "openai", "chatbot"] },
  { name: "Three.js / 3D Systems", patterns: ["three.js", "threejs", "webgl", "3d", "glb", "ship", "marine", "cad"] },
  { name: "Python & Automation", patterns: ["python", "automation", "scripting", "pipeline", "headless"] },
  { name: "Unity / Godot", patterns: ["unity", "godot", "gdscript", "game", "isometric"] },
  { name: "WordPress / PHP", patterns: ["wordpress", "php", "cms"] }
]

export function analyzeJobMatch(jdText = "") {
  const isZh = detectChinese(jdText)
  const norm = normalize(jdText)

  const matchedSkills = VERIFIED_SKILLS.filter((skill) =>
    skill.patterns.some((p) => {
      if (p.length <= 2) {
        return new RegExp(`(^|[^a-z0-9])${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`, "i").test(norm)
      }
      return norm.includes(p)
    })
  ).map((s) => s.name)

  const evidenceChunks = retrievePortfolioChunks(jdText, 3)
  const fallbackChunks = evidenceChunks.length > 0 ? evidenceChunks : portfolioKnowledge.slice(0, 3)

  let fitLabel = isZh ? "高度匹配" : "Strong Fit"
  if (matchedSkills.length <= 2) {
    fitLabel = isZh ? "核心全栈匹配" : "Core Engineering Fit"
  } else if (matchedSkills.length >= 6) {
    fitLabel = isZh ? "极高匹配" : "Excellent Fit"
  }

  const evidenceLines = fallbackChunks.map((chunk) =>
    isZh ? `• ${chunk.titleZh}：${chunk.summaryZh}` : `• ${chunk.title}: ${chunk.summaryEn}`
  )

  const summaryText = isZh
    ? matchedSkills.length > 0
      ? `匹配结果（${fitLabel}）：共命中 ${matchedSkills.length} 项核心技能方向。\n\n相关经历与项目证据：\n${evidenceLines.join("\n")}`
      : `该 JD 的关键词较为宽泛，以下是 Jefferson 最具代表性的全栈与 AI 工程经历供参考：\n${evidenceLines.join("\n")}`
    : matchedSkills.length > 0
      ? `Match Assessment (${fitLabel}): ${matchedSkills.length} verified skill areas aligned with this role.\n\nRelevant Experience & Project Evidence:\n${evidenceLines.join("\n")}`
      : `Here is Jefferson's core Full-Stack & AI engineering background relevant to software engineering roles:\n${evidenceLines.join("\n")}`

  return {
    fitLabel,
    matchedSkills,
    summaryText,
    actions: collectActions(fallbackChunks),
    sources: fallbackChunks.map((c) => (isZh ? c.titleZh : c.title)),
    ragContext: buildRagContext(fallbackChunks)
  }
}
