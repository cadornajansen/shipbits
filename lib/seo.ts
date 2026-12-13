import type { Metadata } from "next"
import type { CatalogEntry } from "../registry/catalog/catalog"
import { site } from "./site"

export const homeTitle = "Shipbits — Open-source React UI components"
export const siteDescription =
  "Preview and install open-source React components and animated icons. Give your coding agent design skills for layout, motion, and interactions."
export const socialImage = {
  url: "/og-image-shipbits.png",
  width: 1200,
  height: 630,
  alt: "Shipbits.dev — an open-source collection of curated user interfaces",
} as const

export function isPreviewDeployment(
  environment = process.env.VERCEL_ENV
): boolean {
  return environment !== undefined && environment !== "production"
}

/** Query parameters choose a demo pose; they never create a second search page. */
export function canonicalUrl(path: string): string {
  const url = new URL(path, `${site.url}/`)
  if (url.origin !== new URL(site.url).origin) {
    throw new Error("Canonical URLs must belong to the Shipbits site")
  }
  url.search = ""
  url.hash = ""
  return url.toString()
}

export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
  absoluteTitle = false,
}: {
  title: string
  description: string
  path: string
  noIndex?: boolean
  absoluteTitle?: boolean
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`
  const url = canonicalUrl(path)
  const index = !noIndex && !isPreviewDeployment()
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: { index, follow: true },
    // Metadata objects merge shallowly in Next.js. Return complete sharing fields.
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImage],
    },
  }
}

type ComponentInfo = Pick<CatalogEntry, "title" | "description" | "href" | "archived"> & {
  id: string
}

export function componentMetadata(entry: ComponentInfo): Metadata {
  return pageMetadata({
    title:
      entry.id === "mono-icons"
        ? "Mono icons — Animated SVG icons"
        : `${entry.title} — React component`,
    description: `${entry.description} Explore the live preview and copy the source from Shipbits.`,
    path: entry.href,
    noIndex: entry.archived,
  })
}

export function websiteStructuredData(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: "Shipbits.dev",
    url: canonicalUrl("/"),
    description: siteDescription,
    image: canonicalUrl(socialImage.url),
    inLanguage: "en",
    creator: { "@type": "Person", name: site.owner, url: site.profile },
  }
}

export function componentStructuredData(
  entry: ComponentInfo
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "@id": `${canonicalUrl(entry.href)}#source`,
    name: entry.title,
    description: entry.description,
    url: canonicalUrl(entry.href),
    codeRepository: site.repository,
    programmingLanguage:
      entry.id === "mono-icons" ? ["SVG", "TypeScript"] : "TypeScript",
    runtimePlatform: entry.id === "mono-icons" ? "Web browser" : "React",
    license: `${site.repository}/blob/main/LICENSE`,
    isAccessibleForFree: true,
    isPartOf: { "@id": `${site.url}/#website` },
  }
}

export function serializeStructuredData(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
