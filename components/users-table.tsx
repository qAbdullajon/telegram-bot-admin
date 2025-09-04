"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MoreHorizontal, Search, Filter, Eye, Ban, UserCheck, Crown, CloudOff as CrownOff } from "lucide-react"
import { UserDetailsModal } from "./user-details-modal"

interface User {
  id: string
  telegramId: string
  telegramName: string
  registrationDate: string
  freeSearchesUsed: number
  subscriptionStatus: "Active" | "Inactive"
  subscriptionEndDate: string | null
  isBlocked: boolean
  totalSearches: number
  paymentHistory: Array<{
    id: string
    amount: number
    date: string
    status: "Success" | "Failed"
  }>
}

// Mock data
const mockUsers: User[] = [
  {
    id: "1",
    telegramId: "123456789",
    telegramName: "Alex Johnson",
    registrationDate: "2024-01-15",
    freeSearchesUsed: 8,
    subscriptionStatus: "Active",
    subscriptionEndDate: "2024-12-15",
    isBlocked: false,
    totalSearches: 156,
    paymentHistory: [
      { id: "p1", amount: 9.99, date: "2024-01-15", status: "Success" },
      { id: "p2", amount: 9.99, date: "2024-02-15", status: "Success" },
    ],
  },
  {
    id: "2",
    telegramId: "987654321",
    telegramName: "Sarah Chen",
    registrationDate: "2024-02-20",
    freeSearchesUsed: 10,
    subscriptionStatus: "Inactive",
    subscriptionEndDate: null,
    isBlocked: false,
    totalSearches: 23,
    paymentHistory: [],
  },
  {
    id: "3",
    telegramId: "456789123",
    telegramName: "Mike Wilson",
    registrationDate: "2024-01-08",
    freeSearchesUsed: 5,
    subscriptionStatus: "Active",
    subscriptionEndDate: "2024-11-08",
    isBlocked: false,
    totalSearches: 89,
    paymentHistory: [{ id: "p3", amount: 9.99, date: "2024-01-08", status: "Success" }],
  },
  {
    id: "4",
    telegramId: "789123456",
    telegramName: "Emma Davis",
    registrationDate: "2024-03-01",
    freeSearchesUsed: 10,
    subscriptionStatus: "Inactive",
    subscriptionEndDate: null,
    isBlocked: true,
    totalSearches: 12,
    paymentHistory: [],
  },
  {
    id: "5",
    telegramId: "321654987",
    telegramName: "Tom Brown",
    registrationDate: "2024-01-22",
    freeSearchesUsed: 3,
    subscriptionStatus: "Active",
    subscriptionEndDate: "2024-10-22",
    isBlocked: false,
    totalSearches: 234,
    paymentHistory: [
      { id: "p4", amount: 9.99, date: "2024-01-22", status: "Success" },
      { id: "p5", amount: 9.99, date: "2024-02-22", status: "Failed" },
      { id: "p6", amount: 9.99, date: "2024-03-22", status: "Success" },
    ],
  },
]

export function UsersTable() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.telegramName.toLowerCase().includes(searchTerm.toLowerCase()) || user.telegramId.includes(searchTerm)
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && user.subscriptionStatus === "Active") ||
      (statusFilter === "inactive" && user.subscriptionStatus === "Inactive") ||
      (statusFilter === "blocked" && user.isBlocked)
    return matchesSearch && matchesStatus
  })

  const handleViewUser = (user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  const handleToggleBlock = (userId: string) => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, isBlocked: !user.isBlocked } : user)))
  }

  const handleToggleSubscription = (userId: string) => {
    setUsers(
      users.map((user) =>
        user.id === userId
          ? {
              ...user,
              subscriptionStatus: user.subscriptionStatus === "Active" ? "Inactive" : "Active",
              subscriptionEndDate: user.subscriptionStatus === "Active" ? null : "2024-12-31",
            }
          : user,
      ),
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>Manage your bot users, their subscriptions, and access permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="active">Active Subscription</SelectItem>
                <SelectItem value="inactive">No Subscription</SelectItem>
                <SelectItem value="blocked">Blocked Users</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User ID</TableHead>
                  <TableHead>Telegram Name</TableHead>
                  <TableHead>Registration Date</TableHead>
                  <TableHead>Free Searches Used</TableHead>
                  <TableHead>Subscription Status</TableHead>
                  <TableHead>Subscription End Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.telegramId}</TableCell>
                    <TableCell>{user.telegramName}</TableCell>
                    <TableCell>{new Date(user.registrationDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{user.freeSearchesUsed}/10</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.subscriptionStatus === "Active" ? "default" : "secondary"}>
                        {user.subscriptionStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {user.subscriptionEndDate ? new Date(user.subscriptionEndDate).toLocaleDateString() : "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.isBlocked ? "destructive" : "default"}>
                        {user.isBlocked ? "Blocked" : "Active"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleViewUser(user)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleToggleBlock(user.id)}>
                            {user.isBlocked ? (
                              <>
                                <UserCheck className="mr-2 h-4 w-4" />
                                Unblock User
                              </>
                            ) : (
                              <>
                                <Ban className="mr-2 h-4 w-4" />
                                Block User
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleToggleSubscription(user.id)}>
                            {user.subscriptionStatus === "Active" ? (
                              <>
                                <CrownOff className="mr-2 h-4 w-4" />
                                Remove Subscription
                              </>
                            ) : (
                              <>
                                <Crown className="mr-2 h-4 w-4" />
                                Add Subscription
                              </>
                            )}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">No users found matching your criteria.</div>
          )}
        </CardContent>
      </Card>

      <UserDetailsModal user={selectedUser} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
