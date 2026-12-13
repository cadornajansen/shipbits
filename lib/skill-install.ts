import type { DesignSkill } from "./design-skills.ts"
import { site } from "./site.ts"

export type SkillSource = "github" | "local"

export function skillInstallCommand(
  source: SkillSource,
  scope: "global" | "project",
  name?: DesignSkill["name"]
): string {
  const path =
    source === "local"
      ? "./skills"
      : site.repository.replace("https://github.com/", "")
  // Quote the wildcard so the skills CLI, rather than the shell, expands it.
  return `npx skills add ${path} --skill ${name ?? '"better-*"'}${scope === "global" ? " -g" : ""}`
}

export const skillKickoff =
  "Use $better-interface, $better-animations and $better-interactions. Read the project’s UI conventions first. For the feature I request, identify the main decision, choose what should move and explain how people recover from errors. Check keyboard, touch and reduced motion. Keep changes scoped to that feature."
