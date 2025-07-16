"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Leaf,
  Camera,
  Cloud,
  BarChart3,
  TrendingUp,
  Droplets,
  Sun,
  Thermometer,
  Wind,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Settings,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Bug,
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
import { motion, AnimatePresence } from "framer-motion"
import { AgriculturalLoader } from "@/components/agricultural-loader"
import { useRouter } from "next/navigation"

// Sample data
const soilData = [
  { name: "Jan", nitrogen: 65, phosphorus: 45, potassium: 55 },
  { name: "Feb", nitrogen: 70, phosphorus: 50, potassium: 60 },
  { name: "Mar", nitrogen: 75, phosphorus: 55, potassium: 65 },
  { name: "Apr", nitrogen: 80, phosphorus: 60, potassium: 70 },
  { name: "May", nitrogen: 85, phosphorus: 65, potassium: 75 },
  { name: "Jun", nitrogen: 82, phosphorus: 68, potassium: 78 },
]

const yieldData = [
  { name: "Week 1", yield: 120, target: 100 },
  { name: "Week 2", yield: 135, target: 110 },
  { name: "Week 3", yield: 148, target: 120 },
  { name: "Week 4", yield: 162, target: 130 },
]

const cropHealthData = [
  { name: "Healthy", value: 75, color: "#22C55E" },
  { name: "At Risk", value: 20, color: "#F59E0B" },
  { name: "Diseased", value: 5, color: "#EF4444" },
]

const weatherData = [
  { name: "Mon", temp: 28, humidity: 65, rainfall: 2 },
  { name: "Tue", temp: 30, humidity: 70, rainfall: 0 },
  { name: "Wed", temp: 32, humidity: 68, rainfall: 5 },
  { name: "Thu", temp: 29, humidity: 72, rainfall: 8 },
  { name: "Fri", temp: 27, humidity: 75, rainfall: 12 },
  { name: "Sat", temp: 26, humidity: 78, rainfall: 15 },
  { name: "Sun", temp: 28, humidity: 70, rainfall: 3 },
]

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <AgriculturalLoader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50 lg:hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">AgroSenseAI</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <nav className="space-y-2">
                <Button variant="ghost" className="w-full justify-start">
                  <BarChart3 className="w-5 h-5 mr-3" />
                  Dashboard
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Leaf className="w-5 h-5 mr-3" />
                  Soil Analysis
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Camera className="w-5 h-5 mr-3" />
                  Disease Detection
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Cloud className="w-5 h-5 mr-3" />
                  Weather
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Settings className="w-5 h-5 mr-3" />
                  Settings
                </Button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification Drawer */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-1/2 bg-white/90 shadow-2xl z-50 flex flex-col"
            style={{ backdropFilter: 'blur(8px)' }}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white/80">
              <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowNotifications(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Today */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Today</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-4 rounded-lg transition-colors duration-200 cursor-pointer hover:bg-orange-100/70 group">
                    <div className="w-3 h-3 bg-orange-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-base font-semibold group-hover:text-orange-700">Low Nitrogen Detected</p>
                      <p className="text-sm text-gray-600">Field A - 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 rounded-lg transition-colors duration-200 cursor-pointer hover:bg-blue-100/70 group">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-base font-semibold group-hover:text-blue-700">Rain Expected</p>
                      <p className="text-sm text-gray-600">Tomorrow - 15mm</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Yesterday */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Yesterday</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-4 rounded-lg transition-colors duration-200 cursor-pointer hover:bg-green-100/70 group">
                    <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-base font-semibold group-hover:text-green-700">Optimal Planting Time</p>
                      <p className="text-sm text-gray-600">Field B - 1 day ago</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Earlier */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Earlier</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-4 rounded-lg transition-colors duration-200 cursor-pointer hover:bg-red-100/70 group">
                    <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-base font-semibold group-hover:text-red-700">Pest Alert: Aphids Detected</p>
                      <p className="text-sm text-gray-600">Field C - 3 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 rounded-lg transition-colors duration-200 cursor-pointer hover:bg-yellow-100/70 group">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-base font-semibold group-hover:text-yellow-700">Fertilizer Application Reminder</p>
                      <p className="text-sm text-gray-600">Field D - 5 days ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="lg:ml-0">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)} className="lg:hidden">
                  <Menu className="w-5 h-5" />
                </Button>

                <div className="hidden lg:flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">AgroSenseAI</span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">Kaduna, Nigeria</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" onClick={() => setShowNotifications(true)}>
                  <Bell className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => router.push('/profile')}>
                  <User className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => {
                  // Clear auth tokens (if any)
                  if (typeof window !== 'undefined') {
                    localStorage.removeItem('token')
                    localStorage.removeItem('user')
                  }
                  // Optionally show a toast here
                  router.push('/auth/login')
                }}>
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, John! 🌱</h1>
              <p className="text-gray-600">Here's what's happening with your farm today</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100 text-sm">Soil Health</p>
                        <p className="text-2xl font-bold">85%</p>
                        <div className="flex items-center mt-2">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span className="text-sm">+5% from last week</span>
                        </div>
                      </div>
                      <Leaf className="w-8 h-8 text-green-200" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100 text-sm">Crop Health</p>
                        <p className="text-2xl font-bold">92%</p>
                        <div className="flex items-center mt-2">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          <span className="text-sm">Excellent condition</span>
                        </div>
                      </div>
                      <Camera className="w-8 h-8 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Card className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-orange-100 text-sm">Weather Alert</p>
                        <p className="text-2xl font-bold">28°C</p>
                        <div className="flex items-center mt-2">
                          <Droplets className="w-4 h-4 mr-1" />
                          <span className="text-sm">Rain expected</span>
                        </div>
                      </div>
                      <Sun className="w-8 h-8 text-orange-200" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Card className="bg-gradient-to-r from-red-500 to-pink-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-red-100 text-sm">Pest Alert</p>
                        <p className="text-2xl font-bold">3 Areas</p>
                        <div className="flex items-center mt-2">
                          <AlertTriangle className="w-4 h-4 mr-1" />
                          <span className="text-sm">Aphids detected</span>
                        </div>
                      </div>
                      <Bug className="w-8 h-8 text-red-200" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <Card className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm">Yield Forecast</p>
                        <p className="text-2xl font-bold">+40%</p>
                        <div className="flex items-center mt-2">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span className="text-sm">Above target</span>
                        </div>
                      </div>
                      <BarChart3 className="w-8 h-8 text-purple-200" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Main Dashboard Tabs */}
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="soil">Soil Analysis</TabsTrigger>
                <TabsTrigger value="crops">Crop Health</TabsTrigger>
                <TabsTrigger value="pest">Pest Control</TabsTrigger>
                <TabsTrigger value="weather">Weather</TabsTrigger>
                <TabsTrigger value="recommendations">AI Insights</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Soil NPK Levels */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Leaf className="w-5 h-5 mr-2 text-green-600" />
                          Soil NPK Levels
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <LineChart data={soilData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="nitrogen" stroke="#22C55E" strokeWidth={2} />
                            <Line type="monotone" dataKey="phosphorus" stroke="#3B82F6" strokeWidth={2} />
                            <Line type="monotone" dataKey="potassium" stroke="#F59E0B" strokeWidth={2} />
                          </LineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Yield Performance */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
                          Yield Performance
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart data={yieldData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="yield" fill="#22C55E" />
                            <Bar dataKey="target" fill="#94A3B8" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Crop Health Distribution */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Camera className="w-5 h-5 mr-2 text-purple-600" />
                          Crop Health
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                          <PieChart>
                            <Pie
                              data={cropHealthData}
                              cx="50%"
                              cy="50%"
                              innerRadius={40}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {cropHealthData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="mt-4 space-y-2">
                          {cropHealthData.map((item, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                                <span className="text-sm">{item.name}</span>
                              </div>
                              <span className="text-sm font-medium">{item.value}%</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Recent Alerts */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
                          Recent Alerts
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Low Nitrogen Detected</p>
                            <p className="text-xs text-gray-600">Field A - 2 hours ago</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Rain Expected</p>
                            <p className="text-xs text-gray-600">Tomorrow - 15mm</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Optimal Planting Time</p>
                            <p className="text-xs text-gray-600">Field B - Next week</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Quick Actions */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button className="w-full justify-start bg-green-600 hover:bg-green-700">
                          <Camera className="w-4 h-4 mr-2" />
                          Scan Crop Disease
                        </Button>
                        <Button className="w-full justify-start bg-red-600 hover:bg-red-700">
                          <Bug className="w-4 h-4 mr-2" />
                          Detect Pests
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          <Leaf className="w-4 h-4 mr-2" />
                          Test Soil NPK
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          <Cloud className="w-4 h-4 mr-2" />
                          Weather Forecast
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          Generate Report
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </TabsContent>

              {/* Soil Analysis Tab */}
              <TabsContent value="soil" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-green-600">Nitrogen (N)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold mb-2">82%</div>
                      <Progress value={82} className="mb-4" />
                      <Badge className="bg-green-100 text-green-800">Optimal</Badge>
                      <p className="text-sm text-gray-600 mt-2">
                        Nitrogen levels are within the optimal range for crop growth.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-blue-600">Phosphorus (P)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold mb-2">68%</div>
                      <Progress value={68} className="mb-4" />
                      <Badge className="bg-yellow-100 text-yellow-800">Moderate</Badge>
                      <p className="text-sm text-gray-600 mt-2">
                        Consider adding phosphorus-rich fertilizer next season.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-orange-600">Potassium (K)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold mb-2">78%</div>
                      <Progress value={78} className="mb-4" />
                      <Badge className="bg-green-100 text-green-800">Good</Badge>
                      <p className="text-sm text-gray-600 mt-2">Potassium levels support healthy plant development.</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>NPK Trend Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <AreaChart data={soilData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="nitrogen"
                          stackId="1"
                          stroke="#22C55E"
                          fill="#22C55E"
                          fillOpacity={0.6}
                        />
                        <Area
                          type="monotone"
                          dataKey="phosphorus"
                          stackId="2"
                          stroke="#3B82F6"
                          fill="#3B82F6"
                          fillOpacity={0.6}
                        />
                        <Area
                          type="monotone"
                          dataKey="potassium"
                          stackId="3"
                          stroke="#F59E0B"
                          fill="#F59E0B"
                          fillOpacity={0.6}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Crop Health Tab */}
              <TabsContent value="crops" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                        Healthy Crops
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-600 mb-2">75%</div>
                      <p className="text-gray-600">of your crops are in excellent health</p>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Maize</span>
                          <span className="text-sm font-medium">85%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Tomatoes</span>
                          <span className="text-sm font-medium">90%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Beans</span>
                          <span className="text-sm font-medium">70%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <AlertTriangle className="w-5 h-5 mr-2 text-yellow-600" />
                        At Risk
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-yellow-600 mb-2">20%</div>
                      <p className="text-gray-600">require immediate attention</p>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Pest Detection</span>
                          <Badge className="bg-yellow-100 text-yellow-800">3 areas</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Nutrient Deficiency</span>
                          <Badge className="bg-yellow-100 text-yellow-800">2 areas</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <X className="w-5 h-5 mr-2 text-red-600" />
                        Diseased
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-red-600 mb-2">5%</div>
                      <p className="text-gray-600">need urgent treatment</p>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Leaf Blight</span>
                          <Badge className="bg-red-100 text-red-800">1 area</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Root Rot</span>
                          <Badge className="bg-red-100 text-red-800">1 area</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Disease Detection History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium">Healthy Maize Detected</p>
                            <p className="text-sm text-gray-600">Field A - 2 hours ago</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Healthy</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <AlertTriangle className="w-5 h-5 text-yellow-600" />
                          <div>
                            <p className="font-medium">Early Blight Symptoms</p>
                            <p className="text-sm text-gray-600">Field B - 1 day ago</p>
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">At Risk</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <X className="w-5 h-5 text-red-600" />
                          <div>
                            <p className="font-medium">Severe Leaf Spot</p>
                            <p className="text-sm text-gray-600">Field C - 3 days ago</p>
                          </div>
                        </div>
                        <Badge className="bg-red-100 text-red-800">Diseased</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Pest Analysis Tab */}
              <TabsContent value="pest" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Bug className="w-5 h-5 mr-2 text-red-600" />
                        Active Threats
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-red-600 mb-2">3</div>
                      <p className="text-gray-600">pest types detected</p>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Aphids</span>
                          <Badge className="bg-red-100 text-red-800">High</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Caterpillars</span>
                          <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Whiteflies</span>
                          <Badge className="bg-orange-100 text-orange-800">Low</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                        Treated Areas
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
                      <p className="text-gray-600">of affected areas treated</p>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Field A</span>
                          <Badge className="bg-green-100 text-green-800">Treated</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Field B</span>
                          <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
                        Prevention Score
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-orange-600 mb-2">72%</div>
                      <p className="text-gray-600">preventive measures active</p>
                      <div className="mt-4">
                        <Progress value={72} className="mb-2" />
                        <p className="text-sm text-gray-600">Improve with companion planting</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Pest Detections</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Bug className="w-5 h-5 text-red-600" />
                          <div>
                            <p className="font-medium">Aphid Infestation</p>
                            <p className="text-sm text-gray-600">Field A - 2 hours ago</p>
                          </div>
                        </div>
                        <Badge className="bg-red-100 text-red-800">High Risk</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Bug className="w-5 h-5 text-yellow-600" />
                          <div>
                            <p className="font-medium">Caterpillar Activity</p>
                            <p className="text-sm text-gray-600">Field B - 1 day ago</p>
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">Medium Risk</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium">Treatment Successful</p>
                            <p className="text-sm text-gray-600">Field C - 3 days ago</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Resolved</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Weather Tab */}
              <TabsContent value="weather" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Temperature</p>
                          <p className="text-2xl font-bold">28°C</p>
                        </div>
                        <Thermometer className="w-8 h-8 text-orange-500" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Humidity</p>
                          <p className="text-2xl font-bold">72%</p>
                        </div>
                        <Droplets className="w-8 h-8 text-blue-500" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Wind Speed</p>
                          <p className="text-2xl font-bold">12 km/h</p>
                        </div>
                        <Wind className="w-8 h-8 text-gray-500" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">UV Index</p>
                          <p className="text-2xl font-bold">7</p>
                        </div>
                        <Sun className="w-8 h-8 text-yellow-500" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>7-Day Weather Forecast</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weatherData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis yAxisId="temp" orientation="left" />
                        <YAxis yAxisId="rain" orientation="right" />
                        <Tooltip />
                        <Legend />
                        <Line
                          yAxisId="temp"
                          type="monotone"
                          dataKey="temp"
                          stroke="#F59E0B"
                          strokeWidth={2}
                          name="Temperature (°C)"
                        />
                        <Line
                          yAxisId="rain"
                          type="monotone"
                          dataKey="rainfall"
                          stroke="#3B82F6"
                          strokeWidth={2}
                          name="Rainfall (mm)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* AI Recommendations Tab */}
              <TabsContent value="recommendations" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Leaf className="w-5 h-5 mr-2 text-green-600" />
                        Soil Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium text-green-800 mb-2">Nitrogen Management</h4>
                        <p className="text-sm text-green-700">
                          Your nitrogen levels are optimal. Continue current fertilization schedule.
                        </p>
                      </div>

                      <div className="p-4 bg-yellow-50 rounded-lg">
                        <h4 className="font-medium text-yellow-800 mb-2">Phosphorus Boost</h4>
                        <p className="text-sm text-yellow-700">
                          Consider adding 20kg/ha of phosphorus fertilizer in the next application.
                        </p>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-2">Soil pH Balance</h4>
                        <p className="text-sm text-blue-700">
                          Test soil pH levels. Consider lime application if pH is below 6.0.
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Camera className="w-5 h-5 mr-2 text-purple-600" />
                        Crop Care Tips
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg">
                        <h4 className="font-medium text-purple-800 mb-2">Disease Prevention</h4>
                        <p className="text-sm text-purple-700">
                          Apply preventive fungicide spray before the rainy season starts.
                        </p>
                      </div>

                      <div className="p-4 bg-orange-50 rounded-lg">
                        <h4 className="font-medium text-orange-800 mb-2">Pest Control</h4>
                        <p className="text-sm text-orange-700">
                          Monitor for aphids. Use neem oil spray as organic treatment option.
                        </p>
                      </div>

                      <div className="p-4 bg-teal-50 rounded-lg">
                        <h4 className="font-medium text-teal-800 mb-2">Harvest Timing</h4>
                        <p className="text-sm text-teal-700">
                          Maize will be ready for harvest in approximately 3-4 weeks.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Cloud className="w-5 h-5 mr-2 text-blue-600" />
                      Weather-Based Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-2">Irrigation Schedule</h4>
                        <p className="text-sm text-blue-700 mb-3">
                          Rain expected tomorrow (15mm). Skip irrigation for 2 days.
                        </p>
                        <div className="flex items-center text-xs text-blue-600">
                          <Clock className="w-3 h-3 mr-1" />
                          Next irrigation: Thursday
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 rounded-lg">
                        <h4 className="font-medium text-yellow-800 mb-2">Field Activities</h4>
                        <p className="text-sm text-yellow-700 mb-3">
                          Ideal conditions for fertilizer application this weekend.
                        </p>
                        <div className="flex items-center text-xs text-yellow-600">
                          <Sun className="w-3 h-3 mr-1" />
                          Best time: Saturday morning
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
