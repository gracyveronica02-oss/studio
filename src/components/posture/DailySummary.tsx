"use client"

import { Activity, Clock, AlertCircle, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MOCK_POSTURE_DATA } from "@/app/lib/mock-data"

export function DailySummary() {
  const { today, yesterday } = MOCK_POSTURE_DATA
  
  const totalToday = today.goodPostureDurationMinutes + today.slouchingDurationMinutes
  const goodRatioToday = (today.goodPostureDurationMinutes / totalToday) * 100
  
  const totalYesterday = yesterday.goodPostureDurationMinutes + yesterday.slouchingDurationMinutes
  const goodRatioYesterday = (yesterday.goodPostureDurationMinutes / totalYesterday) * 100
  
  const improvement = goodRatioToday - goodRatioYesterday
  const isPositive = improvement >= 0

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card className="border-none shadow-md">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Good Posture</CardTitle>
          <Clock className="w-4 h-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{Math.floor(today.goodPostureDurationMinutes / 60)}h {today.goodPostureDurationMinutes % 60}m</div>
          <p className="text-xs text-muted-foreground mt-1">
            Total for today
          </p>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Slouching Time</CardTitle>
          <AlertCircle className="w-4 h-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{Math.floor(today.slouchingDurationMinutes / 60)}h {today.slouchingDurationMinutes % 60}m</div>
          <p className="text-xs text-muted-foreground mt-1">
            Need more activity
          </p>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md bg-white">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Improvement</CardTitle>
          <Activity className="w-4 h-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold flex items-center gap-1 ${isPositive ? 'text-accent' : 'text-destructive'}`}>
            {isPositive ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
            {Math.abs(improvement).toFixed(1)}%
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            vs. yesterday
          </p>
        </CardContent>
      </Card>
    </div>
  )
}