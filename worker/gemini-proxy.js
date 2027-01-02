/**
 * Cloudflare Worker Backend for Jefferson Qu Portfolio ($0 Free Tier)
 * Routes:
 *   POST /         -> Google AI Studio Gemini Free Tier proxy (Chat & JD Match)
 *   POST /contact  -> Persist contact form submissions to Cloudflare D1 (CONTACTS_DB)
 *                     + optional non-blocking Resend Free Tier email notification
 *   GET  /contacts -> Admin-only JSON listing (requires Authorization: Bearer <ADMIN_TOKEN>)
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

const AI_RATE_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const AI_RATE_MAX_REQ = 10

const CONTACT_RATE_WINDOW_MS = 15 * 60 * 1000 // 15 minutes
const CONTACT_RATE_MAX_REQ = 3

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const aiBuckets = new Map()
const contactBuckets = new Map()

function corsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    Vary: "Origin"
  }
}

function isRateLimited(bucketMap, key, maxReq, windowMs) {
  const now = Date.now()
  const entry = bucketMap.get(key)
  if (!entry || now > entry.resetAt) {
    bucketMap.set(key, { count: 1, resetAt: now + windowMs })
    return false
  }
  if (entry.count >= maxReq) return true
  entry.count += 1
  return false
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

async function sendResendNotification(env, record) {
  const resendKey = String(env.RESEND_API_KEY || "").trim()
  if (!resendKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" }
  }

  const toEmail = String(env.CONTACT_NOTIFY_EMAIL || "jeffersonqu0428@gmail.com").trim().toLowerCase()
  const fromEmail = String(env.RESEND_FROM_EMAIL || "onboarding@resend.dev").trim()

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; max-width: 600px;">
      <h2 style="color: #0284c7; margin-bottom: 12px;">New Portfolio Contact Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(record.name)}</p>
      <p><strong>Email:</strong> <a href="mailto:${escapeHtml(record.email)}">${escapeHtml(record.email)}</a></p>
      <p><strong>Topic:</strong> ${escapeHtml(record.topic)}</p>
      ${record.company ? `<p><strong>Company:</strong> ${escapeHtml(record.company)}</p>` : ""}
      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
      <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(record.description)}</p>
      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
      <p style="font-size: 12px; color: #6b7280;">Saved to Cloudflare D1 (Record #${record.id})</p>
    </div>
  `

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: record.email,
        subject: `[Portfolio] ${record.topic} — ${record.name}`,
        html
      })
    })
    const body = await res.json().catch(() => ({}))
    if (!res.ok) {
      return { sent: false, status: res.status, reason: body?.message || body?.name || `HTTP ${res.status}` }
    }
    return { sent: true, emailId: body?.id || null }
  } catch (err) {
    return { sent: false, reason: err?.message || "Network error calling Resend" }
  }
}

async function handleContactPost(request, env, ctx, headers) {
  if (!env.CONTACTS_DB) {
    return Response.json(
      { error: "Contact database is not bound yet. Please bind Cloudflare D1 as CONTACTS_DB." },
      { status: 503, headers }
    )
  }

  const clientIp = request.headers.get("CF-Connecting-IP") || "unknown"
  if (isRateLimited(contactBuckets, clientIp, CONTACT_RATE_MAX_REQ, CONTACT_RATE_WINDOW_MS)) {
    return Response.json(
      { error: "Too many submissions from your network. Please wait 15 minutes or email directly." },
      { status: 429, headers }
    )
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400, headers })
  }

  // Honeypot anti-spam trap: silently succeed without saving bot traffic
  if (String(payload?.website || "").trim().length > 0) {
    return Response.json({ ok: true, id: 0 }, { status: 201, headers })
  }

  const name = String(payload?.name || "").trim()
  const email = String(payload?.email || "").trim().toLowerCase()
  const topic = String(payload?.topic || "General Inquiry").trim().slice(0, 60) || "General Inquiry"
  const company = String(payload?.company || "").trim().slice(0, 120)
  const description = String(payload?.description || "").trim()

  if (name.length < 2 || name.length > 100) {
    return Response.json({ error: "Please enter your name (2–100 characters)." }, { status: 400, headers })
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400, headers })
  }
  if (description.length < 10 || description.length > 2000) {
    return Response.json({ error: "Description must be between 10 and 2000 characters." }, { status: 400, headers })
  }

  const userAgent = String(request.headers.get("User-Agent") || "").slice(0, 240)

  try {
    const result = await env.CONTACTS_DB.prepare(
      `INSERT INTO contacts (name, email, topic, company, description, source_ip, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(name, email, topic, company, description, clientIp, userAgent)
      .run()

    const insertedId = result?.meta?.last_row_id ?? 0
    const record = { id: insertedId, name, email, topic, company, description }

    const emailStatus = await sendResendNotification(env, record)

    return Response.json({ ok: true, id: insertedId, emailNotified: emailStatus.sent, emailStatus }, { status: 201, headers })
  } catch {
    return Response.json(
      { error: "Failed to save your message. Please try again or email directly." },
      { status: 500, headers }
    )
  }
}

async function handleContactsGet(request, env, headers) {
  const adminToken = String(env.ADMIN_TOKEN || "").trim()
  if (!adminToken || !env.CONTACTS_DB) {
    return Response.json({ error: "Admin endpoint not configured." }, { status: 404, headers })
  }

  const auth = request.headers.get("Authorization") || ""
  if (auth !== `Bearer ${adminToken}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers })
  }

  const { results } = await env.CONTACTS_DB.prepare(
    `SELECT id, name, email, topic, company, description, created_at
     FROM contacts
     ORDER BY created_at DESC
     LIMIT 50`
  ).all()

  return Response.json({ ok: true, count: results.length, contacts: results }, { status: 200, headers })
}

async function handleAiPost(request, env, headers) {
  const apiKey = String(env.GEMINI_API_KEY || "").trim()
  if (!apiKey) {
    return Response.json({ error: "Proxy not configured" }, { status: 503, headers })
  }

  const clientIp = request.headers.get("CF-Connecting-IP") || "unknown"
  if (isRateLimited(aiBuckets, clientIp, AI_RATE_MAX_REQ, AI_RATE_WINDOW_MS)) {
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

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || ""
    const headers = corsHeaders(origin)
    const url = new URL(request.url)

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers })
    }

    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return Response.json({ error: "Origin not allowed" }, { status: 403, headers })
    }

    if (url.pathname === "/contact" && request.method === "POST") {
      return handleContactPost(request, env, ctx, headers)
    }

    if (url.pathname === "/contacts" && request.method === "GET") {
      return handleContactsGet(request, env, headers)
    }

    if (request.method === "POST") {
      return handleAiPost(request, env, headers)
    }

    return Response.json({ error: "Not found" }, { status: 404, headers })
  }
}
