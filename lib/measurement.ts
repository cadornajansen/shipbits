/** Only the Vercel production build includes the measurement clients. */
export function measurementEnabled(environment: string | undefined): boolean {
  return environment === "production"
}

/** Preserve the SDK event, but never report editor settings or URL fragments. */
export function redactMeasurementUrl<T extends { url: string }>(event: T): T {
  return { ...event, url: event.url.split(/[?#]/, 1)[0] }
}
