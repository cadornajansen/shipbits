import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { join, relative } from "node:path"
import test from "node:test"
import { designSkills, skillPackageFiles } from "./design-skills.ts"
import { skillInstallCommand, skillKickoff } from "./skill-install.ts"

test("the bundle, kickoff prompt and GitHub wildcard select the same skills", () => {
  const names = designSkills.map(({ name }) => name).sort()
  const folders = readdirSync("skills", { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
  assert.deepEqual(folders.sort(), names)
  assert.deepEqual(
    [...skillKickoff.matchAll(/\$([\w-]+)/g)].map((match) => match[1]).sort(),
    names
  )
})

for (const skill of designSkills) {
  test(`${skill.name} ships the files its metadata and examples reference`, () => {
    const folder = join("skills", skill.name)
    const files = readdirSync(folder, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) =>
        relative(folder, join(entry.parentPath, entry.name)).replaceAll(
          "\\",
          "/"
        )
      )
    assert.deepEqual(files.sort(), [...skillPackageFiles].sort())
    const read = (file: string): string =>
      readFileSync(join(folder, file), "utf8").replaceAll("\r\n", "\n")
    assert.equal(
      read("LICENSE"),
      readFileSync("LICENSE", "utf8").replaceAll("\r\n", "\n")
    )

    const [opening, metadata, instructions] = read("SKILL.md").split(/^---$/m)
    assert.equal(opening, "")
    assert.equal(metadata.match(/^name: (.+)$/m)?.[1], skill.name)
    assert.match(metadata, /^description: \S.+$/m)
    assert.match(metadata, /^license: MIT$/m)
    assert.ok(instructions.includes("](references/principles.json)"))
    const agent = read("agents/openai.yaml")
    assert.ok(agent.includes(`display_name: "${skill.title}"`))
    assert.ok(
      agent.match(/default_prompt: (.+)/)?.[1].includes("$" + skill.name)
    )
    assert.ok(skill.prompt.includes("$" + skill.name))
    assert.ok(skill.decision.trim())

    const principles = Object.values(
      JSON.parse(read("references/principles.json"))
    )
    assert.deepEqual(principles, skill.principles)
    assert.ok(principles.length > 0)
    for (const rule of skill.principles) {
      for (const field of [
        "concept",
        "title",
        "description",
        "principle",
        "exception",
        "check",
        "source",
      ] as const) {
        assert.ok(rule[field].trim(), `${rule.title} needs a ${field}`)
      }
      assert.equal(new URL(rule.href).protocol, "https:")
    }
  })
}

test("the global install command selects every skill and matches the README", () => {
  const command = skillInstallCommand()
  assert.equal(command, 'npx skills add cadornajansen/shipbits -s "*" -g')
  assert.ok(readFileSync("README.md", "utf8").split(/\r?\n/).includes(command))
})

for (const { name } of designSkills) {
  test(`the ${name} command installs only that skill globally`, () => {
    assert.equal(
      skillInstallCommand(name),
      `npx skills add cadornajansen/shipbits -s ${name} -g`
    )
  })
}
