import { basename, dirname, join } from "node:path"

const registry = "https://shipbits.dev/r/"

/** @param {string} input */
export function registryId(input) {
  if (input === "icons") return "mono-icons"
  if (!/^(?:icon\/)?[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input)) {
    throw new Error(`Invalid item "${input}". Try wallet, icon/home, or icons.`)
  }
  return input.replace(/^icon\//, "mono-icon-")
}

/** @param {string[]} names */
export async function registryUrls(names) {
  if (!names.length)
    throw new Error("Specify an item, e.g. npx shipbits add wallet")
  const ids = names.map(registryId)
  let items
  try {
    const response = await fetch(registry + "registry.json", {
      signal: AbortSignal.timeout(15000),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    items = (await response.json()).items
    if (!Array.isArray(items)) throw new Error("Invalid registry index")
  } catch (error) {
    throw new Error(
      `Could not load the Shipbits registry (${error.message}). Try again later.`
    )
  }
  const available = new Set(items.map(({ name }) => name))
  for (const [index, id] of ids.entries()) {
    if (!available.has(id)) {
      const hint = available.has(`mono-icon-${id}`)
        ? `Did you mean icon/${id}?`
        : "See https://shipbits.dev/library or https://shipbits.dev/icons."
      throw new Error(`Unknown Shipbits item "${names[index]}". ${hint}`)
    }
  }
  return [...new Set(ids)].map((id) => registry + id + ".json")
}

// Run the pinned installer only for 'add'. Skills users never download shadcn.
/**
 * @param {string[]} urls
 * @param {{yes?: boolean, overwrite?: boolean}} options
 * @returns {string[]}
 */
export function shadcnCommand(urls, options) {
  const npm = process.env.npm_execpath
  const args = [
    "exec",
    "--yes",
    "--package=shadcn@4.24.1",
    "--",
    "shadcn",
    "add",
    ...urls,
  ]
  if (options.yes) args.push("--yes")
  if (options.overwrite) args.push("--overwrite")
  if (npm && basename(npm) === "npm-cli.js")
    return [process.execPath, npm, ...args]
  if (process.platform === "win32") {
    const cli = join(
      dirname(process.execPath),
      "node_modules",
      "npm",
      "bin",
      "npm-cli.js"
    )
    return [process.execPath, cli, ...args]
  }
  return ["npm", ...args]
}
