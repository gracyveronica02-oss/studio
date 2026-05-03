"use client"

import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { day: "Mon", good: 240, slouch: 120 },
  { day: "Tue", good: 300, slouch: 100 },
  { day: "Wed", good: 280, slouch: 150 },
  { day: "Thu", good: 320, slouch: 80 },
  { day: "Fri", good: 345, slouch: 85 },
]

const chartConfig = {
  good: {
    label: "Good Posture",
    color: "hsl(var(--primary))",
  },
  slouch: {
    label: "Slouching",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function PerformanceChart() {
  return (
    <Card className="border-none shadow-md overflow-hidden">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Weekly Performance</CardTitle>
        <CardDescription>Daily posture distribution in minutes</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="good" fill="var(--color-good)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="slouch" fill="var(--color-slouch)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}