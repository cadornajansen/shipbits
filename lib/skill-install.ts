import type { DesignSkill } from "./design-skills.ts"

export function skillInstallCommand(name?: DesignSkill["name"]): string {
  const command = "npx shipbits skills"
  return name ? `${command} ${name}` : command
}

export const skillKickoff =
  "Use $better-interface, $better-animations and $better-interactions. Read the project’s UI conventions first. For the feature I request, identify the main decision, choose what should move and explain how people recover from errors. Check keyboard, touch and reduced motion. Keep changes scoped to that feature."
