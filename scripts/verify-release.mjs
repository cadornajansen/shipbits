import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { unzipSync } from "fflate"
import { designSkills, skillPackageFiles } from "../lib/design-skills.ts"

const scratch = mkdtempSync(join(tmpdir(), "shipbits-check-"))
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"))
const names = designSkills.map(({ name }) => name)
const production = process.argv.includes("--production")
const origin = "https://shipbits.dev"
const repository = "cadornajansen/shipbits"

function run(bin, args, cwd, env = {}) {
  const { bin: executable } = readJson("node_modules/" + bin + "/package.json")
  const cli = resolve(
    "node_modules",
    bin,
    typeof executable === "string" ? executable : executable[bin]
  )
  execFileSync(process.execPath, [cli, ...args], {
    cwd,
    env: { ...process.env, ...env },
    stdio: "inherit",
    timeout: 240_000,
  })
}

async function artifact(path, type) {
  if (!production)
    return readFileSync(
      path.startsWith("/r/")
        ? "public" + path
        : ".next/server/app" + path + ".body"
    )
  const response = await fetch(origin + path, {
    signal: AbortSignal.timeout(30000),
  })
  assert.equal(response.status, 200, path)
  assert.ok(response.headers.get("content-type")?.includes(type), path)
  return Buffer.from(await response.arrayBuffer())
}

async function verifySkills() {
  const cwd = join(scratch, "project")
  const home = join(scratch, "home")
  const local = join(cwd, "skills")
  mkdirSync(home)
  for (const bundle of ["skills", ...names]) {
    const bytes = await artifact(
      "/skill/download/" + bundle + ".zip",
      "application/zip"
    )
    const archive = unzipSync(bytes)
    const expected = (bundle === "skills" ? names : [bundle]).flatMap((name) =>
      skillPackageFiles.map((file) => name + "/" + file)
    )
    assert.deepEqual(Object.keys(archive).sort(), expected.sort())
    for (const path of expected) {
      const file = Buffer.from(archive[path])
      const source = readFileSync(join("skills", path))
      assert.equal(
        file.toString().replaceAll("\r\n", "\n"),
        source.toString().replaceAll("\r\n", "\n"),
        path
      )
      if (bundle === "skills") {
        mkdirSync(dirname(join(local, path)), { recursive: true })
        writeFileSync(join(local, path), file)
      }
    }
  }
  const env = {
    HOME: home,
    USERPROFILE: home,
    XDG_CONFIG_HOME: join(home, ".config"),
    CODEX_HOME: join(home, ".codex"),
    CLAUDE_CONFIG_DIR: join(home, ".claude"),
    APPDATA: home,
    LOCALAPPDATA: home,
    CI: "true",
  }
  for (const global of [false, true]) {
    const source = production ? repository : "./skills"
    run(
      "skills",
      [
        "add",
        source,
        "--skill",
        "better-*",
        "--agent",
        "codex",
        "--agent",
        "claude-code",
        "--copy",
        "-y",
        ...(global ? ["-g"] : []),
      ],
      cwd,
      env
    )
    for (const agent of [".agents", ".claude"]) {
      for (const name of names) {
        for (const file of skillPackageFiles) {
          const installed = join(
            global ? home : cwd,
            agent,
            "skills",
            name,
            file
          )
          assert.ok(existsSync(installed), installed)
          assert.equal(
            readFileSync(installed, "utf8").replaceAll("\r\n", "\n"),
            readFileSync(join(local, name, file), "utf8").replaceAll(
              "\r\n",
              "\n"
            ),
            installed
          )
        }
      }
    }
  }
  console.log(
    "Verified ZIPs and project/global installs for Codex and Claude Code."
  )
}

async function verifyRegistry() {
  const registry = readJson("public/r/registry.json")
  const archived = new Set([
    "thinking-orbs",
    "glass",
    "distressed",
    "titanium",
    "graphite",
  ])
  const active = registry.items.filter(
    ({ name }) => !archived.has(name) && !name.startsWith("graphite-")
  )
  const ids = active.map(({ name }) => name)
  if (production) {
    const downloads = [
      ...registry.items.map(({ name }) => name),
      ...readJson("scripts/legacy-registry.json"),
    ]
    for (let i = 0; i < downloads.length; i += 6) {
      await Promise.all(
        downloads.slice(i, i + 6).map(async (id) => {
          const path = "/r/" + id + ".json"
          const remote = JSON.parse(
            (await artifact(path, "application/json")).toString()
          )
          assert.equal(remote.name, id, path)
          assert.deepEqual(remote, readJson("public" + path), path)
        })
      )
    }
    console.log("Verified " + downloads.length + " published registry items.")
  }
  const fixture = join(scratch, "consumer")
  mkdirSync(join(fixture, "app"), { recursive: true })
  const pkg = readJson("package.json")
  const config = readJson("components.json")
  const write = (path, data) =>
    writeFileSync(join(fixture, path), JSON.stringify(data, null, 2))
  write("components.json", config)
  write("package.json", {
    name: "shipbits-consumer",
    private: true,
    packageManager: pkg.packageManager,
    dependencies: {
      react: pkg.dependencies.react,
      "react-dom": pkg.dependencies["react-dom"],
    },
    devDependencies: Object.fromEntries(
      ["@types/react", "@types/react-dom", "tailwindcss"].map((k) => [
        k,
        pkg.devDependencies[k],
      ])
    ),
  })
  writeFileSync(join(fixture, "pnpm-lock.yaml"), "lockfileVersion: '9.0'\n")
  write("tsconfig.json", {
    compilerOptions: {
      target: "ES2022",
      module: "esnext",
      moduleResolution: "bundler",
      jsx: "react-jsx",
      paths: { "@/*": ["./*"] },
      strict: true,
      skipLibCheck: true,
      noEmit: true,
    },
  })
  writeFileSync(join(fixture, config.tailwind.css), '@import "tailwindcss";\n')
  // A Windows drive letter in an absolute path looks like a URI scheme to shadcn.
  if (!production) {
    mkdirSync(join(fixture, "registry"))
    for (const id of ids) {
      write("registry/" + id + ".json", readJson("public/r/" + id + ".json"))
    }
  }
  const url = (id) =>
    (production ? origin + "/r/" : "./registry/") + id + ".json"
  const install = (items) =>
    run("shadcn", ["add", ...items.map(url), "--yes", "--silent"], fixture, {
      CI: "true",
      npm_config_ignore_scripts: "true",
      npm_config_audit: "false",
      npm_config_fund: "false",
    })
  install(["wallet"])
  const hostButton = join(fixture, "components/ui/button.tsx")
  assert.ok(!existsSync(hostButton), "Wallet would replace the host Button")
  const custom = "export const Button = () => null\n"
  writeFileSync(hostButton, custom)
  install(ids.filter((id) => id !== "wallet"))
  assert.equal(readFileSync(hostButton, "utf8"), custom)
  for (const { files } of active) {
    for (const { path } of files) {
      if (path.endsWith(".tsx") || path.endsWith(".ts"))
        assert.ok(
          existsSync(join(fixture, path)),
          "Missing installed file: " + path
        )
    }
  }
  execFileSync(
    process.execPath,
    [resolve("node_modules/typescript/bin/tsc"), "--noEmit"],
    { cwd: fixture, stdio: "inherit" }
  )
  console.log(
    "Installed and typechecked " +
      ids.length +
      " public items without overwriting a custom Button."
  )
}

try {
  if (!production) {
    const drift = execFileSync(
      "git",
      ["status", "--porcelain", "--untracked-files=all", "--", "public/r"],
      { encoding: "utf8" }
    )
    assert.equal(
      drift,
      "",
      "Regenerate and commit registry files before release:\n" + drift
    )
  }
  await verifySkills()
  await verifyRegistry()
} finally {
  rmSync(scratch, { recursive: true, force: true, maxRetries: 3 })
}
