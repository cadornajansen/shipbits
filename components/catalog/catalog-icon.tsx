import type { ReactElement } from "react"
import {
  Star,
  Search,
  PartyPopper,
  CloudUpload,
  Blinds,
  UserPlus,
  ListCollapse,
  Pipette,
  WholeWord,
  Blend,
  Bell,
  CalendarDays,
  Clock,
  PenLine,
  Ruler,
  Sparkles,
  TicketsPlane,
  CloudSun,
  Columns3,
  Cookie,
  CreditCard,
  HardDrive,
  GalleryHorizontalEnd,
  LayoutGrid,
  MapPinned,
  Plane,
  Pointer,
  Wallet,
} from "lucide-react"
import { EffectIcon } from "@/components/catalog/effect-icon"
import Image from "next/image"
import { ThinkingOrbThumbnail } from "@/components/catalog/thinking-orb-thumbnail"
import type { CatalogId } from "@/registry/catalog/catalog"
import { cn } from "@/lib/utils"

const icons = {
  "github-star": Star,
  "search-modal": Search,
  "confetti-burst": PartyPopper,
  "file-upload": CloudUpload,
  "goo-tabs": Blinds,
  "motion-form": UserPlus,
  "smooth-accordion": ListCollapse,
  "color-picker": Pipette,
  "word-roll": WholeWord,
  "goo-morph": Blend,
  "shimmer-cards": Sparkles,
  "rolling-ruler": Ruler,
  "signature-card": PenLine,
  "flight-tracker": Plane,
  "photo-calendar": CalendarDays,
  "metal-clock": Clock,
  "route-map": MapPinned,
  "boarding-pass": TicketsPlane,
  "mono-dock": GalleryHorizontalEnd,
  "glass-weather": CloudSun,
  wallet: Wallet,
  graphite: LayoutGrid,
  "liquid-venom-button": Pointer,
  "grain-cards": Columns3,
  "storage-meter": HardDrive,
  "pricing-card": CreditCard,
  "staggered-notifications": Bell,
  "cookie-crunch": Cookie,
}

export function CatalogIcon({
  id,
  className,
}: {
  id: CatalogId
  className?: string
}): ReactElement {
  if (id !== "glass" && id !== "distressed" && id !== "titanium") {
    const Icon =
      id === "thinking-orbs" || id === "mono-icons" ? null : icons[id]
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-[46px] shrink-0 items-center justify-center rounded-xl bg-[#222] shadow-(--site-ring)",
          className
        )}
      >
        {Icon ? (
          <Icon className="size-[55%] text-[#c4c4c4]" strokeWidth={1.4} />
        ) : id === "thinking-orbs" ? (
          <ThinkingOrbThumbnail className="size-[85%] text-white" />
        ) : (
          <Image
            src="/icons/mono/home.svg"
            width={24}
            height={24}
            alt=""
            className="size-[75%]"
          />
        )}
      </span>
    )
  }
  return (
    <EffectIcon
      effect={id}
      className={cn("size-[46px] shrink-0 rounded-xl", className)}
    />
  )
}
