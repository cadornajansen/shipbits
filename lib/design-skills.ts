import interfaceNotes from "../skills/better-interface/references/principles.json" with { type: "json" }
import animationNotes from "../skills/better-animations/references/principles.json" with { type: "json" }
import interactionNotes from "../skills/better-interactions/references/principles.json" with { type: "json" }

export const skillModes = ["Build", "Refine", "Review"] as const

export const skillPackageFiles = [
  "SKILL.md",
  "LICENSE",
  "agents/openai.yaml",
  "references/principles.json",
  ...skillModes.map((mode) => `references/${mode.toLowerCase()}.md`),
] as const

export const designSkills = [
  {
    name: "better-interface",
    title: "Better Interface",
    principles: Object.values(interfaceNotes),
    summary:
      "Shape typography, spacing and hierarchy around your brand and content.",
    examples: {
      Build: {
        prompt:
          "Use $better-interface to build a journal homepage around our latest issue. Follow its print design.",
        decision:
          "Carry the cover’s type and margins into the lead story. Keep the issue title and reading link together.",
        check: "At phone width, can you identify the issue and open the story?",
      },
      Refine: {
        prompt:
          "Use $better-interface to simplify this pricing card. Make it clear how much I’ll pay today.",
        decision:
          "Keep the yearly charge beside the monthly equivalent. Reserve space for the longest price.",
        check:
          "Switch billing periods. Can you see the full charge without the button moving?",
      },
      Review: {
        prompt:
          "Use $better-interface to review my sales dashboard for clutter. List the biggest issues without editing.",
        decision:
          "Look for repeated units, badges with no consequence and trends that compete with the main comparison.",
        check:
          "Can you compare two rows in grayscale and still spot an exception?",
      },
    },
  },
  {
    name: "better-animations",
    title: "Better Animations",
    principles: Object.values(animationNotes),
    summary:
      "Tune timing, weight and direction so each transition feels connected.",
    examples: {
      Build: {
        prompt:
          "Use $better-animations to animate a stack of cards that I can drag to reorder.",
        decision:
          "Keep the held card under the pointer. Let its neighbors slide aside and settle the card once on release.",
        check:
          "Reverse direction mid-drag. Does the card stay under your finger?",
      },
      Refine: {
        prompt:
          "Use $better-animations to fix this accordion when I change my mind halfway through a click.",
        decision:
          "Reverse from the panel’s visible height. Cancel the previous exit so it can’t hide the reopened panel.",
        check:
          "Tap three times quickly. Does the final state match the last tap?",
      },
      Review: {
        prompt:
          "Use $better-animations to review the transition from thumbnail to detail view. Flag any distortion.",
        decision:
          "Inspect the artwork halfway through expansion. Separate the frame’s changing shape from the image and controls.",
        check:
          "Does a circle stay round throughout? Can you close immediately?",
      },
    },
  },
  {
    name: "better-interactions",
    title: "Better Interactions",
    principles: Object.values(interactionNotes),
    summary:
      "Make controls easy to reach and help people recover when a step fails.",
    examples: {
      Build: {
        prompt:
          "Use $better-interactions to build a sortable list that also works without dragging.",
        decision:
          "Offer Move up and Move down on each row. Keep focus on the moved item and announce its new position.",
        check: "Can you move the last item to the top using only the keyboard?",
      },
      Refine: {
        prompt:
          "Use $better-interactions to improve this invite form when the request times out.",
        decision:
          "Keep the address and role. Check whether the invite went through before offering another send.",
        check:
          "Delay a successful response. Does the recipient get only one invite?",
      },
      Review: {
        prompt:
          "Use $better-interactions to audit keyboard focus in the role picker inside my dialog.",
        decision:
          "Trace which layer owns Escape and where focus lands after each dismissal.",
        check:
          "Does Escape close the picker first, then the dialog on the next press?",
      },
    },
  },
] as const

export type DesignSkill = (typeof designSkills)[number]
