import type { Metadata, Viewport } from "next"
import { Inter, Roboto_Mono } from "next/font/google"
import localFont from "next/font/local"

import "./globals.css"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { cn } from "@/lib/utils"
import { site } from "@/lib/site"
import { SiteMeasurement } from "@/components/site/site-measurement"
import { measurementEnabled } from "@/lib/measurement"
import { usageCatalog } from "@/lib/usage-catalog"
import { homeTitle, pageMetadata, siteDescription } from "@/lib/seo"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const fontMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
  preload: false,
})

const saans = localFont({
  src: "../public/fonts/Saans-Medium.woff2",
  weight: "500",
  display: "swap",
  variable: "--font-saans",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({
    title: homeTitle,
    description: siteDescription,
    path: "/",
    absoluteTitle: true,
  }),
  applicationName: site.name,
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
}

export const viewport: Viewport = { themeColor: "#121212", colorScheme: "dark" }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>): React.ReactElement {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        "dark",
        "antialiased",
        fontMono.variable,
        "font-sans",
        "scroll-smooth text-base motion-reduce:scroll-auto max-sm:[--site-gutter:12px]!",
        inter.variable,
        saans.variable
      )}
    >
      <body className="min-h-dvh bg-[#121212] text-foreground has-[[data-library]]:bg-[#0b0b0b] [&:has(>main[data-library-page])>header]:hidden [&:has(>main[data-library-page])>footer]:hidden">
        <SiteHeader />
        {children}
        <SiteFooter />
        {measurementEnabled(process.env.VERCEL_ENV) && (
          <SiteMeasurement
            usagePages={
              process.env.SHIPBITS_USAGE_WRITE_URL
                ? Array.from(usageCatalog.pages.keys())
                : undefined
            }
          />
        )}
      </body>
    </html>
  )
}
