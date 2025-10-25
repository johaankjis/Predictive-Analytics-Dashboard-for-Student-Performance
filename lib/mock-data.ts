export type RiskLevel = "Low" | "Medium" | "High"

export interface Student {
  id: number
  name: string
  major: string
  department: string
  gpa: number
  attendanceRate: number
  engagementScore: number
  riskScore: RiskLevel
  predictedGpa: number
  email: string
}

export interface Prediction {
  id: number
  studentId: number
  riskScore: RiskLevel
  predictedGpa: number
  createdAt: string
}

export interface DepartmentKPI {
  department: string
  totalStudents: number
  averageGpa: number
  passRate: number
  retentionRate: number
  highRiskCount: number
  mediumRiskCount: number
  lowRiskCount: number
}

export interface PerformanceTrend {
  month: string
  averageGpa: number
  passRate: number
  retentionRate: number
}

// Mock student data
export const mockStudents: Student[] = [
  {
    id: 1,
    name: "Emma Johnson",
    major: "Computer Science",
    department: "Engineering",
    gpa: 3.8,
    attendanceRate: 95,
    engagementScore: 88,
    riskScore: "Low",
    predictedGpa: 3.75,
    email: "emma.j@university.edu",
  },
  {
    id: 2,
    name: "Michael Chen",
    major: "Business Administration",
    department: "Business",
    gpa: 2.9,
    attendanceRate: 78,
    engagementScore: 65,
    riskScore: "Medium",
    predictedGpa: 2.85,
    email: "m.chen@university.edu",
  },
  {
    id: 3,
    name: "Sarah Williams",
    major: "Biology",
    department: "Sciences",
    gpa: 2.3,
    attendanceRate: 62,
    engagementScore: 45,
    riskScore: "High",
    predictedGpa: 2.1,
    email: "s.williams@university.edu",
  },
  {
    id: 4,
    name: "James Rodriguez",
    major: "Mechanical Engineering",
    department: "Engineering",
    gpa: 3.5,
    attendanceRate: 92,
    engagementScore: 82,
    riskScore: "Low",
    predictedGpa: 3.55,
    email: "j.rodriguez@university.edu",
  },
  {
    id: 5,
    name: "Olivia Martinez",
    major: "Psychology",
    department: "Social Sciences",
    gpa: 3.2,
    attendanceRate: 85,
    engagementScore: 75,
    riskScore: "Low",
    predictedGpa: 3.25,
    email: "o.martinez@university.edu",
  },
  {
    id: 6,
    name: "David Kim",
    major: "Economics",
    department: "Business",
    gpa: 2.7,
    attendanceRate: 70,
    engagementScore: 58,
    riskScore: "Medium",
    predictedGpa: 2.65,
    email: "d.kim@university.edu",
  },
  {
    id: 7,
    name: "Sophia Anderson",
    major: "Chemistry",
    department: "Sciences",
    gpa: 3.9,
    attendanceRate: 98,
    engagementScore: 92,
    riskScore: "Low",
    predictedGpa: 3.95,
    email: "s.anderson@university.edu",
  },
  {
    id: 8,
    name: "Daniel Brown",
    major: "Marketing",
    department: "Business",
    gpa: 2.5,
    attendanceRate: 68,
    engagementScore: 52,
    riskScore: "High",
    predictedGpa: 2.3,
    email: "d.brown@university.edu",
  },
  {
    id: 9,
    name: "Isabella Garcia",
    major: "Electrical Engineering",
    department: "Engineering",
    gpa: 3.6,
    attendanceRate: 90,
    engagementScore: 80,
    riskScore: "Low",
    predictedGpa: 3.65,
    email: "i.garcia@university.edu",
  },
  {
    id: 10,
    name: "Ethan Taylor",
    major: "Sociology",
    department: "Social Sciences",
    gpa: 2.8,
    attendanceRate: 75,
    engagementScore: 62,
    riskScore: "Medium",
    predictedGpa: 2.75,
    email: "e.taylor@university.edu",
  },
  {
    id: 11,
    name: "Ava Thompson",
    major: "Physics",
    department: "Sciences",
    gpa: 3.4,
    attendanceRate: 88,
    engagementScore: 78,
    riskScore: "Low",
    predictedGpa: 3.45,
    email: "a.thompson@university.edu",
  },
  {
    id: 12,
    name: "Noah White",
    major: "Finance",
    department: "Business",
    gpa: 2.4,
    attendanceRate: 65,
    engagementScore: 48,
    riskScore: "High",
    predictedGpa: 2.2,
    email: "n.white@university.edu",
  },
  {
    id: 13,
    name: "Mia Harris",
    major: "Computer Science",
    department: "Engineering",
    gpa: 3.7,
    attendanceRate: 93,
    engagementScore: 85,
    riskScore: "Low",
    predictedGpa: 3.72,
    email: "m.harris@university.edu",
  },
  {
    id: 14,
    name: "Liam Clark",
    major: "Political Science",
    department: "Social Sciences",
    gpa: 3.0,
    attendanceRate: 80,
    engagementScore: 68,
    riskScore: "Medium",
    predictedGpa: 2.95,
    email: "l.clark@university.edu",
  },
  {
    id: 15,
    name: "Charlotte Lewis",
    major: "Mathematics",
    department: "Sciences",
    gpa: 3.8,
    attendanceRate: 96,
    engagementScore: 90,
    riskScore: "Low",
    predictedGpa: 3.82,
    email: "c.lewis@university.edu",
  },
]

// Mock department KPIs
export const mockDepartmentKPIs: DepartmentKPI[] = [
  {
    department: "Engineering",
    totalStudents: 4,
    averageGpa: 3.65,
    passRate: 92,
    retentionRate: 95,
    highRiskCount: 0,
    mediumRiskCount: 0,
    lowRiskCount: 4,
  },
  {
    department: "Business",
    totalStudents: 4,
    averageGpa: 2.63,
    passRate: 68,
    retentionRate: 72,
    highRiskCount: 2,
    mediumRiskCount: 2,
    lowRiskCount: 0,
  },
  {
    department: "Sciences",
    totalStudents: 4,
    averageGpa: 3.35,
    passRate: 85,
    retentionRate: 88,
    highRiskCount: 1,
    mediumRiskCount: 0,
    lowRiskCount: 3,
  },
  {
    department: "Social Sciences",
    totalStudents: 3,
    averageGpa: 3.0,
    passRate: 78,
    retentionRate: 82,
    highRiskCount: 0,
    mediumRiskCount: 2,
    lowRiskCount: 1,
  },
]

// Mock performance trends (last 6 months)
export const mockPerformanceTrends: PerformanceTrend[] = [
  { month: "Apr", averageGpa: 3.15, passRate: 78, retentionRate: 82 },
  { month: "May", averageGpa: 3.18, passRate: 80, retentionRate: 83 },
  { month: "Jun", averageGpa: 3.22, passRate: 81, retentionRate: 84 },
  { month: "Jul", averageGpa: 3.2, passRate: 82, retentionRate: 85 },
  { month: "Aug", averageGpa: 3.25, passRate: 83, retentionRate: 86 },
  { month: "Sep", averageGpa: 3.28, passRate: 84, retentionRate: 87 },
]

export function getStudentById(id: number): Student | undefined {
  return mockStudents.find((s) => s.id === id)
}

export function getStudentsByDepartment(department: string): Student[] {
  return mockStudents.filter((s) => s.department === department)
}

export function getStudentsByRisk(risk: RiskLevel): Student[] {
  return mockStudents.filter((s) => s.riskScore === risk)
}
