import { Badge } from "@/components/ui/badge"
import type { RiskLevel } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface RiskBadgeProps {
  risk: RiskLevel
  size?: "sm" | "md" | "lg"
}

export function RiskBadge({ risk, size = "md" }: RiskBadgeProps) {
  const sizeStyles = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
    lg: "text-base px-3 py-1.5",
  }

  const riskStyles = {
    Low: "bg-success/20 text-success border-success/30",
    Medium: "bg-warning/20 text-warning border-warning/30",
    High: "bg-danger/20 text-danger border-danger/30",
  }

  return (
    <Badge variant="outline" className={cn("font-medium border", sizeStyles[size], riskStyles[risk])}>
      {risk} Risk
    </Badge>
  )
}
