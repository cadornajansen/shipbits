"use client"

import { useEffect, useRef, type ReactElement } from "react"

const streaks = [
  {
    x: 36,
    width: 190,
    height: 215,
    color: "184 170 219",
    glow: 0.16,
    seconds: 6.4,
    nextX: 78,
  },
  {
    x: 45.4,
    width: 235,
    height: 185,
    color: "143 177 211",
    glow: 0.19,
    seconds: 5.8,
    nextX: 89,
  },
  {
    x: 63.1,
    width: 245,
    height: 245,
    color: "135 175 213",
    glow: 0.22,
    seconds: 7.2,
    nextX: 24,
  },
  {
    x: 68.3,
    width: 155,
    height: 145,
    color: "178 143 163",
    glow: 0.1,
    seconds: 6.7,
    nextX: 49,
  },
  {
    x: 73.6,
    width: 180,
    height: 170,
    color: "141 190 197",
    glow: 0.16,
    seconds: 6.1,
    nextX: 95,
  },
] as const

export function HeroAurora(): ReactElement {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const animations = Array.from(layer.children, (element, index) => {
      const { x, nextX, glow, seconds } = streaks[index]
      const origin = "translateX(0)"
      const destination = `translateX(${nextX - x}vw)`
      const animation = element.animate(
        [
          { offset: 0, opacity: glow * 0.75, transform: origin },
          { offset: 0.28, opacity: glow, transform: origin },
          // Move only during the dark interval so the eye sees a hop.
          { offset: 0.42, opacity: 0, transform: origin },
          { offset: 0.48, opacity: 0, transform: destination },
          { offset: 0.59, opacity: glow * 0.8, transform: destination },
          { offset: 0.67, opacity: glow * 0.42, transform: destination },
          { offset: 0.84, opacity: glow, transform: destination },
          { offset: 1, opacity: glow * 0.75, transform: destination },
        ],
        {
          duration: seconds * 1000,
          iterations: Infinity,
          direction: "alternate",
        }
      )
      animation.currentTime = (index + 1) * 1700
      animation.pause()
      return animation
    })

    let visible = false
    function updatePlayback(): void {
      for (const animation of animations) {
        if (reducedMotion.matches) animation.cancel()
        else if (visible && !document.hidden) animation.play()
        else animation.pause()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    })
    observer.observe(layer)
    document.addEventListener("visibilitychange", updatePlayback)
    reducedMotion.addEventListener("change", updatePlayback)
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener("change", updatePlayback)
      document.removeEventListener("visibilitychange", updatePlayback)
      animations.forEach((animation) => animation.cancel())
    }
  }, [])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[325px] overflow-hidden select-none max-sm:h-[250px]"
    >
      {streaks.map(({ x, width, height, color, glow }) => (
        <span
          key={x}
          className="absolute -top-4 origin-top -translate-x-1/2 blur-[9px]"
          style={{
            left: `${x}%`,
            width: `clamp(${width * 0.5625}px, ${width / 11.2}vw, ${width * 1.25}px)`,
            height: `min(${height * 1.25}px, ${height / 2.6}%)`,
            opacity: glow * 0.8,
            backgroundImage: [
              `radial-gradient(ellipse 24% 95% at 50% 0%, rgb(${color} / .60), rgb(${color} / .14) 48%, transparent 100%)`,
              `radial-gradient(ellipse 50% 70% at 50% 0%, rgb(${color} / .42), transparent 100%)`,
            ].join(", "),
          }}
        />
      ))}
    </div>
  )
}
