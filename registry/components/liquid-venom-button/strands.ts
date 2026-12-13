export type Point = { x: number; y: number }

// The 240 × 72 capsule has two straight edges joined by semicircles.
const radius = 36
const straight = 168
const half = straight + Math.PI * radius
const { sin, cos, PI } = Math

export function nearestRim({ x, y }: Point): {
  along: number
  distance: number
} {
  const dx = x - Math.max(radius, Math.min(240 - radius, x))
  const dy = y - radius
  const distance = Math.hypot(dx, dy) - radius
  let along = dy < 0 ? x - radius : half + 240 - radius - x
  if (dx > 0) along = straight + radius * (Math.atan2(dy, dx) + PI / 2)
  if (dx < 0) along = half + straight + radius * (Math.atan2(-dy, -dx) + PI / 2)
  return { along, distance }
}

function rim(along: number): Point {
  const s = ((along % (2 * half)) + 2 * half) % (2 * half)
  const local = s % half
  const angle = Math.max(0, local - straight) / radius
  const x = radius + Math.min(straight, local) + radius * sin(angle)
  const y = radius - radius * cos(angle)
  return s < half ? { x, y } : { x: 240 - x, y: 72 - y }
}

function xy(x: number, y: number): string {
  return x.toFixed(2) + " " + y.toFixed(2)
}

type Ink = { body: string; fibers: string }
type StrandFrame = (
  time: number,
  delta: number,
  pointer: Point | null,
  reach: number
) => Ink

// A soft spring in the middle of each thread keeps moving after the hand
// changes direction. The two endpoints stay pinned to the rim and fingertip.
function sway(
  value: Point,
  velocity: Point,
  target: Point,
  rate: number,
  dt: number
): void {
  const steps = Math.max(1, Math.ceil(dt * 90))
  for (let step = 0; step < steps; step++) {
    const h = dt / steps
    const friction = Math.exp(-1.22 * rate * h)
    velocity.x =
      (velocity.x + (target.x - value.x) * rate * rate * h) * friction
    velocity.y =
      (velocity.y + (target.y - value.y) * rate * rate * h) * friction
    value.x += velocity.x * h
    value.y += velocity.y * h
  }
}

function thread(
  ink: Ink,
  start: number,
  end: Point,
  width: number,
  bow: number,
  curl: number,
  phase: number
): void {
  const root = rim(start)
  const dx = end.x - root.x
  const dy = end.y - root.y
  const length = Math.hypot(dx, dy)
  if (length < 1) return
  const base = Math.min(length * 0.33, 1.6 + width * 4)
  const w = Math.min(width, length * 0.085)
  const pt = (t: number, side: number): string =>
    xy(
      root.x + dx * t - (dy * side) / length,
      root.y + dy * t + (dx * side) / length
    )
  const left = rim(start - base)
  const right = rim(start + base)
  const samples = Math.max(8, Math.min(36, Math.ceil(length / 3)))
  let outer = `M${xy(left.x, left.y)}Q${pt(0.01, -w)} `
  let inner = `Q${pt(0.01, w)} ${xy(right.x, right.y)}Z`
  const flex = Math.min(1, length / 60)
  for (let i = 1; i < samples; i++) {
    const t = i / samples
    const arc = sin(PI * t)
    const ripple = sin(12 * t - phase) + 0.18 * sin(37 * t + phase)
    const center = arc * (bow + curl * cos(PI * t) + flex * 0.95 * ripple)
    const radius =
      w * (0.96 - 0.46 * arc + 0.12 * ripple + 0.09 * cos(43 * t - phase))
    outer += (i === 1 ? "" : "L") + pt(t, center - radius)
    inner = "L" + pt(t, center + radius) + inner
    // A fine, interrupted fiber peels off the heavier threads.
    if (width > 0.65 && length > 20) {
      ink.fibers +=
        (i === 1 ? "M" : "L") + pt(t, center - 1.6 * radius - 1.4 * ripple)
    }
  }
  ink.body +=
    outer + `L${pt(1, -w)}Q${pt(1 + (w * 1.8) / length, 0)} ${pt(1, w)}` + inner
}

export function createStrands(count: number): StrandFrame {
  const strands = Array.from({ length: count }, (_, i) => ({
    phase: i * 2.4,
    // Most of the ink gathers in a narrow bundle. A few ends break free.
    spread: i === 1 ? 82 : sin(i * 17.8) * (i % 5 === 2 ? 32 : 14),
    loose: i % 5 === 1,
    width: i === 0 ? 2.08 : i % 5 === 1 ? 1.37 : 0.43 + 0.62 * cos(i * 8) ** 4,
    limit: 0.8 + 0.2 * cos(i * 4.7) ** 2,
    attached: false,
    extension: 0,
    speed: 0,
    along: 0,
    tip: { x: 0, y: 0 },
    trail: { x: 0, y: 0 },
    velocity: { x: 0, y: 0 },
  }))
  return (time, delta, pointer, reach) => {
    const contact = pointer && nearestRim(pointer)
    const ink: Ink = { body: "", fibers: "" }
    // The root resists being pulled around the end of the capsule.
    const anchor =
      pointer &&
      nearestRim({
        x: 120 + (pointer.x - 120) * 0.68,
        y: pointer.y,
      })
    for (const strand of strands) {
      const { phase, tip, trail, velocity } = strand
      const limit = reach * strand.limit * (strand.attached ? 1 : 0.72)
      strand.attached = !!contact && contact.distance <= limit
      if (!strand.attached && !strand.extension) continue
      const t = time * (3.15 + 0.85 * cos(phase)) + phase
      const slip = strand.loose ? 0.61 + 0.21 * sin(t) : 0
      const goal = strand.attached ? 1 - slip : 0
      if (strand.attached && pointer && anchor) {
        const target =
          anchor.along + strand.spread + 7 * sin(time * 2.5 + phase)
        // Follow the shorter arc across the seam at the top-left corner.
        const arc = ((target - strand.along + 3 * half) % (2 * half)) - half
        strand.along =
          strand.extension === 0
            ? target
            : (strand.along + arc * (1 - Math.exp(-delta * 12)) + 2 * half) %
              (2 * half)
        tip.x = pointer.x + 9 * sin(phase)
        tip.y = pointer.y + 9 + 8 * cos(phase)
        if (!strand.extension) {
          Object.assign(trail, tip)
          velocity.x = velocity.y = 0
        }
      }
      sway(trail, velocity, tip, 14 + 6 * cos(phase), delta)
      const spring = (strand.attached ? 25 : 52) + 6 * sin(phase)
      const offset = strand.extension - goal
      const slope = strand.speed + spring * offset
      const decay = Math.exp(-spring * delta)
      strand.extension = goal + (offset + slope * delta) * decay
      strand.speed = (strand.speed - slope * spring * delta) * decay
      if (!goal && strand.extension < 0.01) {
        strand.extension = strand.speed = 0
        continue
      }
      const root = rim(strand.along)
      const dx = tip.x - root.x
      const dy = tip.y - root.y
      const length = Math.max(1, Math.hypot(dx, dy))
      const lag = ((trail.y - tip.y) * dx - (trail.x - tip.x) * dy) / length
      const flex = Math.min(1, (length * strand.extension) / 72)
      const end = {
        x: root.x + dx * strand.extension,
        y: root.y + dy * strand.extension,
      }
      const bend =
        flex * (8 * sin(t) + 5 * cos(t * 0.71) + 26 * Math.tanh(lag / 58))
      const curl = flex * (6 * cos(t + phase) + 3 * sin(t * 1.6))
      thread(ink, strand.along, end, strand.width, bend, curl, t)
      // The longest loose strand leaves a shorter, curling end on the thumb.
      if (
        strand === strands[1] &&
        contact &&
        pointer &&
        goal &&
        contact.distance > 0
      ) {
        const pull = Math.min(1, contact.distance / 65, strand.extension * 3)
        const x = pointer.x - 18
        const y = pointer.y + 23
        const a = x - pull * (dx * 0.23 + 5 * sin(t))
        const b = y - pull * (dy * 0.26 + 6 * cos(t))
        const mid = xy(x + (a - x) * 0.4 + curl, y + (b - y) * 0.69)
        ink.body += `M${xy(x - pull, y)}Q${mid} ${xy(a - pull, b)}q0 -1.5 ${2 * pull} 0Q${mid} ${xy(x + pull, y)}Z`
      }
      if (strand.width > 1.4 && length > 12) {
        for (const side of [-1, 1]) {
          thread(
            ink,
            strand.along + side * 4,
            end,
            0.3,
            bend + side * 3 * flex,
            curl - side * 5 * flex,
            t + side
          )
        }
      }
    }
    return ink
  }
}
