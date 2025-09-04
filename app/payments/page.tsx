import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Download, RefreshCw, DollarSign, CreditCard, TrendingUp, Users } from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"

export default function PaymentsPage() {
  const paymentStats = [
    { title: "Total Revenue", value: "$12,847", change: "+12.5%", icon: DollarSign },
    { title: "Active Subscriptions", value: "1,234", change: "+8.2%", icon: Users },
    { title: "Monthly Recurring Revenue", value: "$8,450", change: "+15.3%", icon: TrendingUp },
    { title: "Payment Success Rate", value: "98.7%", change: "+0.5%", icon: CreditCard },
  ]

  const payments = [
    {
      id: "PAY-001",
      user: "@john_doe",
      amount: "$9.99",
      plan: "Premium Monthly",
      status: "completed",
      date: "2024-01-15",
      method: "Card",
    },
    {
      id: "PAY-002",
      user: "@jane_smith",
      amount: "$99.99",
      plan: "Premium Yearly",
      status: "completed",
      date: "2024-01-14",
      method: "PayPal",
    },
    {
      id: "PAY-003",
      user: "@mike_wilson",
      amount: "$9.99",
      plan: "Premium Monthly",
      status: "failed",
      date: "2024-01-13",
      method: "Card",
    },
    {
      id: "PAY-004",
      user: "@sarah_jones",
      amount: "$9.99",
      plan: "Premium Monthly",
      status: "pending",
      date: "2024-01-12",
      method: "Card",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Payments & Subscriptions</h1>
            <p className="text-muted-foreground">Monitor revenue, subscriptions, and payment transactions</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {paymentStats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">{stat.change}</span> from last month
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Transactions</CardTitle>
            <CardDescription>Recent payment transactions and subscription activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search payments..." className="pl-10" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Method</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.id}</TableCell>
                    <TableCell>{payment.user}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>{payment.plan}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          payment.status === "completed"
                            ? "default"
                            : payment.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {payment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>{payment.method}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
