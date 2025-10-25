import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DepartmentKPI } from "@/lib/mock-data"
import { Progress } from "@/components/ui/progress"

interface DepartmentKPIsProps {
  departments: DepartmentKPI[]
}

export function DepartmentKPIs({ departments }: DepartmentKPIsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Department Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {departments.map((dept) => (
            <div key={dept.department} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-card-foreground">{dept.department}</h3>
                <span className="text-sm text-muted-foreground">{dept.totalStudents} students</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Avg GPA</span>
                    <span className="text-sm font-medium">{dept.averageGpa.toFixed(2)}</span>
                  </div>
                  <Progress value={(dept.averageGpa / 4) * 100} className="h-2" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Pass Rate</span>
                    <span className="text-sm font-medium">{dept.passRate}%</span>
                  </div>
                  <Progress value={dept.passRate} className="h-2" />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success" />
                  <span className="text-xs text-muted-foreground">Low: {dept.lowRiskCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <span className="text-xs text-muted-foreground">Medium: {dept.mediumRiskCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-danger" />
                  <span className="text-xs text-muted-foreground">High: {dept.highRiskCount}</span>
                </div>
              </div>

              {dept !== departments[departments.length - 1] && <div className="border-b border-border mt-4" />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
