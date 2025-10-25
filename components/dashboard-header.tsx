import { GraduationCap } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
            <GraduationCap className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-card-foreground">Student Performance Analytics</h1>
            <p className="text-sm text-muted-foreground">Predictive insights for academic success</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-sm font-medium text-card-foreground">Academic Year 2024-25</p>
            <p className="text-xs text-muted-foreground">Last updated: Oct 25, 2025</p>
          </div>
        </div>
      </div>
    </header>
  )
}
