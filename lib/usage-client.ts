import type { UsageAction, UsageEvent, UsageSource } from "./usage-events"
import { maxUsageBatchSize } from "./usage-events.ts"

type Visit = { id: string; source: UsageSource; lastActive: number }
const storageKey = "shipbits.usage.visit"
const visitTimeout = 30 * 60 * 1000
let visit: Visit | null = null
let observedDocument = false
let pages: ReadonlySet<string> | null = null
const waiting: UsageEvent[] = []
let inFlight: UsageEvent[] = []
let lastExitEvent: string | undefined

export function referralSource(
  referrer: string,
  siteOrigin: string
): UsageSource {
  if (!referrer) return "direct"
  try {
    const { hostname, origin, protocol } = new URL(referrer)
    if (origin === siteOrigin || !["https:", "http:"].includes(protocol))
      return "direct"
    if (/(^|\.)(x\.com|twitter\.com|t\.co)$/.test(hostname)) return "x"
    if (
      /(^|\.)(bing\.com|duckduckgo\.com|search\.yahoo\.com|ecosia\.org|search\.brave\.com|baidu\.com|yandex\.ru|google\.(com|[a-z]{2}|(?:com|co)\.[a-z]{2}))$/.test(
        hostname
      )
    )
      return "search"
    return "other"
  } catch {
    return "direct"
  }
}

function readVisit(): Visit | null {
  try {
    const data: unknown = JSON.parse(
      sessionStorage.getItem(storageKey) ?? "null"
    )
    if (!data || typeof data !== "object") return null
    const saved = data as Partial<Visit>
    if (
      typeof saved.id !== "string" ||
      typeof saved.lastActive !== "number" ||
      !["x", "search", "direct", "other"].includes(saved.source ?? "")
    )
      return null
    return saved as Visit
  } catch {
    return null
  }
}

function saveVisit(current: Visit): void {
  visit = current
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(current))
  } catch {
    // A storage-restricted browser can still measure actions in this document.
  }
}

function currentVisit(): Visit {
  const now = Date.now()
  visit ??= readVisit()
  if (!visit || now - visit.lastActive >= visitTimeout) {
    visit = {
      id: crypto.randomUUID(),
      source: observedDocument
        ? "direct"
        : referralSource(document.referrer, location.origin),
      lastActive: now,
    }
  }
  observedDocument = true
  visit.lastActive = now
  saveVisit(visit)
  return visit
}

function noteActivity(): void {
  if (!visit) return
  const elapsed = Date.now() - visit.lastActive
  if (elapsed >= 1000 && elapsed < visitTimeout)
    saveVisit({ ...visit, lastActive: Date.now() })
}

export function startUsage(knownPages: readonly string[]): () => void {
  pages = new Set(knownPages)
  window.addEventListener("pointerdown", noteActivity, { passive: true })
  window.addEventListener("keydown", noteActivity)
  window.addEventListener("scroll", noteActivity, { passive: true })
  window.addEventListener("pagehide", flushBeforeExit)
  window.addEventListener("visibilitychange", onVisibilityChange, true)
  return () => {
    pages = null
    window.removeEventListener("pointerdown", noteActivity)
    window.removeEventListener("keydown", noteActivity)
    window.removeEventListener("scroll", noteActivity)
    window.removeEventListener("pagehide", flushBeforeExit)
    window.removeEventListener("visibilitychange", onVisibilityChange, true)
  }
}

function post(events: UsageEvent[], signal?: AbortSignal): Promise<Response> {
  return fetch("/api/usage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(events.length === 1 ? events[0] : events),
    credentials: "omit",
    referrerPolicy: "origin",
    keepalive: true,
    signal,
  })
}

function onVisibilityChange(): void {
  if (document.visibilityState === "hidden") flushBeforeExit()
}

function flushBeforeExit(): void {
  if (!pages || !waiting.length) return
  const last = waiting[waiting.length - 1].eventId
  if (last === lastExitEvent) return
  lastExitEvent = last
  // Start the fetch before the document freezes. Replaying the in-flight
  // prefix preserves view-before-copy order whichever request arrives first.
  const tail = waiting.slice(-(maxUsageBatchSize - inFlight.length))
  void post([...inFlight, ...tail]).catch(() => {})
}

async function deliver(events: UsageEvent[]): Promise<void> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await post(events, AbortSignal.timeout(4500))
      if (response.status < 500) return
    } catch {
      // A lost response may already be committed. Retry with the same event ID.
    }
  }
}

async function drain(): Promise<void> {
  while (waiting.length) {
    // Reserve half the exit batch for actions arriving during a slow POST.
    inFlight = waiting.splice(0, Math.floor(maxUsageBatchSize / 2))
    await deliver(inFlight)
  }
  inFlight = []
}

function enqueue(
  action: UsageAction,
  fields: { page?: string; item?: string }
): void {
  if (!pages?.has(location.pathname)) return
  try {
    const { id: visitId, source } = currentVisit()
    const event = {
      eventId: crypto.randomUUID(),
      visitId,
      source,
      action,
      ...fields,
    }
    // Keep recent actions available even during a sustained offline backlog.
    if (waiting.length >= maxUsageBatchSize * 4) waiting.shift()
    waiting.push(event)
    if (!inFlight.length) void drain()
  } catch {
    // Clipboard and navigation must continue when measurement is unavailable.
  }
}

export function recordPageView(pathname: string): void {
  if (pages?.has(pathname)) enqueue("page_view", { page: pathname })
}

export function recordUsage(
  action: Exclude<UsageAction, "page_view">,
  item: string
): void {
  enqueue(action, { item })
}
