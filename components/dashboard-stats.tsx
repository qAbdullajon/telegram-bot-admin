import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, DollarSign, Search, CreditCard, TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  description: string
  icon: React.ElementType
  trend?: "up" | "down"
  trendValue?: string
}

function StatCard({ title, value, description, icon: Icon, trend, trendValue }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          {trend && trendValue && (
            <>
              {trend === "up" ? (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={trend === "up" ? "text-green-500" : "text-red-500"}>{trendValue}</span>
              <span className="ml-1">{description}</span>
            </>
          )}
          {!trend && description}
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardStats() {
  const stats = [
    {
      title: "Total Users",
      value: "2,847",
      description: "from last month",
      icon: Users,
      trend: "up" as const,
      trendValue: "+20.1%",
    },
    {
      title: "Total Revenue",
      value: "$45,231.89",
      description: "from last month",
      icon: DollarSign,
      trend: "up" as const,
      trendValue: "+15.3%",
    },
    {
      title: "Recent Searches",
      value: "12,234",
      description: "from last month",
      icon: Search,
      trend: "up" as const,
      trendValue: "+8.2%",
    },
    {
      title: "Active Subscriptions",
      value: "573",
      description: "from last month",
      icon: CreditCard,
      trend: "up" as const,
      trendValue: "+12.5%",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  )
}
