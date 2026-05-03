"use client"

import { useState, useEffect } from "react"
import { Timer, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function StreakTimer() {
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev === 59) {
          setMinutes((m) => m + 1)
          return 0
        }
        return prev + 1
      })
    }, 1000)

    // Initial random start value to make it look active
    setMinutes(18)
    setSeconds(42)

    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="relative overflow-hidden border-none shadow-lg bg-white/50 backdrop-blur-sm">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Timer className="w-24 h-24 text-primary" />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-accent" />
          Current Focus Streak
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col">
          <span className="text-5xl font-bold font-headline tabular-nums text-primary">
            {minutes}<span className="text-2xl font-normal text-muted-foreground ml-1">m</span> {seconds.toString().padStart(2, '0')}<span className="text-2xl font-normal text-muted-foreground ml-1">s</span>
          </span>
          <p className="text-sm text-muted-foreground mt-2">
            Maintaining perfect posture. Keep it up!
          </p>
        </div>
      </CardContent>
      <div className="h-1 bg-accent/20 w-full overflow-hidden">
        <div 
          className="h-full bg-accent transition-all duration-1000 ease-linear"
          style={{ width: `${(seconds / 60) * 100}%` }}
        />
      </div>
    </Card>
  )
}