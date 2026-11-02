import type { MetadataRoute } from "next"
import { site } from "@/lib/site"
import { isPreviewDeployment } from "@/lib/seo"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: isPreviewDeployment()
      ? { userAgent: "*", disallow: "/" }
      : { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
