"use client"

import { Suspense, type ReactElement } from "react"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { redactMeasurementUrl } from "@/lib/measurement"

export function SiteMeasurement(): ReactElement {
  return (
    <Suspense fallback={null}>
      <Analytics beforeSend={redactMeasurementUrl} debug={false} />
      <SpeedInsights beforeSend={redactMeasurementUrl} debug={false} />
    </Suspense>
  )
}
