export function paintPowerTrack(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  if (width <= 0 || height <= 0) return
  ctx.save()

  // Paint in track-relative coordinates so the broad reflections follow the pill.
  ctx.save()
  ctx.scale(width, height)
  const graphite = ctx.createLinearGradient(0.05, 0.12, 0.94, 0.95)
  graphite.addColorStop(0, "#626d7b")
  graphite.addColorStop(0.52, "#7e8995")
  graphite.addColorStop(1, "#626d79")
  ctx.fillStyle = graphite
  ctx.fillRect(0, 0, 1, 1)

  const pearl = ctx.createRadialGradient(0.17, 1.3, 0, 0.17, 1.3, 0.88)
  pearl.addColorStop(0, "rgba(251, 246, 218, 0.82)")
  pearl.addColorStop(0.52, "rgba(239, 234, 213, 0.23)")
  pearl.addColorStop(1, "rgba(239, 234, 213, 0)")
  ctx.fillStyle = pearl
  ctx.fillRect(0, 0, 1, 1)

  const overhead = ctx.createRadialGradient(0.83, -0.3, 0, 0.83, -0.3, 0.87)
  overhead.addColorStop(0, "rgba(249, 244, 234, 0.44)")
  overhead.addColorStop(1, "rgba(249, 244, 234, 0)")
  ctx.fillStyle = overhead
  ctx.fillRect(0, 0, 1, 1)
  ctx.restore()

  ctx.beginPath()
  ctx.roundRect(
    0.5,
    0.5,
    Math.max(0, width - 1),
    Math.max(0, height - 1),
    height / 2
  )
  ctx.lineWidth = 1
  ctx.strokeStyle = "rgba(255, 255, 255, 0.13)"
  ctx.stroke()

  const label = "slide to power off"
  const labelLeft = height * 1.05
  const labelRight = width - height * 0.23
  if (labelRight > labelLeft) {
    const font = (size: number): string => `600 ${size}px system-ui, sans-serif`
    const size = height * 0.285
    ctx.textAlign = "left"
    ctx.textBaseline = "alphabetic"
    ctx.font = font(size)
    const fit = Math.min(
      1,
      (labelRight - labelLeft) / ctx.measureText(label).width
    )
    ctx.font = font(size * fit)
    const metrics = ctx.measureText(label)
    const left = (labelLeft + labelRight - metrics.width) / 2
    const baseline =
      (height +
        metrics.actualBoundingBoxAscent -
        metrics.actualBoundingBoxDescent) /
      2
    const sheen = ctx.createLinearGradient(left, 0, left + metrics.width, 0)
    sheen.addColorStop(0, "#101419")
    sheen.addColorStop(0.16, "#171c21")
    sheen.addColorStop(0.31, "#eff0ef")
    sheen.addColorStop(0.46, "#ffffff")
    sheen.addColorStop(0.63, "#22282d")
    sheen.addColorStop(0.78, "#101419")
    ctx.fillStyle = sheen
    ctx.fillText(label, left, baseline)
  }
  ctx.restore()
}
