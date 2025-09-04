import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const recentUsers = [
  {
    id: 1,
    name: "Alex Johnson",
    username: "@alexj",
    joinedAt: "2 hours ago",
    status: "Premium",
  },
  {
    id: 2,
    name: "Sarah Chen",
    username: "@sarahc",
    joinedAt: "4 hours ago",
    status: "Free",
  },
  {
    id: 3,
    name: "Mike Wilson",
    username: "@mikew",
    joinedAt: "6 hours ago",
    status: "Premium",
  },
  {
    id: 4,
    name: "Emma Davis",
    username: "@emmad",
    joinedAt: "8 hours ago",
    status: "Free",
  },
  {
    id: 5,
    name: "Tom Brown",
    username: "@tomb",
    joinedAt: "12 hours ago",
    status: "Premium",
  },
]

const recentSearches = [
  {
    id: 1,
    query: "machine learning algorithms",
    user: "@alexj",
    timestamp: "5 minutes ago",
    resultsFound: true,
  },
  {
    id: 2,
    query: "react hooks tutorial",
    user: "@sarahc",
    timestamp: "12 minutes ago",
    resultsFound: true,
  },
  {
    id: 3,
    query: "blockchain technology",
    user: "@mikew",
    timestamp: "18 minutes ago",
    resultsFound: false,
  },
  {
    id: 4,
    query: "python data analysis",
    user: "@emmad",
    timestamp: "25 minutes ago",
    resultsFound: true,
  },
]

export function RecentActivity() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Recent Users</CardTitle>
          <CardDescription>Latest user registrations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentUsers.map((user) => (
            <div key={user.id} className="flex items-center space-x-4">
              <Avatar className="h-8 w-8">
                <AvatarImage src={`/abstract-geometric-shapes.png?height=32&width=32&query=${user.name}`} />
                <AvatarFallback>
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.username}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={user.status === "Premium" ? "default" : "secondary"}>{user.status}</Badge>
                <div className="text-xs text-muted-foreground">{user.joinedAt}</div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Searches</CardTitle>
          <CardDescription>Latest search queries from users</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentSearches.map((search) => (
            <div key={search.id} className="flex items-center justify-between space-x-4">
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none truncate">{search.query}</p>
                <p className="text-sm text-muted-foreground">
                  by {search.user} • {search.timestamp}
                </p>
              </div>
              <Badge variant={search.resultsFound ? "default" : "destructive"}>
                {search.resultsFound ? "Found" : "No Results"}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
