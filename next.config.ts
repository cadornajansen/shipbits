import type { NextConfig } from "next"
import registry from "./public/r/registry.json" with { type: "json" }
import { graphiteEntry } from "./registry/catalog/graphite.ts"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    const material = ":id(glass|distressed|titanium)"
    // Only redirect known Graphite slugs. Other Library items and JSON installs stay live.
    const archivedGraphite = graphiteEntry.archived
      ? [
          "/components/graphite",
          graphiteEntry.href,
          ...registry.items
            .filter(({ name }) => name.startsWith("graphite-"))
            .map(({ name }) => `/library/${name.slice("graphite-".length)}`),
        ]
      : []
    return [
      { source: "/icons/mono-icons", destination: "/icons", permanent: false },
      ...[
        ...archivedGraphite,
        "/components",
        "/components/thinking-orbs",
        "/library/thinking-orbs",
        "/studio",
        "/studio/thinking-orbs",
        "/effects",
        `/effects/${material}`,
        `/studio/${material}`,
        `/${material}`,
      ].map((source) => ({
        source,
        destination: "/library",
        permanent: false,
      })),
      {
        source: "/components/:id(graphite)",
        destination: "/library/:id",
        permanent: false,
      },
      { source: "/introduction", destination: "/library", permanent: true },
      { source: "/learn", destination: "/skill", permanent: false },
      {
        source: "/installation",
        destination: "/docs/installation",
        permanent: true,
      },
      {
        source: "/how-to-use",
        destination: "/docs/installation",
        permanent: true,
      },
      {
        source: "/accessibility",
        destination: "/docs/accessibility",
        permanent: true,
      },
      {
        source: "/github",
        destination: "https://github.com/cadornajansen/shipbits",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ]
  },
}

export default nextConfig
