import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shipbits",
    short_name: "Shipbits",
    description:
      "Free React components, animated SVG icons, and material effects.",
    start_url: "/",
    display: "browser",
    background_color: "#121212",
    theme_color: "#121212",
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  }
}
