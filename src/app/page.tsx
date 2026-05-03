
"use client"

import { useState } from "react"
import { UserCircle, Settings, HelpCircle, Bell, LayoutDashboard, Plus, Info, Shield, LogOut } from "lucide-react"
import { StreakTimer } from "@/components/posture/StreakTimer"
import { DailySummary } from "@/components/posture/DailySummary"
import { PerformanceChart } from "@/components/posture/PerformanceChart"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

type Tab = "Dashboard" | "Reminders" | "Settings" | "Support"

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("Dashboard")

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <StreakTimer />
              </div>
              <div className="lg:col-span-2">
                <DailySummary />
              </div>
            </div>
            <Separator className="opacity-50" />
            <div className="grid grid-cols-1 gap-8">
              <PerformanceChart />
            </div>
          </div>
        )
      case "Reminders":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold tracking-tight">Active Reminders</h2>
              <Button size="sm" className="gap-2">
                <Plus className="w-4 h-4" /> Add Reminder
              </Button>
            </div>
            <div className="grid gap-4">
              {[
                { time: "Every 30 mins", label: "Stretch Shoulders", active: true },
                { time: "Every 1 hour", label: "Eye Rest", active: true },
                { time: "9:00 AM", label: "Morning Alignment", active: false },
              ].map((reminder, i) => (
                <Card key={i} className="border-none shadow-sm">
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Bell className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold">{reminder.label}</p>
                        <p className="text-sm text-muted-foreground">{reminder.time}</p>
                      </div>
                    </div>
                    <Switch checked={reminder.active} />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )
      case "Settings":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
            <h2 className="text-2xl font-bold tracking-tight">Account Settings</h2>
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Profile Information</CardTitle>
                <CardDescription>Update your personal details and preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    <UserCircle className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <Button variant="outline" size="sm">Change Avatar</Button>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="name">Display Name</Label>
                  <p className="text-sm font-medium p-2 bg-muted rounded-md">Alex Johnson</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Privacy & Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case "Support":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
            <h2 className="text-2xl font-bold tracking-tight">Help & Support</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-none shadow-sm cursor-pointer hover:bg-muted/50 transition-colors">
                <CardHeader>
                  <Info className="w-8 h-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Documentation</CardTitle>
                  <CardDescription>Learn how to get the most out of our posture tracking tools.</CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-none shadow-sm cursor-pointer hover:bg-muted/50 transition-colors">
                <CardHeader>
                  <Shield className="w-8 h-8 text-accent mb-2" />
                  <CardTitle className="text-lg">Privacy Policy</CardTitle>
                  <CardDescription>Understand how we protect and handle your health data.</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        )
    }
  }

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
          <NavItem 
            icon={<LayoutDashboard className="w-4 h-4" />} 
            label="Dashboard" 
            active={activeTab === "Dashboard"} 
            onClick={() => setActiveTab("Dashboard")}
          />
          <NavItem 
            icon={<Bell className="w-4 h-4" />} 
            label="Reminders" 
            active={activeTab === "Reminders"} 
            onClick={() => setActiveTab("Reminders")}
          />
          <NavItem 
            icon={<Settings className="w-4 h-4" />} 
            label="Settings" 
            active={activeTab === "Settings"} 
            onClick={() => setActiveTab("Settings")}
          />
          <NavItem 
            icon={<HelpCircle className="w-4 h-4" />} 
            label="Support" 
            active={activeTab === "Support"} 
            onClick={() => setActiveTab("Support")}
          />
        </nav>

        <div className="mt-auto pt-6 border-t">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <UserCircle className="w-8 h-8 text-muted-foreground" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold">Alex Johnson</span>
                <span className="text-xs text-muted-foreground">Pro Member</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">{activeTab}</h1>
            <p className="text-muted-foreground mt-1">
              {activeTab === "Dashboard" ? "Monitor and improve your spinal health with real-time feedback." : 
               activeTab === "Reminders" ? "Set notifications to keep your back straight throughout the day." :
               activeTab === "Settings" ? "Manage your profile and application preferences." :
               "Get help and learn more about Posture Insights."}
            </p>
          </div>
          <div className="text-sm font-medium px-4 py-2 bg-card rounded-full border shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Live Monitoring Active
          </div>
        </header>

        {renderContent()}

        <footer className="mt-16 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Posture Insights. Stay upright, stay healthy.</p>
        </footer>
      </main>
    </div>
  )
}

function NavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group w-full text-left ${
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
