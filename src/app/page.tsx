import { UserCircle, Settings, HelpCircle, Bell, LayoutDashboard } from "lucide-react"
import { StreakTimer } from "@/components/posture/StreakTimer"
import { DailySummary } from "@/components/posture/DailySummary"
import { AIInsights } from "@/components/posture/AIInsights"
import { PerformanceChart } from "@/components/posture/PerformanceChart"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/ThemeToggle"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-card border-r border-border p-6 flex flex-col gap-8">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-primary">Posture</span>
          </div>
          <ThemeToggle />
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          <NavItem icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" active />
          <NavItem icon={<Bell className="w-4 h-4" />} label="Reminders" />
          <NavItem icon={<Settings className="w-4 h-4" />} label="Settings" />
          <NavItem icon={<HelpCircle className="w-4 h-4" />} label="Support" />
        </nav>

        <div className="mt-auto pt-6 border-t">
          <div className="flex items-center gap-3 px-2">
            <UserCircle className="w-8 h-8 text-muted-foreground" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Alex Johnson</span>
              <span className="text-xs text-muted-foreground">Pro Member</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Your Dashboard</h1>
            <p className="text-muted-foreground mt-1">Monitor and improve your spinal health with real-time feedback.</p>
          </div>
          <div className="text-sm font-medium px-4 py-2 bg-card rounded-full border shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Live Monitoring Active
          </div>
        </header>

        <div className="space-y-8">
          {/* Top Row: Streak & Small Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <StreakTimer />
            </div>
            <div className="lg:col-span-2">
              <DailySummary />
            </div>
          </div>

          <Separator className="opacity-50" />

          {/* Bottom Row: AI Insights & Detailed Charts */}
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
            <div className="xl:col-span-3">
              <AIInsights />
            </div>
            <div className="xl:col-span-2">
              <PerformanceChart />
            </div>
          </div>
        </div>

        <footer className="mt-16 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Posture Insights. Stay upright, stay healthy.</p>
        </footer>
      </main>
    </div>
  )
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button 
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
        active 
          ? 'bg-primary/10 text-primary shadow-sm dark:bg-primary/20' 
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
      }`}
    >
      <span className={`${active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'} transition-colors`}>
        {icon}
      </span>
      {label}
    </button>
  )
}
