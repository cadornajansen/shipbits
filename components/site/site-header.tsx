"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, type ReactElement } from "react"
import { ChevronDown, Coffee, Menu } from "lucide-react"
import { GlassLayer } from "@/components/liquid-glass/glass-layer"
import { SiteBrand } from "@/components/site/site-brand"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button, buttonVariants } from "@/components/ui/button"
import { primaryLinks } from "@/lib/browse-navigation"
import { cn } from "@/lib/utils"
import { site } from "@/lib/site"

const upcoming = ["Blog", "Changelog"] as const
const navStyle =
  "inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-[13px] font-medium text-[#aaa] hover:bg-white/[.05] hover:text-white focus-visible:outline-2 motion-safe:transition-colors"
const activeStyle = "bg-[#202020] text-white hover:bg-[#262626]"

export function SiteHeader(): ReactElement {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  function links(mobile: boolean): ReactElement[] {
    return primaryLinks.map(({ href, title }) => {
      const active = pathname === href || pathname.startsWith(href + "/")
      return (
        <Link
          key={href}
          href={href}
          aria-current={
            active ? (pathname === href ? "page" : "location") : undefined
          }
          onClick={mobile ? () => setOpen(false) : undefined}
          className={cn(
            navStyle,
            mobile && "h-10 text-base",
            active && activeStyle
          )}
        >
          {title}
          {href === "/library" && (
            <Badge
              aria-hidden="true"
              className="ml-0.5 h-[18px] rounded-full border-blue-400/25 bg-blue-500/15 px-1.5 py-0 text-[11px] leading-none text-blue-300"
            >
              New
            </Badge>
          )}
        </Link>
      )
    })
  }
  return (
    <header className="relative z-40 w-full">
      <a
        href="#main-content"
        className="fixed -top-25 left-4 z-50 rounded-xl bg-[#282828] p-3 text-sm focus:top-3"
      >
        Skip to content
      </a>
      <div className="mx-auto flex min-h-[68px] w-full max-w-(--site-width) items-center justify-between gap-3 px-(--site-gutter)">
        <div className="flex items-center gap-5 xl:gap-9">
          <SiteBrand />
          <nav
            aria-label="Main"
            className="hidden items-center gap-0.5 min-[880px]:flex"
          >
            {links(false)}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  navStyle,
                  "cursor-pointer data-popup-open:bg-white/[.075]"
                )}
              >
                Resources <ChevronDown size={13} aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="min-w-48 rounded-xl bg-[#202020] p-1.5 text-[#ddd]"
                sideOffset={7}
              >
                {upcoming.map((title) => (
                  <DropdownMenuItem
                    disabled
                    key={title}
                    className="flex h-9 justify-between px-2"
                  >
                    {title}
                    <span className="text-[10px]">Upcoming</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <a
            data-glass-host=""
            href={site.coffeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              className:
                "relative isolate gap-2 bg-[#0a6cff] text-white shadow-[inset_0_1px_1px_#ffffff80,inset_0_0_0_1px_#ffffff35,0_2px_6px_#0003] transition-none hover:bg-[#0a6cff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-[370px]:size-9 max-[370px]:p-0",
            })}
          >
            <GlassLayer material="tinted" />
            <Coffee aria-hidden />
            <span className="max-[370px]:sr-only">Buy me a coffee</span>
          </a>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
              aria-label="Open navigation"
              render={<Button size="icon" className="min-[880px]:hidden" />}
            >
              <Menu size={16} />
            </DialogTrigger>
            <DialogContent className="max-h-[90dvh] overflow-y-auto bg-[#191919]">
              <DialogTitle>Navigation</DialogTitle>
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {links(true)}
                <details className="group/resources">
                  <summary
                    className={cn(
                      navStyle,
                      "flex h-10 cursor-pointer list-none justify-between text-base [&::-webkit-details-marker]:hidden"
                    )}
                  >
                    Resources{" "}
                    <ChevronDown
                      size={15}
                      className="group-open/resources:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="mt-1 ml-3 grid border-l border-white/10 pl-2">
                    {upcoming.map((title) => (
                      <span
                        key={title}
                        className="flex h-8 items-center justify-between px-3 text-[13px] text-[#888]"
                      >
                        {title}
                        <span className="text-[10px]">Upcoming</span>
                      </span>
                    ))}
                  </div>
                </details>
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  )
}
