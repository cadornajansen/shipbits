export const maxUsageBatchSize = 16
export const usageActions = [
  "page_view",
  "item_view",
  "copy_code",
  "copy_usage",
  "copy_prompt",
  "copy_command",
  "download_svg",
] as const
export const usageSources = ["x", "search", "other", "direct"] as const
export type UsageAction = (typeof usageActions)[number]
export type UsageSource = (typeof usageSources)[number]
export type UsageEvent = {
  eventId: string
  visitId: string
  source: UsageSource
  action: UsageAction
  item?: string
  page?: string
}

export type UsageCatalog = {
  pages: ReadonlyMap<string, string | null>
  items: ReadonlySet<string>
}

const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const eventKeys = new Set([
  "eventId",
  "visitId",
  "source",
  "action",
  "page",
  "item",
])

export function parseUsageEvent(
  value: unknown,
  catalog: UsageCatalog
): UsageEvent | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  const data = value as Record<string, unknown>
  if (Object.keys(data).some((key) => !eventKeys.has(key))) return null
  const { eventId, visitId, source, action, item, page } = data
  if (
    typeof eventId !== "string" ||
    !uuid.test(eventId) ||
    typeof visitId !== "string" ||
    !uuid.test(visitId) ||
    !usageSources.some((s) => s === source) ||
    !usageActions.some((a) => a === action)
  )
    return null
  const base = {
    eventId,
    visitId,
    source: source as UsageSource,
    action: action as UsageAction,
  }
  if (action === "page_view") {
    if (
      item !== undefined ||
      typeof page !== "string" ||
      !catalog.pages.has(page)
    )
      return null
    const pageItem = catalog.pages.get(page)
    return pageItem ? { ...base, page, item: pageItem } : { ...base, page }
  }
  if (
    page !== undefined ||
    typeof item !== "string" ||
    !catalog.items.has(item)
  )
    return null
  if (action === "download_svg" && !item.startsWith("mono-icon-")) return null
  if (
    action === "item_view" &&
    !item.startsWith("mono-icon-") &&
    !item.startsWith("graphite-")
  )
    return null
  return { ...base, item }
}
