import interfaceNotes from "../skills/better-interface/references/principles.json" with { type: "json" }
import animationNotes from "../skills/better-animations/references/principles.json" with { type: "json" }
import interactionNotes from "../skills/better-interactions/references/principles.json" with { type: "json" }

export const skillPackageFiles = [
  "SKILL.md",
  "LICENSE",
  "agents/openai.yaml",
  "references/principles.json",
] as const

export const designSkills = [
  {
    name: "better-interface",
    title: "Better Interface",
    principles: Object.values(interfaceNotes),
    summary:
      "Make choices easy to read, from the first glance to the smallest screen.",
    prompt:
      "Use $better-interface to simplify this pricing card. Make it clear how much I’ll pay today.",
    decision:
      "Keep the yearly total beside the monthly equivalent. Give the upgrade action priority while keeping the free option easy to find.",
  },
  {
    name: "better-animations",
    title: "Better Animations",
    principles: Object.values(animationNotes),
    summary:
      "Tune timing, weight and direction so people can follow each change.",
    prompt:
      "Use $better-animations to improve this accordion when someone changes their mind mid-click.",
    decision:
      "Reverse from the panel’s current height and cancel the old exit. With reduced motion, go straight to the requested state.",
  },
  {
    name: "better-interactions",
    title: "Better Interactions",
    principles: Object.values(interactionNotes),
    summary:
      "Make actions easy to reach and give people a way back when things go wrong.",
    prompt:
      "Use $better-interactions to improve this invite form when the first attempt fails.",
    decision:
      "Keep the email and role, explain the correction beside the field and confirm the invite only when the server accepts it.",
  },
] as const

export type DesignSkill = (typeof designSkills)[number]
