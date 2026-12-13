"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, type ReactElement } from "react"
import { ChevronDown, Coffee, Menu } from "lucide-react"
import { GlassLayer } from "@/components/liquid-glass/glass-layer"
import { SiteBrand } from "@/components/site/site-brand"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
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
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button, buttonVariants } from "@/components/ui/button"
import { primaryLinks, resourceLinks } from "@/lib/browse-navigation"
import { cn } from "@/lib/utils"
import { site } from "@/lib/site"

const navStyle =
  "inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-[13px] font-medium text-[#aaa] hover:bg-white/[.05] hover:text-white focus-visible:outline-2 motion-safe:transition-colors"
const activeStyle = "bg-[#202020] text-white hover:bg-[#262626]"

export function SiteHeader(): ReactElement {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  function current(href: string): "page" | "location" | undefined {
    if (pathname === href) return "page"
    if (pathname.startsWith(href + "/")) return "location"
  }
  const onResource = resourceLinks.some(({ href }) => current(href))

  function links(mobile: boolean): ReactElement[] {
    return primaryLinks.map(({ href, title }) => {
      const active = current(href)
      return (
        <Link
          key={href}
          href={href}
          aria-current={active}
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
                  "group cursor-pointer data-popup-open:bg-white/[.075]",
                  onResource && activeStyle
                )}
              >
                Resources
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className="group-data-popup-open:rotate-180 motion-safe:transition-transform"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="min-w-44 rounded-2xl bg-[#202020] p-1.5 text-[#ddd] motion-reduce:animate-none!"
                sideOffset={7}
              >
                <DropdownMenuGroup>
                  {resourceLinks.map(({ title, href }) => (
                    <DropdownMenuItem
                      key={href}
                      render={<Link href={href} aria-current={current(href)} />}
                      className="h-10 cursor-pointer rounded-[10px] px-3 text-[13px] aria-[current]:text-white data-highlighted:bg-white/10 data-highlighted:text-white"
                    >
                      {title}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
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
                <Accordion defaultValue={onResource ? ["resources"] : []}>
                  <AccordionItem value="resources">
                    <AccordionTrigger
                      className={cn(
                        navStyle,
                        "h-10 cursor-pointer border-0 py-0 text-base hover:no-underline motion-reduce:transition-none"
                      )}
                    >
                      Resources
                    </AccordionTrigger>
                    <AccordionContent className="mt-1 ml-3 grid gap-1 border-l border-white/10 pb-0 pl-2 [&_a]:no-underline">
                      {resourceLinks.map(({ title, href }) => (
                        <Link
                          key={href}
                          href={href}
                          aria-current={current(href)}
                          onClick={() => setOpen(false)}
                          className={cn(
                            navStyle,
                            "h-10 text-sm",
                            current(href) && activeStyle
                          )}
                        >
                          {title}
                        </Link>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  )
}
