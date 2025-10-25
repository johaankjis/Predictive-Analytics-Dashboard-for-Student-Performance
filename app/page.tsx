import { DashboardHeader } from "@/components/dashboard-header"
import { StatCard } from "@/components/stat-card"
import { StudentsTable } from "@/components/students-table"
import { PerformanceChart } from "@/components/performance-chart"
import { DepartmentKPIs } from "@/components/department-kpis"
import { mockStudents, mockDepartmentKPIs, mockPerformanceTrends } from "@/lib/mock-data"
import { Users, TrendingUp, AlertTriangle, Award } from "lucide-react"

export default function DashboardPage() {
  const totalStudents = mockStudents.length
  const averageGpa = mockStudents.reduce((sum, s) => sum + s.gpa, 0) / totalStudents
  const highRiskCount = mockStudents.filter((s) => s.riskScore === "High").length
  const averageAttendance = mockStudents.reduce((sum, s) => sum + s.attendanceRate, 0) / totalStudents

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Students"
            value={totalStudents}
            subtitle="Active enrollment"
            icon={Users}
            trend={{ value: 5, isPositive: true }}
          />
          <StatCard
            title="Average GPA"
            value={averageGpa.toFixed(2)}
            subtitle="Across all departments"
            icon={Award}
            trend={{ value: 3, isPositive: true }}
            variant="success"
          />
          <StatCard
            title="High Risk Students"
            value={highRiskCount}
            subtitle="Require intervention"
            icon={AlertTriangle}
            trend={{ value: 12, isPositive: false }}
            variant="danger"
          />
          <StatCard
            title="Avg Attendance"
            value={`${averageAttendance.toFixed(0)}%`}
            subtitle="Overall attendance rate"
            icon={TrendingUp}
            trend={{ value: 2, isPositive: true }}
          />
        </div>

        {/* Charts and Department KPIs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PerformanceChart data={mockPerformanceTrends} />
          </div>
          <div>
            <DepartmentKPIs departments={mockDepartmentKPIs} />
          </div>
        </div>

        {/* Students Table */}
        <StudentsTable students={mockStudents} />
      </main>
    </div>
  )
}
