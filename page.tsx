"use client"

import { useState } from "react"
import { AdminProvider, useAdmin } from "@/components/admin-provider"
import { AdminLogin } from "@/components/admin-login"
import { AdminDashboard } from "@/components/admin-dashboard"
import { AuthForms } from "@/components/auth-forms"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Car, Building2, Shield, ArrowLeft, Search, MapPin, Calendar, Clock, 
  Star, Heart, Navigation, Filter, ChevronRight, CreditCard, Check,
  X, Bookmark, History, Home, Map, Bell, User, Plus, Minus
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type UserRole = "selection" | "parking-user" | "parking-provider" | "admin"

function RoleSelection({ onSelectRole }: { onSelectRole: (role: UserRole) => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">Welcome to ParkEase</h1>
          <p className="text-lg text-slate-600">Select how you would like to continue</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Parking User Card */}
          <Card 
            className="cursor-pointer hover:shadow-lg hover:border-blue-500 transition-all duration-300 group"
            onClick={() => onSelectRole("parking-user")}
          >
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
                <Car className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Parking User</CardTitle>
              <CardDescription>Find and book parking spots</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-muted-foreground space-y-2 mb-4">
                <li>Search nearby parking</li>
                <li>Book parking spots</li>
                <li>Manage reservations</li>
                <li>View parking history</li>
              </ul>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Continue as User
              </Button>
            </CardContent>
          </Card>

          {/* Parking Provider Card */}
          <Card 
            className="cursor-pointer hover:shadow-lg hover:border-green-500 transition-all duration-300 group"
            onClick={() => onSelectRole("parking-provider")}
          >
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 group-hover:bg-green-200 transition-colors">
                <Building2 className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-xl">Parking Provider</CardTitle>
              <CardDescription>List and manage your parking spaces</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-muted-foreground space-y-2 mb-4">
                <li>List parking spaces</li>
                <li>Set pricing and availability</li>
                <li>Track bookings</li>
                <li>Manage earnings</li>
              </ul>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                Continue as Provider
              </Button>
            </CardContent>
          </Card>

          {/* Admin Card */}
          <Card 
            className="cursor-pointer hover:shadow-lg hover:border-purple-500 transition-all duration-300 group"
            onClick={() => onSelectRole("admin")}
          >
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 group-hover:bg-purple-200 transition-colors">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Admin</CardTitle>
              <CardDescription>Manage the entire platform</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-muted-foreground space-y-2 mb-4">
                <li>Manage users</li>
                <li>Approve providers</li>
                <li>View analytics</li>
                <li>System settings</li>
              </ul>
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Continue as Admin
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ParkingUserFlow({ onBack }: { onBack: () => void }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (!isAuthenticated) {
    return (
      <AuthForms
        role="parking-user"
        onBack={onBack}
        onAuthSuccess={() => setIsAuthenticated(true)}
      />
    )
  }

  return <ParkingUserDashboard onBack={onBack} onLogout={() => setIsAuthenticated(false)} />
}

// Mock parking spot data
const parkingSpots = [
  { id: 1, name: "Downtown Parking Garage", address: "123 Main St, Downtown", price: 5, rating: 4.8, reviews: 234, distance: "0.3 mi", available: 12, total: 50, type: "Garage", amenities: ["Covered", "24/7", "EV Charging", "Security"], lat: 40.7128, lng: -74.006 },
  { id: 2, name: "City Center Mall Parking", address: "456 Shopping Ave", price: 3, rating: 4.5, reviews: 189, distance: "0.5 mi", available: 28, total: 100, type: "Lot", amenities: ["Covered", "Security", "Wheelchair"], lat: 40.7138, lng: -74.008 },
  { id: 3, name: "Airport Long Term Parking", address: "789 Airport Blvd", price: 8, rating: 4.2, reviews: 456, distance: "5.2 mi", available: 150, total: 500, type: "Lot", amenities: ["Shuttle", "24/7", "Security"], lat: 40.6413, lng: -73.7781 },
  { id: 4, name: "Beach Street Parking", address: "321 Beach St", price: 4, rating: 4.6, reviews: 98, distance: "1.2 mi", available: 5, total: 30, type: "Street", amenities: ["Street Parking"], lat: 40.7148, lng: -74.004 },
  { id: 5, name: "University Campus Lot", address: "555 College Rd", price: 2, rating: 4.3, reviews: 312, distance: "2.1 mi", available: 45, total: 200, type: "Lot", amenities: ["24/7", "EV Charging"], lat: 40.7298, lng: -73.996 },
  { id: 6, name: "Central Station Parking", address: "100 Station Plaza", price: 6, rating: 4.7, reviews: 567, distance: "0.8 mi", available: 8, total: 80, type: "Garage", amenities: ["Covered", "24/7", "Security", "Valet"], lat: 40.7527, lng: -73.9772 },
]

function ParkingUserDashboard({ onBack, onLogout }: { onBack: () => void; onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState("home")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSpot, setSelectedSpot] = useState<typeof parkingSpots[0] | null>(null)
  const [bookingStep, setBookingStep] = useState<"details" | "payment" | "confirmation" | null>(null)
  const [favorites, setFavorites] = useState<number[]>([1, 3, 6])
  const [bookingDate, setBookingDate] = useState("")
  const [bookingStartTime, setBookingStartTime] = useState("")
  const [bookingEndTime, setBookingEndTime] = useState("")
  const [bookingHours, setBookingHours] = useState(2)

  const filteredSpots = parkingSpots.filter(spot => 
    spot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    spot.address.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  }

  const startBooking = (spot: typeof parkingSpots[0]) => {
    setSelectedSpot(spot)
    setBookingStep("details")
  }

  const calculateTotal = () => {
    if (!selectedSpot) return 0
    return selectedSpot.price * bookingHours
  }

  // Home Tab Content
  const HomeContent = () => (
    <div className="space-y-6">
      {/* Quick Search */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-2">Find Parking Near You</h2>
          <p className="text-blue-100 mb-4">Search for available parking spots</p>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input 
              placeholder="Search location, address, or landmark..." 
              className="pl-10 bg-white text-slate-900 border-0 h-12"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setActiveTab("search")
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">2</p>
                <p className="text-xs text-muted-foreground">Active Bookings</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">$124</p>
                <p className="text-xs text-muted-foreground">Total Spent</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                <Heart className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{favorites.length}</p>
                <p className="text-xs text-muted-foreground">Saved Spots</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <History className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">18</p>
                <p className="text-xs text-muted-foreground">Total Bookings</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Nearby Spots */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Nearby Parking</CardTitle>
            <CardDescription>Available spots near your location</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setActiveTab("search")} className="bg-transparent">
            View All <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {parkingSpots.slice(0, 3).map(spot => (
              <div key={spot.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{spot.name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{spot.distance}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {spot.rating}
                      </span>
                      <span>•</span>
                      <span className="text-green-600">{spot.available} available</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">${spot.price}/hr</p>
                  <Button size="sm" className="mt-1 bg-blue-600 hover:bg-blue-700 text-white" onClick={() => startBooking(spot)}>
                    Book
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Bookings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
          <CardDescription>Your parking history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { location: "Downtown Parking Garage", date: "Jan 30, 2026", time: "9:00 AM - 5:00 PM", price: "$40.00", status: "Active" },
              { location: "Airport Long Term Parking", date: "Jan 28, 2026", time: "6:00 AM - 10:00 PM", price: "$128.00", status: "Completed" },
              { location: "City Center Mall", date: "Jan 25, 2026", time: "2:00 PM - 6:00 PM", price: "$12.00", status: "Completed" },
            ].map((booking, i) => (
              <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${booking.status === "Active" ? "bg-green-100" : "bg-slate-100"}`}>
                    <Car className={`h-5 w-5 ${booking.status === "Active" ? "text-green-600" : "text-slate-600"}`} />
                  </div>
                  <div>
                    <p className="font-medium">{booking.location}</p>
                    <p className="text-sm text-muted-foreground">{booking.date} | {booking.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{booking.price}</p>
                  <Badge variant={booking.status === "Active" ? "default" : "secondary"} className={booking.status === "Active" ? "bg-green-100 text-green-700 hover:bg-green-100" : ""}>
                    {booking.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  // Search Tab Content
  const SearchContent = () => (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input 
            placeholder="Search parking spots..." 
            className="pl-10 h-12"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon" className="h-12 w-12 bg-transparent">
          <Filter className="h-5 w-5" />
        </Button>
      </div>

      {/* Filter Tags */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 whitespace-nowrap">All Types</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 whitespace-nowrap">Garage</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 whitespace-nowrap">Lot</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 whitespace-nowrap">Street</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 whitespace-nowrap">EV Charging</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 whitespace-nowrap">24/7</Badge>
      </div>

      {/* Results */}
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">{filteredSpots.length} parking spots found</p>
        {filteredSpots.map(spot => (
          <Card key={spot.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="flex">
                <div className="w-24 h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{spot.name}</h3>
                        <Badge variant="secondary" className="text-xs">{spot.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {spot.address}
                      </p>
                    </div>
                    <button onClick={() => toggleFavorite(spot.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                      <Heart className={`h-5 w-5 ${favorites.includes(spot.id) ? "fill-red-500 text-red-500" : ""}`} />
                    </button>
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-sm">
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {spot.rating} ({spot.reviews})
                    </span>
                    <span className="text-muted-foreground">{spot.distance}</span>
                    <span className="text-green-600 font-medium">{spot.available}/{spot.total} available</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {spot.amenities.slice(0, 3).map(amenity => (
                      <Badge key={amenity} variant="outline" className="text-xs">{amenity}</Badge>
                    ))}
                    {spot.amenities.length > 3 && (
                      <Badge variant="outline" className="text-xs">+{spot.amenities.length - 3}</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-xl font-bold text-blue-600">${spot.price}<span className="text-sm font-normal text-muted-foreground">/hr</span></p>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => startBooking(spot)}>
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  // Map Tab Content
  const MapContent = () => (
    <div className="space-y-4">
      {/* Map Container */}
      <Card className="overflow-hidden">
        <div className="h-[400px] bg-gradient-to-br from-blue-50 to-slate-100 relative">
          {/* Simulated Map */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Map className="h-16 w-16 text-blue-300 mx-auto mb-4" />
              <p className="text-muted-foreground">Interactive Map View</p>
              <p className="text-sm text-muted-foreground">Showing {parkingSpots.length} parking locations</p>
            </div>
          </div>
          {/* Map Pins */}
          {parkingSpots.map((spot, index) => (
            <button
              key={spot.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
              style={{ 
                top: `${20 + (index * 12)}%`, 
                left: `${15 + (index * 15)}%` 
              }}
              onClick={() => startBooking(spot)}
            >
              <div className="relative">
                <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-white text-xs font-bold">${spot.price}</span>
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-600 rotate-45" />
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-lg shadow-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                <p className="font-medium text-sm">{spot.name}</p>
                <p className="text-xs text-green-600">{spot.available} spots</p>
              </div>
            </button>
          ))}
          {/* Current Location */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="h-4 w-4 bg-blue-600 rounded-full border-4 border-white shadow-lg animate-pulse" />
          </div>
        </div>
      </Card>

      {/* Nearby List */}
      <div className="space-y-2">
        <h3 className="font-semibold">Nearby Parking</h3>
        {parkingSpots.slice(0, 4).map(spot => (
          <div key={spot.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-sm">{spot.name}</p>
                <p className="text-xs text-muted-foreground">{spot.distance} • {spot.available} available</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-blue-600">${spot.price}/hr</p>
              <Button size="sm" variant="outline" className="mt-1 text-xs bg-transparent" onClick={() => startBooking(spot)}>
                <Navigation className="h-3 w-3 mr-1" /> Directions
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // Bookings Tab Content
  const BookingsContent = () => (
    <div className="space-y-4">
      <Tabs defaultValue="active">
        <TabsList className="w-full">
          <TabsTrigger value="active" className="flex-1">Active</TabsTrigger>
          <TabsTrigger value="upcoming" className="flex-1">Upcoming</TabsTrigger>
          <TabsTrigger value="past" className="flex-1">Past</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="mt-4 space-y-3">
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100 mb-2">Active Now</Badge>
                  <h3 className="font-semibold">Downtown Parking Garage</h3>
                  <p className="text-sm text-muted-foreground">123 Main St, Downtown</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Jan 30, 2026
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      9:00 AM - 5:00 PM
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">$40.00</p>
                  <p className="text-sm text-muted-foreground">8 hours</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Navigation className="h-4 w-4 mr-2" /> Directions
                </Button>
                <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent">
                  End Early
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="upcoming" className="mt-4 space-y-3">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <Badge variant="secondary" className="mb-2">Tomorrow</Badge>
                  <h3 className="font-semibold">Central Station Parking</h3>
                  <p className="text-sm text-muted-foreground">100 Station Plaza</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Jan 31, 2026
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      8:00 AM - 6:00 PM
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">$60.00</p>
                  <p className="text-sm text-muted-foreground">10 hours</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" className="flex-1 bg-transparent">Modify</Button>
                <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent">Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="past" className="mt-4 space-y-3">
          {[
            { location: "Airport Long Term Parking", address: "789 Airport Blvd", date: "Jan 28, 2026", time: "6:00 AM - 10:00 PM", price: "$128.00", hours: 16 },
            { location: "City Center Mall", address: "456 Shopping Ave", date: "Jan 25, 2026", time: "2:00 PM - 6:00 PM", price: "$12.00", hours: 4 },
            { location: "Beach Street Parking", address: "321 Beach St", date: "Jan 20, 2026", time: "10:00 AM - 4:00 PM", price: "$24.00", hours: 6 },
          ].map((booking, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{booking.location}</h3>
                    <p className="text-sm text-muted-foreground">{booking.address}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span>{booking.date}</span>
                      <span>{booking.time}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold">{booking.price}</p>
                    <p className="text-sm text-muted-foreground">{booking.hours} hours</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-3 bg-transparent" onClick={() => startBooking(parkingSpots[i])}>
                  Book Again
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )

  // Favorites Tab Content (in Profile)
  const ProfileContent = () => (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
              <User className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold">John Doe</h2>
              <p className="text-muted-foreground">john.doe@example.com</p>
              <p className="text-sm text-muted-foreground">Member since Jan 2024</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            Saved Parking Spots
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {parkingSpots.filter(spot => favorites.includes(spot.id)).map(spot => (
              <div key={spot.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{spot.name}</p>
                    <p className="text-sm text-muted-foreground">${spot.price}/hr • {spot.distance}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => startBooking(spot)}>Book</Button>
                  <button onClick={() => toggleFavorite(spot.id)} className="text-red-500 hover:text-red-600">
                    <Heart className="h-5 w-5 fill-current" />
                  </button>
                </div>
              </div>
            ))}
            {favorites.length === 0 && (
              <p className="text-center text-muted-foreground py-4">No saved parking spots yet</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {["Payment Methods", "Notifications", "Vehicle Information", "Help & Support", "Privacy Policy"].map(item => (
            <button key={item} className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
              <span>{item}</span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          ))}
        </CardContent>
      </Card>

      <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent" onClick={onLogout}>
        Logout
      </Button>
    </div>
  )

  // Booking Modal
  const BookingModal = () => {
    if (!selectedSpot || !bookingStep) return null

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
          {bookingStep === "details" && (
            <>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Book Parking</CardTitle>
                  <button onClick={() => { setSelectedSpot(null); setBookingStep(null) }} className="text-muted-foreground hover:text-foreground">
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <h3 className="font-semibold">{selectedSpot.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedSpot.address}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{selectedSpot.rating} ({selectedSpot.reviews} reviews)</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label>Date</Label>
                    <Input 
                      type="date" 
                      className="mt-1"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Start Time</Label>
                      <Select value={bookingStartTime} onValueChange={setBookingStartTime}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {["6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"].map(time => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>End Time</Label>
                      <Select value={bookingEndTime} onValueChange={setBookingEndTime}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {["12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"].map(time => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label>Duration (hours)</Label>
                    <div className="flex items-center gap-3 mt-1">
                      <Button variant="outline" size="icon" onClick={() => setBookingHours(Math.max(1, bookingHours - 1))} className="bg-transparent">
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="text-xl font-bold w-12 text-center">{bookingHours}</span>
                      <Button variant="outline" size="icon" onClick={() => setBookingHours(bookingHours + 1)} className="bg-transparent">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">${selectedSpot.price}/hr x {bookingHours} hours</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">Service fee</span>
                    <span>$1.50</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${(calculateTotal() + 1.50).toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setBookingStep("payment")}>
                  Continue to Payment
                </Button>
              </CardContent>
            </>
          )}

          {bookingStep === "payment" && (
            <>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Payment</CardTitle>
                  <button onClick={() => setBookingStep("details")} className="text-muted-foreground hover:text-foreground">
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="font-medium">{selectedSpot.name}</p>
                  <p className="text-sm text-muted-foreground">{bookingHours} hours • ${(calculateTotal() + 1.50).toFixed(2)} total</p>
                </div>

                <div className="space-y-3">
                  <Label>Payment Method</Label>
                  <div className="space-y-2">
                    {[
                      { type: "Visa ending in 4242", icon: CreditCard },
                      { type: "Mastercard ending in 8888", icon: CreditCard },
                    ].map((method, i) => (
                      <label key={i} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50">
                        <input type="radio" name="payment" defaultChecked={i === 0} className="h-4 w-4" />
                        <method.icon className="h-5 w-5" />
                        <span>{method.type}</span>
                      </label>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Plus className="h-4 w-4 mr-2" /> Add New Card
                  </Button>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setBookingStep("confirmation")}>
                  Pay ${(calculateTotal() + 1.50).toFixed(2)}
                </Button>
              </CardContent>
            </>
          )}

          {bookingStep === "confirmation" && (
            <>
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="text-xl font-bold mb-2">Booking Confirmed!</h2>
                <p className="text-muted-foreground mb-4">Your parking spot has been reserved</p>
                
                <div className="text-left p-4 bg-slate-50 rounded-lg mb-4">
                  <h3 className="font-semibold">{selectedSpot.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedSpot.address}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {bookingDate || "Today"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {bookingHours} hours
                    </span>
                  </div>
                  <p className="font-bold mt-2">Total: ${(calculateTotal() + 1.50).toFixed(2)}</p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Navigation className="h-4 w-4 mr-2" /> Directions
                  </Button>
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white" onClick={() => { setSelectedSpot(null); setBookingStep(null); setActiveTab("bookings") }}>
                    View Booking
                  </Button>
                </div>
              </CardContent>
            </>
          )}
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-white">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack} className="bg-transparent">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Car className="h-6 w-6 text-blue-600" />
              <h1 className="text-lg font-bold">ParkEase</h1>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="bg-transparent">
            <Bell className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-4">
        {activeTab === "home" && <HomeContent />}
        {activeTab === "search" && <SearchContent />}
        {activeTab === "map" && <MapContent />}
        {activeTab === "bookings" && <BookingsContent />}
        {activeTab === "profile" && <ProfileContent />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {[
              { id: "home", icon: Home, label: "Home" },
              { id: "search", icon: Search, label: "Search" },
              { id: "map", icon: Map, label: "Map" },
              { id: "bookings", icon: Calendar, label: "Bookings" },
              { id: "profile", icon: User, label: "Profile" },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${activeTab === tab.id ? "text-blue-600" : "text-muted-foreground hover:text-foreground"}`}
              >
                <tab.icon className={`h-5 w-5 ${activeTab === tab.id ? "text-blue-600" : ""}`} />
                <span className="text-xs">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Booking Modal */}
      <BookingModal />
    </div>
  )
}

function ParkingProviderFlow({ onBack }: { onBack: () => void }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (!isAuthenticated) {
    return (
      <AuthForms
        role="parking-provider"
        onBack={onBack}
        onAuthSuccess={() => setIsAuthenticated(true)}
      />
    )
  }

  return <ParkingProviderDashboard onBack={onBack} onLogout={() => setIsAuthenticated(false)} />
}

function ParkingProviderDashboard({ onBack, onLogout }: { onBack: () => void; onLogout: () => void }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-green-600" />
              <h1 className="text-xl font-bold">ParkEase Provider</h1>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout} className="bg-transparent">
            Logout
          </Button>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome, Parking Provider</h2>
          <p className="text-muted-foreground">Manage your parking spaces and bookings</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Total Listings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">8</div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Active Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">12</div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">This Month Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">$1,845</div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Total Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">$12,340</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Your Parking Spaces</CardTitle>
              <CardDescription>Manage your listed parking spots</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Downtown Garage - Spot A1", price: "$5/hr", status: "Available", bookings: 45 },
                  { name: "Mall Parking - Level 2", price: "$3/hr", status: "Occupied", bookings: 32 },
                  { name: "Office Building - B12", price: "$8/hr", status: "Available", bookings: 28 },
                ].map((spot, i) => (
                  <div key={i} className="flex items-center justify-between border rounded-lg p-4">
                    <div>
                      <p className="font-medium">{spot.name}</p>
                      <p className="text-sm text-muted-foreground">{spot.price} | {spot.bookings} total bookings</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${spot.status === "Available" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {spot.status}
                    </span>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white">
                Add New Parking Space
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Bookings</CardTitle>
              <CardDescription>Latest reservations on your spaces</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { user: "John Smith", spot: "Downtown Garage - A1", time: "Today, 9 AM - 5 PM", amount: "$40" },
                  { user: "Sarah Johnson", spot: "Mall Parking - Level 2", time: "Today, 2 PM - 6 PM", amount: "$12" },
                  { user: "Mike Davis", spot: "Office Building - B12", time: "Tomorrow, 8 AM - 6 PM", amount: "$80" },
                ].map((booking, i) => (
                  <div key={i} className="flex items-center justify-between border rounded-lg p-4">
                    <div>
                      <p className="font-medium">{booking.user}</p>
                      <p className="text-sm text-muted-foreground">{booking.spot}</p>
                      <p className="text-xs text-muted-foreground">{booking.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-green-600">{booking.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

function AdminContent({ onBack }: { onBack: () => void }) {
  const { isAuthenticated } = useAdmin()

  if (!isAuthenticated) {
    return <AdminLogin onBack={onBack} />
  }

  return <AdminDashboard onBack={onBack} />
}

export default function Page() {
  const [selectedRole, setSelectedRole] = useState<UserRole>("selection")

  const handleBack = () => setSelectedRole("selection")

  if (selectedRole === "selection") {
    return <RoleSelection onSelectRole={setSelectedRole} />
  }

  if (selectedRole === "parking-user") {
    return <ParkingUserFlow onBack={handleBack} />
  }

  if (selectedRole === "parking-provider") {
    return <ParkingProviderFlow onBack={handleBack} />
  }

  return (
    <AdminProvider>
      <AdminContent onBack={handleBack} />
    </AdminProvider>
  )
}
