"use client"

import type { ComponentType, ReactElement } from "react"
import dynamic from "next/dynamic"
import type { CollectionId } from "@/lib/collection-additions"

const GraphiteCollection = dynamic(() =>
  import("@/components/graphite/use-card-dialog").then(
    (module) => module.GraphiteSiteCollection
  )
)
const ActivityCapsuleExample = dynamic(() =>
  import("./activity").then((module) => module.ActivityCapsuleExample)
)
const AgentCompanionsExample = dynamic(() =>
  import("./agent-media").then((module) => module.AgentCompanionsExample)
)
const ShipbitsAgentExample = dynamic(() =>
  import("./agent-media").then((module) => module.ShipbitsAgentExample)
)
const VoiceCapsuleExample = dynamic(() =>
  import("./agent-media").then((module) => module.VoiceCapsuleExample)
)
const ImageGenerationRevealExample = dynamic(() =>
  import("./agent-media").then((module) => module.ImageGenerationRevealExample)
)
const ImageComparisonExample = dynamic(() =>
  import("./agent-media").then((module) => module.ImageComparisonExample)
)
const MorphingActionMenuExample = dynamic(() =>
  import("./overlays").then((module) => module.MorphingActionMenuExample)
)
const CommandPaletteExample = dynamic(() =>
  import("./overlays").then((module) => module.CommandPaletteExample)
)
const NotificationStackExample = dynamic(() =>
  import("./overlays").then((module) => module.NotificationStackExample)
)
const ContextualInspectorExample = dynamic(() =>
  import("./overlays").then((module) => module.ContextualInspectorExample)
)
const PresenceGroupExample = dynamic(() =>
  import("./overlays").then((module) => module.PresenceGroupExample)
)
const PrecisionDialExample = dynamic(() =>
  import("./precision").then((module) => module.PrecisionDialExample)
)
const ContextToolbarExample = dynamic(() =>
  import("./precision").then((module) => module.ContextToolbarExample)
)
const FileIntakeExample = dynamic(() =>
  import("./precision").then((module) => module.FileIntakeExample)
)
const PrecisionCounterExample = dynamic(() =>
  import("./precision").then((module) => module.PrecisionCounterExample)
)
const HoldToConfirmExample = dynamic(() =>
  import("./precision").then((module) => module.HoldToConfirmExample)
)

const examples: Record<CollectionId, ComponentType> = {
  "agent-companions": AgentCompanionsExample,
  "shipbits-agent": ShipbitsAgentExample,
  "activity-capsule": ActivityCapsuleExample,
  "morphing-action-menu": MorphingActionMenuExample,
  "image-generation-reveal": ImageGenerationRevealExample,
  "command-palette": CommandPaletteExample,
  "voice-capsule": VoiceCapsuleExample,
  "precision-dial": PrecisionDialExample,
  "context-toolbar": ContextToolbarExample,
  "file-intake": FileIntakeExample,
  "notification-stack": NotificationStackExample,
  "contextual-inspector": ContextualInspectorExample,
  "presence-group": PresenceGroupExample,
  "precision-counter": PrecisionCounterExample,
  "image-comparison": ImageComparisonExample,
  "hold-to-confirm": HoldToConfirmExample,
  graphite: GraphiteCollection,
}

export function CollectionExample({ id }: { id: CollectionId }): ReactElement {
  const Example = examples[id]
  return (
    <div
      data-collection-example={id}
      className={
        id === "agent-companions" ||
        id === "shipbits-agent" ||
        id === "graphite"
          ? "min-w-0 text-foreground"
          : id === "morphing-action-menu"
            ? "flex min-h-[380px] min-w-0 items-center justify-center rounded-[20px] bg-[#171717] px-4 py-8 text-foreground shadow-[inset_0_0_0_1px_rgb(255_255_255/.05)] sm:px-8"
            : "flex min-h-[440px] min-w-0 items-center justify-center rounded-[20px] bg-[#171717] px-4 py-10 text-foreground sm:px-8"
      }
    >
      <Example />
    </div>
  )
}
