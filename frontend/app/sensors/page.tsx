"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Leaf, Wifi, Battery, Thermometer, Droplets, CheckCircle, Zap, Shield, Smartphone } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function SensorsPage() {
  const sensors = [
    {
      name: "NPK Soil Sensor Pro",
      description: "Professional-grade soil nutrient monitoring with real-time NPK readings",
      price: "$299",
      features: ["Real-time NPK monitoring", "Wireless connectivity", "5-year battery life", "Weather resistant"],
      image: "🌱",
      color: "from-green-500 to-emerald-600",
    },
    {
      name: "Weather Station Plus",
      description: "Complete weather monitoring system for precision agriculture",
      price: "$599",
      features: ["Temperature & humidity", "Rainfall measurement", "Wind speed & direction", "Solar radiation"],
      image: "🌤️",
      color: "from-blue-500 to-cyan-600",
    },
    {
      name: "Soil Moisture Monitor",
      description: "Advanced soil moisture and temperature monitoring system",
      price: "$199",
      features: ["Multi-depth monitoring", "Irrigation alerts", "Mobile notifications", "Easy installation"],
      image: "💧",
      color: "from-purple-500 to-indigo-600",
    },
  ]

  const specifications = [
    { label: "Operating Temperature", value: "-20°C to +70°C" },
    { label: "Battery Life", value: "5+ years" },
    { label: "Connectivity", value: "LoRaWAN, WiFi, 4G" },
    { label: "Measurement Accuracy", value: "±2%" },
    { label: "Data Transmission", value: "Every 15 minutes" },
    { label: "Weather Rating", value: "IP67 Waterproof" },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Badge className="mb-6 bg-green-100 text-green-800 px-4 py-2">🔬 Professional IoT Sensors</Badge>

            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              Smart Sensors for
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {" "}
                Precision Agriculture
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Professional-grade IoT sensors that provide real-time data on soil conditions, weather patterns, and crop
              health for data-driven farming decisions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Live Sensor Demo */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Live Sensor Data</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See real-time data from our sensors deployed in farms across Africa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: Leaf,
                label: "Nitrogen (N)",
                value: "82%",
                status: "Optimal",
                color: "text-green-600",
                bg: "bg-green-100",
              },
              {
                icon: Droplets,
                label: "Soil Moisture",
                value: "65%",
                status: "Good",
                color: "text-blue-600",
                bg: "bg-blue-100",
              },
              {
                icon: Thermometer,
                label: "Temperature",
                value: "28°C",
                status: "Normal",
                color: "text-orange-600",
                bg: "bg-orange-100",
              },
              {
                icon: Battery,
                label: "Battery Level",
                value: "94%",
                status: "Excellent",
                color: "text-purple-600",
                bg: "bg-purple-100",
              },
            ].map((sensor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
              >
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${sensor.bg} rounded-xl flex items-center justify-center`}>
                        <sensor.icon className={`w-6 h-6 ${sensor.color}`} />
                      </div>
                      <Badge className={`${sensor.bg} ${sensor.color} border-0`}>{sensor.status}</Badge>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{sensor.label}</h3>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{sensor.value}</div>
                    <Progress value={Number.parseInt(sensor.value)} className="h-2" />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sensor Products */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Professional Sensor Solutions</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from our range of professional IoT sensors designed for African farming conditions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sensors.map((sensor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader className="text-center">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${sensor.color} flex items-center justify-center mx-auto mb-4 text-4xl`}
                    >
                      {sensor.image}
                    </div>
                    <CardTitle className="text-xl text-gray-900">{sensor.name}</CardTitle>
                    <div className="text-3xl font-bold text-gray-900">{sensor.price}</div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-6 leading-relaxed">{sensor.description}</p>
                    <ul className="space-y-2 mb-6">
                      {sensor.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                      Order Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Technical Specifications</h2>
              <p className="text-xl text-gray-600 mb-8">
                Built to withstand harsh African weather conditions while providing accurate, reliable data.
              </p>

              <div className="space-y-4">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-700 font-medium">{spec.label}</span>
                    <span className="text-gray-900 font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: Wifi, title: "Wireless Connectivity", desc: "LoRaWAN, WiFi, 4G support" },
                { icon: Shield, title: "Weatherproof", desc: "IP67 rated for all conditions" },
                { icon: Zap, title: "Long Battery Life", desc: "5+ years on single charge" },
                { icon: Smartphone, title: "Mobile App", desc: "Real-time monitoring & alerts" },
              ].map((feature, index) => (
                <Card key={index} className="border-0 shadow-lg text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Upgrade Your Farm?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Get professional IoT sensors and start making data-driven farming decisions today
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-medium"
                >
                  Order Sensors
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-medium bg-transparent"
                >
                  Contact Sales
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
