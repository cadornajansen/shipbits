#!/usr/bin/env node
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"

const usage = `Shipbits · Design skills

  npx shipbits skills                    Install all three skills globally
  npx shipbits skills better-animations  Install one skill globally

Skills: better-interface, better-animations, better-interactions
Options: -a, --agent <name> (repeatable), --copy, -y, --yes`

function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      help: { type: "boolean", short: "h" },
      agent: { type: "string", short: "a", multiple: true },
      copy: { type: "boolean" },
      yes: { type: "boolean", short: "y" },
    },
  })
  const [command, name] = positionals
  if (values.help || !command) {
    console.log(usage)
    return 0
  }
  if (command !== "skills" || positionals.length > 2 ||
      (name !== undefined && !/^better-(interface|animations|interactions)$/.test(name))) {
    throw new Error(usage)
  }

  const installer = fileURLToPath(import.meta.resolve("skills/bin/cli.mjs"))
  const args = ["add", "cadornajansen/shipbits", "-s", name ?? "*", "-g"]
  for (const agent of values.agent ?? []) args.push("-a", agent)
  if (values.copy) args.push("--copy")
  if (values.yes) args.push("-y")

  const result = spawnSync(process.execPath, [installer, ...args], {
    stdio: "inherit",
  })
  if (result.error) throw result.error
  return result.status ?? 1
}

try {
  process.exitCode = main()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
