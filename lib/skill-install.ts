import type { DesignSkill } from "./design-skills.ts"

export function skillInstallCommand(name?: DesignSkill["name"]): string {
  const command = "npx shipbits skills"
  return name ? `${command} ${name}` : command
}

export const skillKickoff =
  "Check the brief and nearby screens first. Choose only what this task needs from $better-interface, $better-animations and $better-interactions. Match the brand and reuse existing controls. Build, refine or review as requested. Check the result on desktop and mobile, and tell me what you verified."
