"use client"

import { Suspense, useEffect, useRef, type ReactElement } from "react"
import { usePathname } from "next/navigation"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { redactMeasurementUrl } from "@/lib/measurement"
import { recordPageView, startUsage } from "@/lib/usage-client"

function UsageMeasurement({ pages }: { pages: string[] }): null {
  const pathname = usePathname()
  const lastPage = useRef<string | null>(null)
  useEffect(() => startUsage(pages), [pages])
  useEffect(() => {
    if (lastPage.current !== pathname) recordPageView(pathname)
    lastPage.current = pathname
    function onRestore(event: PageTransitionEvent): void {
      if (event.persisted) recordPageView(pathname)
    }
    window.addEventListener("pageshow", onRestore)
    return () => window.removeEventListener("pageshow", onRestore)
  }, [pathname])
  return null
}

export function SiteMeasurement({
  usagePages,
}: {
  usagePages?: string[]
}): ReactElement {
  return (
    <Suspense fallback={null}>
      {usagePages && <UsageMeasurement pages={usagePages} />}
      <Analytics beforeSend={redactMeasurementUrl} debug={false} />
      <SpeedInsights beforeSend={redactMeasurementUrl} debug={false} />
    </Suspense>
  )
}
