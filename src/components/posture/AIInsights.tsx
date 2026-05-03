"use client"

import { useState } from "react"
import { Sparkles, Loader2, Zap, BrainCircuit, Terminal } from "lucide-react"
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
    <Card className="border-none shadow-xl overflow-hidden h-full bg-slate-950 text-slate-50">
      <CardHeader className="bg-slate-900/50 border-b border-slate-800 pb-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-accent">
              <Terminal className="w-5 h-5" />
              Grok Posture Insights
            </CardTitle>
            <CardDescription className="text-slate-400">
              Unfiltered, witty analysis of your spinal integrity
            </CardDescription>
          </div>
          <Button 
            onClick={handleGenerateInsights} 
            disabled={isLoading}
            variant="outline"
            className="border-accent/50 hover:bg-accent/10 text-accent"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Zap className="w-4 h-4 mr-2" />
            )}
            Grok It
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        {!insights ? (
          <div className="flex flex-col items-center justify-center py-12 text-center text-slate-500">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
              <BrainCircuit className="w-8 h-8 text-accent/50" />
            </div>
            <p className="max-w-[250px]">Click "Grok It" to unleash the AI's unfiltered take on your posture.</p>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <div className="p-5 rounded-xl bg-accent/5 border border-accent/20 relative">
              <div className="absolute -top-3 left-4 px-2 bg-slate-950 text-[10px] font-bold tracking-widest text-accent uppercase">
                The Verdict
              </div>
              <p className="text-sm font-medium leading-relaxed text-slate-200">
                "{insights.overallInsight}"
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <h4 className="text-xs font-black flex items-center gap-2 uppercase tracking-[0.2em] text-accent/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Sharp Suggestions
                </h4>
                <ul className="space-y-3">
                  {insights.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="text-sm flex gap-3 p-3 rounded-lg bg-slate-900/40 border border-slate-800/50 hover:border-accent/30 transition-all">
                      <span className="text-accent font-mono">{idx + 1}</span>
                      <span className="text-slate-300">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-black flex items-center gap-2 uppercase tracking-[0.2em] text-primary/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Reality Checks
                </h4>
                <ul className="space-y-3">
                  {insights.reminders.map((reminder, idx) => (
                    <li key={idx} className="text-sm flex gap-3 p-3 rounded-lg bg-slate-900/40 border border-slate-800/50 hover:border-primary/30 transition-all">
                      <span className="text-primary font-mono">{String.fromCharCode(65 + idx)}</span>
                      <span className="text-slate-300">{reminder}</span>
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
