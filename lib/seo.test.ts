import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"
import ts from "typescript"

const source = readFileSync(
  new URL("./seo.ts", import.meta.url),
  "utf8"
).replace(
  'from "./site"',
  `from "${new URL("./site.ts", import.meta.url).href}"`
)
const output = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText
const seo: typeof import("./seo") = await import(
  `data:text/javascript;base64,${Buffer.from(output).toString("base64")}`
)

test("page sharing metadata stays specific and retains the full-size social image", () => {
  const metadata = seo.pageMetadata({
    title: "Thinking orbs — React component",
    description: "Dotted-sphere animations for AI interfaces.",
    path: "/components/thinking-orbs",
  })
  assert.deepEqual(metadata.title, {
    absolute: "Thinking orbs — React component | Shipbits",
  })
  assert.equal(
    metadata.alternates?.canonical,
    "https://shipbits.dev/components/thinking-orbs"
  )
  assert.equal(
    metadata.openGraph?.title,
    "Thinking orbs — React component | Shipbits"
  )
  assert.equal(metadata.twitter?.description, metadata.description)
  assert.deepEqual(metadata.openGraph?.images, [seo.socialImage])
  assert.deepEqual(metadata.twitter?.images, [seo.socialImage])
})

test("Studio variants share their editor's canonical URL", () => {
  assert.equal(
    seo.canonicalUrl(
      "/studio/thinking-orbs?state=reasoning&variant=twins#preview"
    ),
    "https://shipbits.dev/studio/thinking-orbs"
  )
  assert.throws(() => seo.canonicalUrl("https://unrelated.example/"))
  assert.throws(() => seo.canonicalUrl("//unrelated.example/"))
})

test("homepage title is not suffixed twice and placeholders cannot be indexed", () => {
  const metadata = seo.pageMetadata({
    title: seo.homeTitle,
    description: seo.siteDescription,
    path: "/",
    absoluteTitle: true,
  })
  assert.deepEqual(metadata.title, { absolute: seo.homeTitle })
  const planned = seo.pageMetadata({
    title: "Account",
    description: "Not available yet.",
    path: "/account",
    noIndex: true,
  })
  assert.deepEqual(planned.robots, { index: false, follow: true })
})

test("preview builds stay noindex even when a child page supplies metadata", () => {
  const previous = process.env.VERCEL_ENV
  try {
    process.env.VERCEL_ENV = "preview"
    assert.deepEqual(
      seo.pageMetadata({
        title: "Glass",
        description: "Glass surfaces.",
        path: "/glass",
      }).robots,
      { index: false, follow: true }
    )
    process.env.VERCEL_ENV = "production"
    assert.deepEqual(
      seo.pageMetadata({
        title: "Glass",
        description: "Glass surfaces.",
        path: "/glass",
      }).robots,
      { index: true, follow: true }
    )
  } finally {
    if (previous === undefined) delete process.env.VERCEL_ENV
    else process.env.VERCEL_ENV = previous
  }
})

test("structured data identifies the real site and safely escapes script markup", () => {
  const data = seo.websiteStructuredData()
  assert.equal(data.name, "Shipbits")
  assert.equal(data.url, "https://shipbits.dev/")
  assert.deepEqual(data.creator, {
    "@type": "Person",
    name: "Jansen Cadorna",
    url: "https://github.com/cadornajansen",
  })
  const encoded = seo.serializeStructuredData({
    description: "</script><script>alert(1)</script>",
  })
  assert.ok(!encoded.includes("<"))
  assert.equal(
    JSON.parse(encoded).description,
    "</script><script>alert(1)</script>"
  )
})
