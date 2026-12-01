import {
  Bell,
  Command,
  FileUp,
  Gauge,
  GripVertical,
  Image as ImageIcon,
  Info,
  Layers,
  LayoutGrid,
  Mic,
  MoreHorizontal,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  type LucideIcon,
} from "lucide-react"
import type { ReactElement } from "react"
import type { CollectionId } from "@/lib/collection-additions"
import { ShipbitsAgent } from "@/components/ui/shipbits-agent"
import Image from "next/image"

const glyphs: Record<
  Exclude<CollectionId, "agent-companions" | "shipbits-agent">,
  LucideIcon
> = {
  "activity-capsule": Layers,
  "morphing-action-menu": MoreHorizontal,
  "image-generation-reveal": ImageIcon,
  "command-palette": Command,
  "voice-capsule": Mic,
  "precision-dial": Gauge,
  "context-toolbar": SlidersHorizontal,
  "file-intake": FileUp,
  "notification-stack": Bell,
  "contextual-inspector": Info,
  "presence-group": Users,
  "precision-counter": Gauge,
  "image-comparison": GripVertical,
  "hold-to-confirm": ShieldCheck,
  graphite: LayoutGrid,
}
export function CollectionGlyph({ id }: { id: CollectionId }): ReactElement {
  if (id === "shipbits-agent") {
    return <ShipbitsAgent animated={false} decorative className="size-[62%]" />
  }
  if (id === "agent-companions") {
    return (
      <Image
        src="/icons/mono/agents.svg"
        alt=""
        width={24}
        height={24}
        className="size-[75%]"
      />
    )
  }
  const Icon = glyphs[id]
  return <Icon className="size-[55%] text-[#c4c4c4]" strokeWidth={1.4} />
}
