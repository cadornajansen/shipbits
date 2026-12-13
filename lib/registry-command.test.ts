import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"
import { registryId, registryUrls, shadcnCommand } from "../cli/registry.mjs"
import { getRegistryInstallCommand } from "./registry-command.ts"

const index = JSON.parse(readFileSync("public/r/registry.json", "utf8")) as {
  items: { name: string }[]
}

test("every generated command resolves to the matching published item", () => {
  for (const { name } of index.items) {
    const command = getRegistryInstallCommand(name)
    assert.equal(registryId(command.slice("npx shipbits add ".length)), name)
  }
})

test("mixed installs resolve aliases and reject unknown items before installing", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json(index))
  const items = ["wallet", "icon/home", "icons", "mono-icon-home"]
  const urls = await registryUrls(items)
  assert.deepEqual(urls, [
    "https://shipbits.dev/r/wallet.json",
    "https://shipbits.dev/r/mono-icon-home.json",
    "https://shipbits.dev/r/mono-icons.json",
  ])
  const args = shadcnCommand(urls, {})
  assert.deepEqual(args.slice(args.indexOf("add")), ["add", ...urls])
  assert.deepEqual(
    shadcnCommand(urls, { yes: true, overwrite: true }).slice(-2),
    ["--yes", "--overwrite"]
  )
  await assert.rejects(registryUrls(["wallet", "home"]), /icon\/home/)
  await assert.rejects(registryUrls(["icon/does-not-exist"]), /Unknown/)
  await assert.rejects(registryUrls([]), /Specify an item/)
})

test("CLI input cannot supply external URLs, file paths or shell syntax", () => {
  for (const value of [
    "https://example.com",
    "../wallet",
    "icon/",
    "a&b",
    "--yes",
  ]) {
    assert.throws(() => registryId(value), /Invalid item/)
  }
})

test("the Wallet component and Mono wallet icon have distinct commands", () => {
  assert.equal(getRegistryInstallCommand("wallet"), "npx shipbits add wallet")
  assert.equal(
    getRegistryInstallCommand("mono-icon-wallet"),
    "npx shipbits add icon/wallet"
  )
})

test("the README matches the install commands shown in the website guide", () => {
  const examples = readFileSync("README.md", "utf8").split(/[\r\n`]/)
  for (const command of [
    getRegistryInstallCommand("wallet"),
    getRegistryInstallCommand("mono-icon-home"),
    getRegistryInstallCommand("mono-icons"),
    getRegistryInstallCommand("wallet", "mono-icon-home"),
  ]) {
    assert.ok(examples.includes(command), command)
  }
})
