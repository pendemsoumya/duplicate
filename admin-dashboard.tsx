"use client"

import { useEffect } from "react"

import { useRef } from "react"

import { Input } from "@/components/ui/input"

import { useState } from "react"
import { useAdmin } from "./admin-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Users,
  DollarSign,
  Activity,
  LogOut,
  Settings,
  User,
  BarChart3,
  Bell,
  TrendingUp,
  TrendingDown,
  Check,
  X,
  Mail,
  Calendar,
  Shield,
  Eye,
  ArrowLeft,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

type NavItem = "Dashboard" | "Users" | "Provider" | "Analytics" | "Profile" | "Settings" | "Notifications"

const statsData = [
  {
    title: "Total Users",
    value: "12,543",
    change: "+12.5%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Total Revenue",
    value: "$45,231",
    change: "+8.2%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Page Views",
    value: "89,234",
    change: "+15.3%",
    trend: "up",
    icon: Eye,
  },
  {
    title: "Active Sessions",
    value: "573",
    change: "+18.7%",
    trend: "up",
    icon: Activity,
  },
]

const initialUsers = [
  { id: 1, name: "John Doe", email: "john@example.com", status: "pending", joinDate: "2024-01-15", role: "User" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", status: "approved", joinDate: "2024-01-10", role: "User" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", status: "pending", joinDate: "2024-01-20", role: "User" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", status: "rejected", joinDate: "2024-01-08", role: "User" },
  { id: 5, name: "Charlie Wilson", email: "charlie@example.com", status: "pending", joinDate: "2024-01-22", role: "User" },
  { id: 6, name: "Diana Ross", email: "diana@example.com", status: "approved", joinDate: "2024-01-05", role: "Admin" },
]

const initialProviders = [
  { id: 1, name: "Google Auth", type: "OAuth", status: "active", users: 5234, icon: "G" },
  { id: 2, name: "Facebook Auth", type: "OAuth", status: "active", users: 3421, icon: "F" },
  { id: 3, name: "GitHub Auth", type: "OAuth", status: "inactive", users: 1234, icon: "GH" },
  { id: 4, name: "Email/Password", type: "Credentials", status: "active", users: 8765, icon: "E" },
  { id: 5, name: "Apple Sign-In", type: "OAuth", status: "pending", users: 0, icon: "A" },
]

// Analytics chart data
const monthlyData = [
  { name: "Jan", users: 4000, revenue: 2400, sessions: 2400 },
  { name: "Feb", users: 3000, revenue: 1398, sessions: 2210 },
  { name: "Mar", users: 2000, revenue: 9800, sessions: 2290 },
  { name: "Apr", users: 2780, revenue: 3908, sessions: 2000 },
  { name: "May", users: 1890, revenue: 4800, sessions: 2181 },
  { name: "Jun", users: 2390, revenue: 3800, sessions: 2500 },
  { name: "Jul", users: 3490, revenue: 4300, sessions: 2100 },
]

const trafficData = [
  { name: "Organic", value: 45, color: "#22c55e" },
  { name: "Direct", value: 25, color: "#3b82f6" },
  { name: "Referral", value: 18, color: "#eab308" },
  { name: "Social", value: 12, color: "#ec4899" },
]

const weeklyVisitors = [
  { name: "Mon", visitors: 1200 },
  { name: "Tue", visitors: 1900 },
  { name: "Wed", visitors: 1500 },
  { name: "Thu", visitors: 2100 },
  { name: "Fri", visitors: 1800 },
  { name: "Sat", visitors: 900 },
  { name: "Sun", visitors: 750 },
]

const initialNotifications = [
  { id: 1, title: "New user registration", message: "John Doe has requested access to the platform.", time: "5 minutes ago", read: false, type: "user" },
  { id: 2, title: "System update completed", message: "The system has been updated to version 2.3.1.", time: "1 hour ago", read: false, type: "system" },
  { id: 3, title: "New order received", message: "Order #12345 has been placed successfully.", time: "2 hours ago", read: true, type: "order" },
  { id: 4, title: "Security alert", message: "Unusual login activity detected from IP 192.168.1.1.", time: "3 hours ago", read: false, type: "security" },
  { id: 5, title: "Provider status change", message: "Google Auth provider has been enabled.", time: "5 hours ago", read: true, type: "provider" },
  { id: 6, title: "Weekly report ready", message: "Your weekly analytics report is ready to view.", time: "1 day ago", read: true, type: "report" },
]

const navItems: { label: NavItem; icon: typeof BarChart3 }[] = [
  { label: "Dashboard", icon: BarChart3 },
  { label: "Users", icon: Users },
  { label: "Provider", icon: Shield },
  { label: "Analytics", icon: Activity },
  { label: "Profile", icon: User },
  { label: "Notifications", icon: Bell },
  { label: "Settings", icon: Settings },
]

export function AdminDashboard({ onBack }: { onBack?: () => void }) {
  const { user, logout } = useAdmin()
  const [activeNav, setActiveNav] = useState<NavItem>("Dashboard")
  const [users, setUsers] = useState(initialUsers)
  const [providers, setProviders] = useState(initialProviders)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [profileData, setProfileData] = useState({
    name: user?.name || "Admin User",
    email: user?.email || "admin@example.com",
    phone: "+1 234 567 8900",
    bio: "Platform administrator with full access to all systems.",
    timezone: "UTC-5 (Eastern Time)",
    language: "English",
  })

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    twoFactorAuth: true,
    darkMode: false,
    autoLogout: true,
    analyticsTracking: true,
  })

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
      case "approved":
      case "active":
        return "bg-green-100 text-green-800"
      case "Pending":
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "Processing":
        return "bg-blue-100 text-blue-800"
      case "inactive":
        return "bg-muted text-muted-foreground"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const handleApprove = (userId: number) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: "approved" } : u))
  }

  const handleReject = (userId: number) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: "rejected" } : u))
  }

  const toggleProviderStatus = (providerId: number) => {
    setProviders(providers.map(p => {
      if (p.id === providerId) {
        const newStatus = p.status === "active" ? "inactive" : "active"
        return { ...p, status: newStatus }
      }
      return p
    }))
  }

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const renderDashboardContent = () => (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Welcome back, {user?.name?.split(" ")[0]}</h2>
        <p className="text-muted-foreground">Here is what is happening with your platform today.</p>
      </div>

      {/* Stats Grid */}
      <div className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs">
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-600" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-600" />
                )}
                <span className={stat.trend === "up" ? "text-green-600" : "text-red-600"}>
                  {stat.change}
                </span>
                <span className="text-muted-foreground">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Overview Chart */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Platform Overview</CardTitle>
          <CardDescription>Monthly users and revenue trend</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="users" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Area type="monotone" dataKey="revenue" stackId="2" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </>
  )

  const [userSearch, setUserSearch] = useState("")
  const [userFilter, setUserFilter] = useState<"all" | "pending" | "approved" | "rejected">("all")
  const [editingUser, setEditingUser] = useState<number | null>(null)
  const [editedUserData, setEditedUserData] = useState({ name: "", email: "", role: "" })

  const handleDeleteUser = (userId: number) => {
    setUsers(users.filter(u => u.id !== userId))
  }

  const handleEditUser = (u: typeof users[0]) => {
    setEditingUser(u.id)
    setEditedUserData({ name: u.name, email: u.email, role: u.role })
  }

  const handleSaveUser = (userId: number) => {
    setUsers(users.map(u => u.id === userId ? { ...u, ...editedUserData } : u))
    setEditingUser(null)
  }

  const handleCancelUserEdit = () => {
    setEditingUser(null)
    setEditedUserData({ name: "", email: "", role: "" })
  }

  const renderUsersContent = () => {
    const pendingUsers = users.filter(u => u.status === "pending")
    const approvedUsers = users.filter(u => u.status === "approved")
    const rejectedUsers = users.filter(u => u.status === "rejected")

    const filteredUsers = users.filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                           u.email.toLowerCase().includes(userSearch.toLowerCase())
      const matchesFilter = userFilter === "all" || u.status === userFilter
      return matchesSearch && matchesFilter
    })

    return (
      <>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">User Management</h2>
            <p className="text-muted-foreground">Manage and approve user registrations.</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <Users className="mr-2 h-4 w-4" />
            Add User
          </Button>
        </div>

        {/* User Stats */}
        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <Card className="cursor-pointer hover:border-blue-500 transition-colors" onClick={() => setUserFilter("all")}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{users.length}</div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:border-yellow-500 transition-colors" onClick={() => setUserFilter("pending")}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Approval</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingUsers.length}</div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:border-green-500 transition-colors" onClick={() => setUserFilter("approved")}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{approvedUsers.length}</div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:border-red-500 transition-colors" onClick={() => setUserFilter("rejected")}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Rejected Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{rejectedUsers.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="mb-4 flex gap-4">
          <Input 
            placeholder="Search users by name or email..." 
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
            className="max-w-sm"
          />
          <div className="flex gap-2">
            {(["all", "pending", "approved", "rejected"] as const).map((filter) => (
              <Button
                key={filter}
                variant={userFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setUserFilter(filter)}
                className={userFilter === filter ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-transparent"}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Users List */}
        <Card>
          <CardHeader>
            <CardTitle>All Users ({filteredUsers.length})</CardTitle>
            <CardDescription>Review and manage user accounts.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredUsers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No users found</div>
              ) : (
                filteredUsers.map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12 border-2 border-blue-100">
                        <AvatarFallback className="bg-blue-50 text-blue-600">{getInitials(u.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        {editingUser === u.id ? (
                          <Input
                            value={editedUserData.name}
                            onChange={(e) => setEditedUserData({ ...editedUserData, name: e.target.value })}
                            className="mb-1 h-8"
                          />
                        ) : (
                          <p className="font-medium">{u.name}</p>
                        )}
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="h-3 w-3" />
                          {editingUser === u.id ? (
                            <Input
                              value={editedUserData.email}
                              onChange={(e) => setEditedUserData({ ...editedUserData, email: e.target.value })}
                              className="h-6 text-sm"
                            />
                          ) : (
                            u.email
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          Joined: {u.joinDate}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {editingUser === u.id ? (
                        <select
                          value={editedUserData.role}
                          onChange={(e) => setEditedUserData({ ...editedUserData, role: e.target.value })}
                          className="h-8 rounded-md border px-2 text-sm"
                        >
                          <option value="User">User</option>
                          <option value="Admin">Admin</option>
                          <option value="Editor">Editor</option>
                        </select>
                      ) : (
                        <Badge variant="outline" className="border-blue-200 text-blue-600">{u.role}</Badge>
                      )}
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${getStatusColor(u.status)}`}
                      >
                        {u.status}
                      </span>
                      {editingUser === u.id ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="h-8 bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={() => handleSaveUser(u.id)}
                          >
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 bg-transparent"
                            onClick={handleCancelUserEdit}
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          {u.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                className="h-8 bg-green-600 hover:bg-green-700 text-white"
                                onClick={() => handleApprove(u.id)}
                              >
                                <Check className="mr-1 h-4 w-4" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8 border-red-500 text-red-600 hover:bg-red-50 hover:text-red-700 bg-transparent"
                                onClick={() => handleReject(u.id)}
                              >
                                <X className="mr-1 h-4 w-4" />
                                Reject
                              </Button>
                            </>
                          )}
                          <Button
                            size="sm"
                            className="h-8 bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={() => handleEditUser(u)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            className="h-8"
                            onClick={() => handleDeleteUser(u.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </>
    )
  }

  const [editingProvider, setEditingProvider] = useState<number | null>(null)
  const [editedProviderData, setEditedProviderData] = useState({ name: "", type: "" })
  const [showAddProvider, setShowAddProvider] = useState(false)
  const [newProvider, setNewProvider] = useState({ name: "", type: "OAuth", icon: "" })

  const handleDeleteProvider = (providerId: number) => {
    setProviders(providers.filter(p => p.id !== providerId))
  }

  const handleEditProvider = (p: typeof providers[0]) => {
    setEditingProvider(p.id)
    setEditedProviderData({ name: p.name, type: p.type })
  }

  const handleSaveProvider = (providerId: number) => {
    setProviders(providers.map(p => p.id === providerId ? { ...p, ...editedProviderData } : p))
    setEditingProvider(null)
  }

  const handleCancelProviderEdit = () => {
    setEditingProvider(null)
    setEditedProviderData({ name: "", type: "" })
  }

  const handleAddProvider = () => {
    if (newProvider.name && newProvider.icon) {
      const newId = Math.max(...providers.map(p => p.id)) + 1
      setProviders([...providers, { 
        id: newId, 
        name: newProvider.name, 
        type: newProvider.type, 
        status: "inactive", 
        users: 0, 
        icon: newProvider.icon 
      }])
      setNewProvider({ name: "", type: "OAuth", icon: "" })
      setShowAddProvider(false)
    }
  }

  const renderProviderContent = () => {
    const activeProviders = providers.filter(p => p.status === "active")
    const inactiveProviders = providers.filter(p => p.status === "inactive")
    const totalUsers = providers.reduce((sum, p) => sum + p.users, 0)

    return (
      <>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Auth Providers</h2>
            <p className="text-muted-foreground">Manage authentication providers and integrations.</p>
          </div>
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => setShowAddProvider(!showAddProvider)}
          >
            <Shield className="mr-2 h-4 w-4" />
            Add Provider
          </Button>
        </div>

        {/* Add Provider Form */}
        {showAddProvider && (
          <Card className="mb-6 border-blue-200 bg-blue-50/30">
            <CardHeader>
              <CardTitle className="text-blue-600">Add New Provider</CardTitle>
              <CardDescription>Configure a new authentication provider.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="text-sm font-medium mb-1 block">Provider Name</label>
                  <Input
                    placeholder="e.g., Twitter Auth"
                    value={newProvider.name}
                    onChange={(e) => setNewProvider({ ...newProvider, name: e.target.value })}
                  />
                </div>
                <div className="w-32">
                  <label className="text-sm font-medium mb-1 block">Icon</label>
                  <Input
                    placeholder="e.g., T"
                    maxLength={2}
                    value={newProvider.icon}
                    onChange={(e) => setNewProvider({ ...newProvider, icon: e.target.value })}
                  />
                </div>
                <div className="w-40">
                  <label className="text-sm font-medium mb-1 block">Type</label>
                  <select
                    value={newProvider.type}
                    onChange={(e) => setNewProvider({ ...newProvider, type: e.target.value })}
                    className="h-10 w-full rounded-md border px-3 text-sm"
                  >
                    <option value="OAuth">OAuth</option>
                    <option value="Credentials">Credentials</option>
                    <option value="SAML">SAML</option>
                    <option value="OIDC">OIDC</option>
                  </select>
                </div>
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={handleAddProvider}
                >
                  Add
                </Button>
                <Button 
                  variant="outline" 
                  className="bg-transparent"
                  onClick={() => setShowAddProvider(false)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Provider Stats */}
        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Providers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{providers.length}</div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Providers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeProviders.length}</div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-gray-400">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Inactive Providers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-muted-foreground">{inactiveProviders.length}</div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Authenticated Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{totalUsers.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        {/* Providers List */}
        <Card>
          <CardHeader>
            <CardTitle>All Providers</CardTitle>
            <CardDescription>Enable or disable authentication providers.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {providers.map((provider) => (
                <div
                  key={provider.id}
                  className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600 text-lg">
                      {provider.icon}
                    </div>
                    <div>
                      {editingProvider === provider.id ? (
                        <Input
                          value={editedProviderData.name}
                          onChange={(e) => setEditedProviderData({ ...editedProviderData, name: e.target.value })}
                          className="mb-1 h-8"
                        />
                      ) : (
                        <p className="font-medium">{provider.name}</p>
                      )}
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        {editingProvider === provider.id ? (
                          <select
                            value={editedProviderData.type}
                            onChange={(e) => setEditedProviderData({ ...editedProviderData, type: e.target.value })}
                            className="h-6 rounded border px-2 text-xs"
                          >
                            <option value="OAuth">OAuth</option>
                            <option value="Credentials">Credentials</option>
                            <option value="SAML">SAML</option>
                            <option value="OIDC">OIDC</option>
                          </select>
                        ) : (
                          <Badge variant="outline" className="text-xs border-blue-200 text-blue-600">{provider.type}</Badge>
                        )}
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {provider.users.toLocaleString()} users
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusColor(provider.status)}`}
                    >
                      {provider.status}
                    </span>
                    {editingProvider === provider.id ? (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="h-8 bg-blue-600 hover:bg-blue-700 text-white"
                          onClick={() => handleSaveProvider(provider.id)}
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 bg-transparent"
                          onClick={handleCancelProviderEdit}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className={provider.status === "active" 
                            ? "h-8 bg-red-600 hover:bg-red-700 text-white" 
                            : "h-8 bg-green-600 hover:bg-green-700 text-white"}
                          onClick={() => toggleProviderStatus(provider.id)}
                        >
                          {provider.status === "active" ? "Disable" : "Enable"}
                        </Button>
                        <Button
                          size="sm"
                          className="h-8 bg-blue-600 hover:bg-blue-700 text-white"
                          onClick={() => handleEditProvider(provider)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="h-8"
                          onClick={() => handleDeleteProvider(provider.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </>
    )
  }

  const renderAnalyticsContent = () => (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Analytics</h2>
        <p className="text-muted-foreground">Track your platform performance and user engagement.</p>
      </div>

      {/* Conversion Stats */}
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Conversion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2%</div>
            <p className="text-xs text-green-600">+0.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Conversions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">456</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Session Duration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4m 32s</div>
            <p className="text-xs text-green-600">+12% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {/* User Growth Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>Monthly user registrations</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Traffic Sources Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <CardDescription>Where your visitors come from</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Visitors Bar Chart */}
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Visitors</CardTitle>
            <CardDescription>Daily visitor count this week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyVisitors}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="visitors" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue overview</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </>
  )

  const timezones = [
    "UTC-12:00 (Baker Island)",
    "UTC-11:00 (American Samoa)",
    "UTC-10:00 (Hawaii)",
    "UTC-09:00 (Alaska)",
    "UTC-08:00 (Pacific Time)",
    "UTC-07:00 (Mountain Time)",
    "UTC-06:00 (Central Time)",
    "UTC-05:00 (Eastern Time)",
    "UTC-04:00 (Atlantic Time)",
    "UTC-03:00 (Buenos Aires)",
    "UTC-02:00 (Mid-Atlantic)",
    "UTC-01:00 (Azores)",
    "UTC+00:00 (London)",
    "UTC+01:00 (Paris)",
    "UTC+02:00 (Cairo)",
    "UTC+03:00 (Moscow)",
    "UTC+04:00 (Dubai)",
    "UTC+05:00 (Karachi)",
    "UTC+05:30 (India)",
    "UTC+06:00 (Dhaka)",
    "UTC+07:00 (Bangkok)",
    "UTC+08:00 (Singapore)",
    "UTC+09:00 (Tokyo)",
    "UTC+10:00 (Sydney)",
    "UTC+11:00 (Solomon Islands)",
    "UTC+12:00 (Auckland)",
  ]

  const languages = [
    "English",
    "Spanish",
    "French",
    "German",
    "Italian",
    "Portuguese",
    "Russian",
    "Chinese (Simplified)",
    "Chinese (Traditional)",
    "Japanese",
    "Korean",
    "Arabic",
    "Hindi",
    "Dutch",
    "Swedish",
    "Norwegian",
    "Danish",
    "Finnish",
    "Polish",
    "Turkish",
  ]

  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [editedProfile, setEditedProfile] = useState(profileData)
  const [timezoneSearch, setTimezoneSearch] = useState("")
  const [languageSearch, setLanguageSearch] = useState("")
  const [showTimezoneDropdown, setShowTimezoneDropdown] = useState(false)
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)

  const timezoneRef = useRef<HTMLDivElement>(null)
  const languageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (timezoneRef.current && !timezoneRef.current.contains(event.target as Node)) {
        setShowTimezoneDropdown(false)
      }
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setShowLanguageDropdown(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const filteredTimezones = timezones.filter(tz => 
    tz.toLowerCase().includes(timezoneSearch.toLowerCase())
  )

  const filteredLanguages = languages.filter(lang => 
    lang.toLowerCase().includes(languageSearch.toLowerCase())
  )

  const handleSaveProfile = () => {
    setProfileData(editedProfile)
    setIsEditingProfile(false)
    setTimezoneSearch("")
    setLanguageSearch("")
  }

  const handleCancelEdit = () => {
    setEditedProfile(profileData)
    setIsEditingProfile(false)
    setTimezoneSearch("")
    setLanguageSearch("")
  }

  const renderProfileContent = () => (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
          <p className="text-muted-foreground">Manage your admin profile and preferences.</p>
        </div>
        {!isEditingProfile ? (
          <Button onClick={() => setIsEditingProfile(true)} className="bg-blue-600 hover:bg-blue-700 text-white">Edit Profile</Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancelEdit} className="bg-transparent">Cancel</Button>
            <Button onClick={handleSaveProfile} className="bg-blue-600 hover:bg-blue-700 text-white">Save Changes</Button>
          </div>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Info Card */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your profile details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="text-2xl">{user?.name ? getInitials(user.name) : "AD"}</AvatarFallback>
              </Avatar>
              <div>
                {isEditingProfile ? (
                  <Input
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    className="font-semibold text-lg"
                    placeholder="Your name"
                  />
                ) : (
                  <p className="font-semibold text-lg">{profileData.name}</p>
                )}
                <p className="text-sm text-muted-foreground">{user?.role || "Super Admin"}</p>
              </div>
            </div>
            
            <div className="space-y-4 pt-4">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                {isEditingProfile ? (
                  <Input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                    placeholder="your@email.com"
                  />
                ) : (
                  <p className="text-sm font-medium border rounded-md px-3 py-2 bg-muted/50">{profileData.email}</p>
                )}
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Phone</label>
                {isEditingProfile ? (
                  <Input
                    type="tel"
                    value={editedProfile.phone}
                    onChange={(e) => setEditedProfile({ ...editedProfile, phone: e.target.value })}
                    placeholder="+1 234 567 8900"
                  />
                ) : (
                  <p className="text-sm font-medium border rounded-md px-3 py-2 bg-muted/50">{profileData.phone}</p>
                )}
              </div>

              {/* Timezone Field with Search */}
              <div className="space-y-2" ref={timezoneRef}>
                <label className="text-sm font-medium text-muted-foreground">Timezone</label>
                {isEditingProfile ? (
                  <div className="relative">
                    <Input
                      value={showTimezoneDropdown ? timezoneSearch : editedProfile.timezone}
                      onChange={(e) => {
                        setTimezoneSearch(e.target.value)
                        setShowTimezoneDropdown(true)
                      }}
                      onFocus={() => {
                        setShowTimezoneDropdown(true)
                        setTimezoneSearch("")
                      }}
                      placeholder="Search timezone..."
                    />
                    {showTimezoneDropdown && (
                      <div className="absolute z-50 mt-1 w-full max-h-48 overflow-auto rounded-md border bg-popover shadow-lg">
                        {filteredTimezones.length > 0 ? (
                          filteredTimezones.map((tz) => (
                            <button
                              key={tz}
                              type="button"
                              className="w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground"
                              onClick={() => {
                                setEditedProfile({ ...editedProfile, timezone: tz })
                                setTimezoneSearch("")
                                setShowTimezoneDropdown(false)
                              }}
                            >
                              {tz}
                            </button>
                          ))
                        ) : (
                          <p className="px-3 py-2 text-sm text-muted-foreground">No timezone found</p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm font-medium border rounded-md px-3 py-2 bg-muted/50">{profileData.timezone}</p>
                )}
              </div>

              {/* Language Field with Search */}
              <div className="space-y-2" ref={languageRef}>
                <label className="text-sm font-medium text-muted-foreground">Language</label>
                {isEditingProfile ? (
                  <div className="relative">
                    <Input
                      value={showLanguageDropdown ? languageSearch : editedProfile.language}
                      onChange={(e) => {
                        setLanguageSearch(e.target.value)
                        setShowLanguageDropdown(true)
                      }}
                      onFocus={() => {
                        setShowLanguageDropdown(true)
                        setLanguageSearch("")
                      }}
                      placeholder="Search language..."
                    />
                    {showLanguageDropdown && (
                      <div className="absolute z-50 mt-1 w-full max-h-48 overflow-auto rounded-md border bg-popover shadow-lg">
                        {filteredLanguages.length > 0 ? (
                          filteredLanguages.map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              className="w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground"
                              onClick={() => {
                                setEditedProfile({ ...editedProfile, language: lang })
                                setLanguageSearch("")
                                setShowLanguageDropdown(false)
                              }}
                            >
                              {lang}
                            </button>
                          ))
                        ) : (
                          <p className="px-3 py-2 text-sm text-muted-foreground">No language found</p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm font-medium border rounded-md px-3 py-2 bg-muted/50">{profileData.language}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bio Card */}
        <Card>
          <CardHeader>
            <CardTitle>About</CardTitle>
            <CardDescription>Your bio and additional information.</CardDescription>
          </CardHeader>
          <CardContent>
            {isEditingProfile ? (
              <textarea
                value={editedProfile.bio}
                onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                className="w-full min-h-24 rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="Write something about yourself..."
              />
            ) : (
              <p className="text-sm text-muted-foreground">{profileData.bio}</p>
            )}
            <div className="mt-6 space-y-4">
              <div className="rounded-lg border p-4">
                <p className="text-sm font-medium">Account Status</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-sm text-green-600">Active</span>
                </div>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-sm font-medium">Last Login</p>
                <p className="mt-1 text-sm text-muted-foreground">Today at {new Date().toLocaleTimeString()}</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-sm font-medium">Member Since</p>
                <p className="mt-1 text-sm text-muted-foreground">January 1, 2024</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )

  const renderNotificationsContent = () => {
    const unreadCount = notifications.filter(n => !n.read).length

    const markAsRead = (id: number) => {
      setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
    }

    const markAllAsRead = () => {
      setNotifications(notifications.map(n => ({ ...n, read: true })))
    }

    const deleteNotification = (id: number) => {
      setNotifications(notifications.filter(n => n.id !== id))
    }

    const getNotificationIcon = (type: string) => {
      switch (type) {
        case "user": return <Users className="h-4 w-4 text-blue-500" />
        case "system": return <Settings className="h-4 w-4 text-muted-foreground" />
        case "security": return <Shield className="h-4 w-4 text-red-500" />
        case "provider": return <Shield className="h-4 w-4 text-green-500" />
        case "report": return <BarChart3 className="h-4 w-4 text-purple-500" />
        default: return <Bell className="h-4 w-4 text-muted-foreground" />
      }
    }

    return (
      <>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Notifications</h2>
            <p className="text-muted-foreground">You have {unreadCount} unread notifications.</p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead} className="bg-transparent">
              Mark all as read
            </Button>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Notifications</CardTitle>
            <CardDescription>Recent activity and alerts.</CardDescription>
          </CardHeader>
          <CardContent>
            {notifications.length === 0 ? (
              <div className="flex h-32 items-center justify-center">
                <p className="text-muted-foreground">No notifications</p>
              </div>
            ) : (
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`flex items-start justify-between rounded-lg border p-4 ${!notification.read ? "bg-primary/5 border-primary/20" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div>
                        <p className={`font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}>
                          {notification.title}
                        </p>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{notification.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {!notification.read && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => markAsRead(notification.id)}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        onClick={() => deleteNotification(notification.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </>
    )
  }

  const renderSettingsContent = () => {
    return (
      <>
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground">Manage your account and application settings.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure how you receive notifications.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive email alerts</p>
                </div>
                <Button
                  variant={settings.emailNotifications ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleSetting("emailNotifications")}
                  className={!settings.emailNotifications ? "bg-transparent" : ""}
                >
                  {settings.emailNotifications ? "On" : "Off"}
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive push alerts</p>
                </div>
                <Button
                  variant={settings.pushNotifications ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleSetting("pushNotifications")}
                  className={!settings.pushNotifications ? "bg-transparent" : ""}
                >
                  {settings.pushNotifications ? "On" : "Off"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Manage your security preferences.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Add extra security</p>
                </div>
                <Button
                  variant={settings.twoFactorAuth ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleSetting("twoFactorAuth")}
                  className={!settings.twoFactorAuth ? "bg-transparent" : ""}
                >
                  {settings.twoFactorAuth ? "On" : "Off"}
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Auto Logout</p>
                  <p className="text-sm text-muted-foreground">Logout after inactivity</p>
                </div>
                <Button
                  variant={settings.autoLogout ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleSetting("autoLogout")}
                  className={!settings.autoLogout ? "bg-transparent" : ""}
                >
                  {settings.autoLogout ? "On" : "Off"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the look of the dashboard.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">Use dark theme</p>
                </div>
                <Button
                  variant={settings.darkMode ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleSetting("darkMode")}
                  className={!settings.darkMode ? "bg-transparent" : ""}
                >
                  {settings.darkMode ? "On" : "Off"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Privacy</CardTitle>
              <CardDescription>Control your data and privacy.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Analytics Tracking</p>
                  <p className="text-sm text-muted-foreground">Allow usage analytics</p>
                </div>
                <Button
                  variant={settings.analyticsTracking ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleSetting("analyticsTracking")}
                  className={!settings.analyticsTracking ? "bg-transparent" : ""}
                >
                  {settings.analyticsTracking ? "On" : "Off"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Danger Zone */}
        <Card className="mt-6 border-destructive/50">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>Irreversible and destructive actions.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="font-medium">Delete Account</p>
              <p className="text-sm text-muted-foreground">Permanently delete your account and all data.</p>
            </div>
            <Button variant="destructive">Delete Account</Button>
          </CardContent>
        </Card>
      </>
    )
  }

  const renderContent = () => {
    switch (activeNav) {
      case "Dashboard":
        return renderDashboardContent()
      case "Users":
        return renderUsersContent()
      case "Provider":
        return renderProviderContent()
      case "Analytics":
        return renderAnalyticsContent()
      case "Profile":
        return renderProfileContent()
      case "Notifications":
        return renderNotificationsContent()
      case "Settings":
        return renderSettingsContent()
      default:
        return renderDashboardContent()
    }
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
<header className="sticky top-0 z-50 border-b bg-background">
  <div className="flex h-16 items-center justify-between px-6">
  <div className="flex items-center gap-4">
  {onBack && (
    <Button variant="ghost" size="icon" onClick={onBack}>
      <ArrowLeft className="h-5 w-5" />
    </Button>
  )}
  <div className="flex items-center gap-2">
    <Shield className="h-6 w-6 text-blue-600" />
    <h1 className="text-xl font-semibold">Admin Dashboard</h1>
  </div>
  </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative" onClick={() => setActiveNav("Notifications")}>
              <Bell className="h-5 w-5" />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{user?.name ? getInitials(user.name) : "AD"}</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline-block">{user?.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setActiveNav("Profile")}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveNav("Settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-16 h-[calc(100vh-4rem)] w-64 border-r bg-background p-4">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  activeNav === item.label
                    ? "bg-blue-600 text-white"
                    : "text-muted-foreground hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  )
}
