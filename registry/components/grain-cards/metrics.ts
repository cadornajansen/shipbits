export type GrainMetric = {
  id: string
  label: string
  value: string
  unit: string
  status: string
  description: string
  tone: "ember" | "grove" | "iris"
}

export const defaultMetrics: readonly GrainMetric[] = [
  {
    id: "agents",
    label: "Active agents",
    value: "9",
    unit: "/ 12",
    status: "Stable",
    description: "3 agents ready for the next task",
    tone: "ember",
  },
  {
    id: "success",
    label: "Success rate",
    value: "98.9",
    unit: "%",
    status: "Optimal",
    description: "4,945 of 5,000 runs succeeded",
    tone: "grove",
  },
  {
    id: "latency",
    label: "Response time",
    value: "1.2",
    unit: "s",
    status: "Fast",
    description: "300 ms faster than yesterday",
    tone: "iris",
  },
]
