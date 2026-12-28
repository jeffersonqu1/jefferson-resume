/**
 * Cloudflare Worker Proxy for Google AI Studio Free Tier ($0)
 * - Hides GEMINI_API_KEY server-side (never exposed in GitHub Pages frontend)
 * - Enforces strict CORS allowlist, per-IP rate limiting, input cap & output token cap
 * - Returns HTTP 429 cleanly if rate-limited or Google Free Tier quota is reached,
 *   triggering seamless client-side Local RAG fallback ($0).
 */

const ALLOWED_ORIGINS = [
  "https://jeffersonqu1.github.io",
  "http://localhost:5173",
  "http://localhost:5180"
]

const GEMINI_MODELS = [
  "gemini-flash-latest",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite"
]
const MAX_MESSAGE_CHARS = 300
const MAX_OUTPUT_TOKENS = 512
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const RATE_LIMIT_MAX_REQ = 10

const ipBuckets = new Map()

function corsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin"
  }
}

function isRateLimited(ip) {
  const now = Date.now()
  const entry = ipBuckets.get(ip)
  if (!entry || now > entry.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }
  if (entry.count >= RATE_LIMIT_MAX_REQ) return true
  entry.count += 1
  return false
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || ""
    const headers = corsHeaders(origin)

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers })
    }

    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers })
    }

    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return Response.json({ error: "Origin not allowed" }, { status: 403, headers })
    }

    const apiKey = String(env.GEMINI_API_KEY || "").trim()
    if (!apiKey) {
      return Response.json({ error: "Proxy not configured" }, { status: 503, headers })
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown"
    if (isRateLimited(clientIp)) {
      return Response.json(
        { error: "Rate limit exceeded. Falling back to local search." },
        { status: 429, headers }
      )
    }

    let payload
    try {
      payload = await request.json()
    } catch {
      return Response.json({ error: "Invalid JSON body" }, { status: 400, headers })
    }

    const mode = payload?.mode === "jd_match" ? "jd_match" : "chat"
    const message = String(payload?.message || "").trim().slice(0, MAX_MESSAGE_CHARS)
    const jd = mode === "jd_match" ? String(payload?.jd || "").trim().slice(0, 1200) : ""
    const context = String(payload?.context || "").trim().slice(0, 2200)
    const lang = payload?.lang === "zh" ? "Chinese" : "English"
    const history = Array.isArray(payload?.history) ? payload.history.slice(-4) : []

    if (!message) {
      return Response.json({ error: "Message is required" }, { status: 400, headers })
    }

    const systemInstruction =
      mode === "jd_match"
        ? [
            "You are Jefferson Qu's portfolio recruiter-fit analyst.",
            "Evaluate how Jefferson Qu's verified experience and projects match the provided job description using ONLY the retrieved context below.",
            "Never invent skills or metrics not in the context. Output 3 concise bullet points covering strongest technical overlap and concrete project proof.",
            `Reply in ${lang} (under 130 words).`,
            "",
            "RETRIEVED PORTFOLIO CONTEXT:",
            context
          ].join("\n")
        : [
            "You are Jefferson Qu's portfolio AI assistant.",
            "Answer strictly using the retrieved portfolio context below. Never invent metrics, employers, or skills not in the context.",
            "If a visitor asks unrelated coding, homework, or off-topic questions, politely explain you only answer questions about Jefferson Qu's experience, skills, and projects.",
            `Reply concisely (under 110 words) in ${lang}.`,
            "",
            "RETRIEVED PORTFOLIO CONTEXT:",
            context
          ].join("\n")

    const userPrompt = mode === "jd_match" && jd ? `Job Description:\n${jd}\n\n${message}` : message

    const contents = [
      ...history.map((h) => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: String(h.text || "").slice(0, 300) }]
      })),
      { role: "user", parts: [{ text: userPrompt }] }
    ]

    let lastStatus = 502
    let lastDetail = "Upstream Gemini error"
    let allRateLimited = true

    for (const model of GEMINI_MODELS) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`
      const generationConfig = {
        temperature: 0.3,
        maxOutputTokens: MAX_OUTPUT_TOKENS
      }

      const geminiRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig
        })
      })

      if (geminiRes.ok) {
        const data = await geminiRes.json()
        const reply = data?.candidates?.[0]?.content?.parts
          ?.map((p) => p.text || "")
          .join("")
          .trim()

        if (reply) {
          return Response.json({ reply, mode: "gemini", model }, { status: 200, headers })
        }
        allRateLimited = false
        lastStatus = 502
        lastDetail = `Empty response from ${model}`
        continue
      }

      lastStatus = geminiRes.status
      try {
        const errBody = await geminiRes.json()
        lastDetail = errBody?.error?.message || `HTTP ${geminiRes.status} from ${model}`
      } catch {
        lastDetail = `HTTP ${geminiRes.status} from ${model}`
      }

      if (geminiRes.status !== 429) {
        allRateLimited = false
      }
      if (geminiRes.status === 400 || geminiRes.status === 401 || geminiRes.status === 403) {
        break
      }
    }

    if (allRateLimited && lastStatus === 429) {
      return Response.json({ error: "Free tier quota reached" }, { status: 429, headers })
    }

    return Response.json(
      { error: "Upstream Gemini error", upstreamStatus: lastStatus, detail: lastDetail },
      { status: 502, headers }
    )
  }
}
