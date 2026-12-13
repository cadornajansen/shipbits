#!/usr/bin/env node
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"
import { registryUrls, shadcnCommand } from "./registry.mjs"

const usage = `Shipbits · Components, icons, and design skills

  npx shipbits add wallet                Add a component to this project
  npx shipbits add icon/home             Add one Mono icon
  npx shipbits add icons                 Add the entire Mono collection
  npx shipbits add wallet icon/home      Add multiple items together

Add options: -y, --yes, -o, --overwrite

  npx shipbits skills                    Install all three skills globally
  npx shipbits skills better-animations  Install one skill globally

Skills: better-interface, better-animations, better-interactions
Skills options: -a, --agent <name> (repeatable), --copy, -y, --yes`

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      help: { type: "boolean", short: "h" },
      agent: { type: "string", short: "a", multiple: true },
      copy: { type: "boolean" },
      yes: { type: "boolean", short: "y" },
      overwrite: { type: "boolean", short: "o" },
    },
  })
  const [command, name] = positionals
  if (values.help || !command) {
    console.log(usage)
    return 0
  }
  if (command === "add") {
    if (values.agent || values.copy)
      throw new Error("--agent and --copy apply to skills only.")
    const urls = await registryUrls(positionals.slice(1))
    return run(shadcnCommand(urls, values))
  }
  if (
    command !== "skills" ||
    values.overwrite ||
    positionals.length > 2 ||
    (name !== undefined &&
      !/^better-(interface|animations|interactions)$/.test(name))
  ) {
    throw new Error(usage)
  }

  const installer = fileURLToPath(import.meta.resolve("skills/bin/cli.mjs"))
  const args = ["add", "cadornajansen/shipbits", "-s", name ?? "*", "-g"]
  for (const agent of values.agent ?? []) args.push("-a", agent)
  if (values.copy) args.push("--copy")
  if (values.yes) args.push("-y")

  return run([process.execPath, installer, ...args])
}

function run([executable, ...args]) {
  const result = spawnSync(executable, args, {
    stdio: "inherit",
  })
  if (result.error) throw result.error
  return result.status ?? 1
}

try {
  process.exitCode = await main()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
