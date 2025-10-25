import { notFound } from "next/navigation"
import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard-header"
import { RiskBadge } from "@/components/risk-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { getStudentById } from "@/lib/mock-data"
import { ArrowLeft, Mail, BookOpen, Calendar, TrendingUp, AlertTriangle } from "lucide-react"

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const student = getStudentById(Number.parseInt(id))

  if (!student) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="p-6 space-y-6">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        {/* Student Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-4">
                <div>
                  <h1 className="text-3xl font-bold text-card-foreground">{student.name}</h1>
                  <p className="text-lg text-muted-foreground mt-1">{student.major}</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{student.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-sm">{student.department}</span>
                  </div>
                </div>
              </div>

              <RiskBadge risk={student.riskScore} size="lg" />
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Current GPA</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-4xl font-bold text-card-foreground">{student.gpa.toFixed(2)}</p>
                <Progress value={(student.gpa / 4) * 100} className="h-2" />
                <p className="text-sm text-muted-foreground">Out of 4.0</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Predicted GPA</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-4xl font-bold text-card-foreground">{student.predictedGpa.toFixed(2)}</p>
                <div className="flex items-center gap-2">
                  <TrendingUp
                    className={`w-4 h-4 ${student.predictedGpa >= student.gpa ? "text-success" : "text-danger"}`}
                  />
                  <span
                    className={`text-sm font-medium ${student.predictedGpa >= student.gpa ? "text-success" : "text-danger"}`}
                  >
                    {student.predictedGpa >= student.gpa ? "+" : ""}
                    {(student.predictedGpa - student.gpa).toFixed(2)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">Projected end of term</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Engagement Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-4xl font-bold text-card-foreground">{student.engagementScore}</p>
                <Progress value={student.engagementScore} className="h-2" />
                <p className="text-sm text-muted-foreground">Out of 100</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Attendance & Participation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-card-foreground">Attendance Rate</span>
                  <span className="text-sm font-bold">{student.attendanceRate}%</span>
                </div>
                <Progress value={student.attendanceRate} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-card-foreground">Class Participation</span>
                  <span className="text-sm font-bold">{student.engagementScore}%</span>
                </div>
                <Progress value={student.engagementScore} className="h-2" />
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Last attendance: Oct 24, 2025</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Risk Assessment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Overall Risk Level</span>
                  <RiskBadge risk={student.riskScore} />
                </div>
              </div>

              <div className="pt-4 border-t border-border space-y-3">
                <h4 className="text-sm font-semibold text-card-foreground">Contributing Factors</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <span
                      className={`w-2 h-2 rounded-full mt-1.5 ${student.gpa >= 3.0 ? "bg-success" : "bg-danger"}`}
                    />
                    <span className="text-muted-foreground">
                      GPA is {student.gpa >= 3.0 ? "above" : "below"} 3.0 threshold
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span
                      className={`w-2 h-2 rounded-full mt-1.5 ${student.attendanceRate >= 80 ? "bg-success" : "bg-danger"}`}
                    />
                    <span className="text-muted-foreground">
                      Attendance is {student.attendanceRate >= 80 ? "satisfactory" : "concerning"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span
                      className={`w-2 h-2 rounded-full mt-1.5 ${student.engagementScore >= 70 ? "bg-success" : "bg-danger"}`}
                    />
                    <span className="text-muted-foreground">
                      Engagement level is {student.engagementScore >= 70 ? "good" : "low"}
                    </span>
                  </li>
                </ul>
              </div>

              {student.riskScore !== "Low" && (
                <div className="pt-4 border-t border-border">
                  <Button className="w-full">Schedule Intervention</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recommendations */}
        {student.riskScore !== "Low" && (
          <Card>
            <CardHeader>
              <CardTitle>Recommended Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {student.attendanceRate < 80 && (
                  <li className="flex items-start gap-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
                    <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
                    <div>
                      <p className="font-medium text-card-foreground">Improve Attendance</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Schedule a meeting to discuss attendance barriers and create an improvement plan.
                      </p>
                    </div>
                  </li>
                )}
                {student.engagementScore < 70 && (
                  <li className="flex items-start gap-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
                    <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
                    <div>
                      <p className="font-medium text-card-foreground">Boost Engagement</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Connect student with peer study groups and academic support resources.
                      </p>
                    </div>
                  </li>
                )}
                {student.gpa < 3.0 && (
                  <li className="flex items-start gap-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
                    <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
                    <div>
                      <p className="font-medium text-card-foreground">Academic Support</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Recommend tutoring services and academic coaching to improve GPA trajectory.
                      </p>
                    </div>
                  </li>
                )}
              </ul>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
