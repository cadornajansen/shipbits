import type { DesignSkill } from "./design-skills.ts"
import { site } from "./site.ts"

export function skillInstallCommand(name?: DesignSkill["name"]): string {
  const repo = site.repository.replace("https://github.com/", "")
  // Pass the wildcard to the installer without expanding shell filenames.
  return `npx skills add ${repo} -s ${name ?? '"*"'} -g`
}

export const skillKickoff =
  "Use $better-interface, $better-animations and $better-interactions. Read the project’s UI conventions first. For the feature I request, identify the main decision, choose what should move and explain how people recover from errors. Check keyboard, touch and reduced motion. Keep changes scoped to that feature."
