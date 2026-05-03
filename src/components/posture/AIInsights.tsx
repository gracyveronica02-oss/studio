"use client"

import { useState } from "react"
import { Sparkles, Loader2, CheckCircle2, ListChecks } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { analyzePostureData, type AnalyzePostureDataOutput } from "@/ai/flows/ai-powered-posture-insights"
import { MOCK_POSTURE_DATA } from "@/app/lib/mock-data"

export function AIInsights() {
  const [isLoading, setIsLoading] = useState(false)
  const [insights, setInsights] = useState<AnalyzePostureDataOutput | null>(null)

  const handleGenerateInsights = async () => {
    setIsLoading(true)
    try {
      const result = await analyzePostureData({
        todayPostureData: MOCK_POSTURE_DATA.today,
        yesterdayPostureData: MOCK_POSTURE_DATA.yesterday,
        historicalPostureSummary: MOCK_POSTURE_DATA.historicalSummary,
        userGoals: MOCK_POSTURE_DATA.userGoals,
      })
      setInsights(result)
    } catch (error) {
      console.error("Failed to fetch insights:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-none shadow-lg overflow-hidden h-full">
      <CardHeader className="bg-primary/5 pb-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-primary">
              <Sparkles className="w-5 h-5" />
              AI Coach Insights
            </CardTitle>
            <CardDescription>
              Personalized analysis of your daily habits
            </CardDescription>
          </div>
          <Button 
            onClick={handleGenerateInsights} 
            disabled={isLoading}
            variant="default"
            className="bg-primary hover:bg-primary/90 text-white shadow-sm"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Sparkles className="w-4 h-4 mr-2" />
            )}
            Refresh Analysis
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        {!insights ? (
          <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <ListChecks className="w-8 h-8" />
            </div>
            <p className="max-w-[250px]">Click the button above to generate your posture insights.</p>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
              <p className="text-sm font-medium leading-relaxed italic text-foreground/90">
                "{insights.overallInsight}"
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold flex items-center gap-2 uppercase tracking-wider text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  Smart Suggestions
                </h4>
                <ul className="space-y-2">
                  {insights.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="text-sm flex gap-2 p-2 rounded hover:bg-muted/50 transition-colors">
                      <span className="text-accent font-bold">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold flex items-center gap-2 uppercase tracking-wider text-muted-foreground">
                  <ListChecks className="w-4 h-4 text-primary" />
                  Action Reminders
                </h4>
                <ul className="space-y-2">
                  {insights.reminders.map((reminder, idx) => (
                    <li key={idx} className="text-sm flex gap-2 p-2 rounded hover:bg-muted/50 transition-colors">
                      <span className="text-primary font-bold">•</span>
                      {reminder}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}