import type { ComponentType } from "react"
import interfaceNotes from "@/skills/better-interface/references/principles.json"
import animationNotes from "@/skills/better-animations/references/principles.json"
import interactionNotes from "@/skills/better-interactions/references/principles.json"
import { RoleChoices } from "./role-choices"
import { OriginMenu } from "./origin-menu"
import { InviteForm } from "./invite-form"
import { Familiar, Disclosure, Priority, Reflow } from "./interface-demos"
import {
  RepeatKeys,
  Timing,
  Continuity,
  LiveValue,
  Choreography,
  Weight,
  Interrupt,
} from "./animation-demos"
import {
  StableTarget,
  Reachable,
  Boundaries,
  Acknowledge,
  Progress,
  Outcome,
} from "./interaction-demos"

const notes = { ...interfaceNotes, ...animationNotes, ...interactionNotes }
type Id = keyof typeof notes
type Demo = ComponentType<{ before: boolean; step: number; slow?: boolean }>

// Reading order and the space each demo needs at its largest state.
const previews = {
  recognition: [RoleChoices, 31],
  weight: [Weight, 28],
  boundaries: [Boundaries, 30],
  timing: [Timing, 32],
  disclosure: [Disclosure, 31],
  target: [StableTarget, 26],
  values: [LiveValue, 27],
  reachable: [Reachable, 30],
  origin: [OriginMenu, 28],
  priority: [Priority, 31],
  groups: [Choreography, 32],
  acknowledge: [Acknowledge, 26],
  continuity: [Continuity, 30],
  validation: [InviteForm, 32],
  repeat: [RepeatKeys, 31],
  progress: [Progress, 29],
  familiar: [Familiar, 30],
  interrupt: [Interrupt, 28],
  reflow: [Reflow, 30],
  outcome: [Outcome, 31],
} satisfies Record<Id, [Demo, number]>

const exercises = {
  familiar: {
    keywords:
      "jakob’s law jakobs law consistency conventions familiarity select dropdown",
    tryIt:
      "Change Mila’s access to Can edit. Which version makes it easier to find the setting before sharing?",
  },
  recognition: {
    keywords: "recognition over recall permissions labels icons invite tabs",
    tryIt:
      "Choose Admin, then switch to Editor. Which one can manage the team?",
  },
  disclosure: {
    keywords:
      "progressive disclosure chunking animation hicks law hick’s law miller’s law millers law memory overload storage meter",
    tryIt:
      "Expand Photos and free 3.1 GB. Can you see how much storage you’re using throughout the change?",
  },
  priority: {
    keywords:
      "von restorff effect distinctiveness visual hierarchy contrast price plan spacing",
    tryIt:
      "Switch from Monthly to Yearly. Find what you’ll pay, then choose whether to upgrade. Can you still spot the free option?",
  },
  reflow: {
    keywords:
      "reflow responsive zoom layout text overflow alignment search empty state aesthetic usability effect",
    tryIt:
      "Choose Narrow, search for “coast” and bookmark a result. Clear the search. Which parts of the layout stay in place?",
  },
  repeat: {
    keywords:
      "keyboard key presses frequent ui repetition search navigation avoid delay",
    tryIt:
      "Focus the track search and press Arrow Down several times quickly. Does the highlight follow each press?",
  },
  timing: {
    keywords:
      "ease in out easing curves custom bezier fast duration ease-out ease-in-out timing",
    tryIt:
      "Switch between Enter, Travel and Exit. Watch the dot halfway through each move. Which finishes softly?",
  },
  origin: {
    keywords:
      "origin awareness origin aware popover dropdown placement easing scale motion tooltip",
    tryIt:
      "Use the arrow button to flip the menu. Compare the edge nearest the button as the menu opens above it.",
  },
  continuity: {
    keywords:
      "shared element transition morph fluid continuity transform layout search",
    tryIt:
      "Open the city search, filter by name, then select a city or press Escape. Trace the magnifier as the picker closes.",
  },
  values: {
    keywords:
      "rolling numbers roll digits swap in place blur icons crossfade counter odometer",
    tryIt:
      "Increase 99 to 100, step back, then copy the width. Watch the position of the unit and the copy icon.",
  },
  groups: {
    keywords:
      "stagger staggering chain staggered choreography chunking animation delay notifications inbox",
    tryIt:
      "Switch from three messages to thirty. Try marking a later message as read right away. How long does the last row make you wait?",
  },
  weight: {
    keywords:
      "press scale buttons 0.97 shadow mid-air arc anticipation squash stretch exaggeration spring physical weight",
    tryIt:
      "Press and hold the ticket, then release. Watch its edge and the shadow underneath as it settles.",
  },
  interrupt: {
    keywords:
      "interruptible motion fix shaky animations jitter retarget accordion spring reverse",
    tryIt:
      "Open and close the tracking details twice in quick succession. Can the panel reverse while it’s still moving?",
  },
  target: {
    keywords:
      "fitts law fitts’s law fitts's law hover parent move child hit tap target size dock",
    tryIt:
      "Move slowly across the lower edge of the dock. Select an app, then reach its neighbor with the keyboard.",
  },
  reachable: {
    keywords:
      "keyboard tooltip timing no hover touch focus visible accessibility picker photo",
    tryIt:
      "Choose a date and add a print. Reopen the picker and press Escape. Can you tell which date still has focus?",
  },
  boundaries: {
    keywords:
      "rubber banding scroll snap drag cancel reorder tap resistance swipe gestures",
    tryIt:
      "Drag a destination past the edge, then release. Try moving it with the arrows and cancelling a drag with Escape.",
  },
  validation: {
    keywords:
      "inline validation email invite feedback input toast recovery shake form errors",
    tryIt:
      "Choose a role and submit the incomplete address. Add .co and try again. This example never sends an email.",
  },
  acknowledge: {
    keywords:
      "change blindness doherty threshold responsiveness instant local feedback optimistic pending status inp",
    tryIt:
      "Toggle the star and watch the count. When do you know the tap registered, and when did the save finish?",
  },
  progress: {
    keywords:
      "labor illusion labour illusion skeleton screens honest progress waiting goal gradient loading cancellation retry",
    tryIt:
      "Run each upload speed with Alpine.png. When the upload is interrupted, find the retry action. This is a local simulation.",
  },
  outcome: {
    keywords:
      "peak end peak-end rule outcome failure retry undo receipt confirmation transfer",
    tryIt:
      "Try both outcomes for the $64 transfer. After a failure, retry. No money moves in this example.",
  },
}

export const lessons = (Object.keys(previews) as Id[]).map((id) => {
  const [Demo, rows] = previews[id]
  const category =
    id in interfaceNotes
      ? "Interface"
      : id in animationNotes
        ? "Animations"
        : "Interactions"
  return { id, category, Demo, rows, ...notes[id], ...exercises[id] }
})

export type Lesson = (typeof lessons)[number]
