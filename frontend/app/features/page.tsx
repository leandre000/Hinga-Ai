"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Camera, Cloud, BarChart3, Smartphone, Wifi, CheckCircle, Zap, Shield, Globe, Users } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function FeaturesPage() {
  const features = [
    {
      title: "Smart Soil Analysis",
      description:
        "Real-time NPK monitoring with precision sensors and AI-powered recommendations for optimal fertilization.",
      icon: Leaf,
      color: "from-green-500 to-emerald-600",
      benefits: [
        "Real-time NPK readings",
        "Soil pH monitoring",
        "Fertilizer recommendations",
        "Historical data tracking",
      ],
    },
    {
      title: "AI Disease Detection",
      description:
        "Computer vision technology to identify crop diseases and pests from uploaded images with 95% accuracy.",
      icon: Camera,
      color: "from-blue-500 to-cyan-600",
      benefits: ["95% accuracy rate", "Early disease detection", "Treatment recommendations", "Pest identification"],
    },
    {
      title: "Weather Intelligence",
      description: "Precision weather forecasting and climate data analysis for optimal farming decisions.",
      icon: Cloud,
      color: "from-purple-500 to-indigo-600",
      benefits: ["7-day forecasts", "Rainfall predictions", "Temperature alerts", "Irrigation scheduling"],
    },
    {
      title: "Yield Analytics",
      description: "Advanced analytics and machine learning to predict and optimize your harvest potential.",
      icon: BarChart3,
      color: "from-orange-500 to-red-600",
      benefits: ["Yield predictions", "Performance tracking", "ROI analysis", "Market insights"],
    },
    {
      title: "Mobile App",
      description: "Access all features on-the-go with our intuitive mobile application for iOS and Android.",
      icon: Smartphone,
      color: "from-pink-500 to-rose-600",
      benefits: ["Offline functionality", "Push notifications", "Photo capture", "GPS field mapping"],
    },
    {
      title: "IoT Integration",
      description: "Seamless integration with IoT sensors and smart farming equipment for automated monitoring.",
      icon: Wifi,
      color: "from-teal-500 to-cyan-600",
      benefits: ["Sensor connectivity", "Automated alerts", "Remote monitoring", "Data synchronization"],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Badge className="mb-6 bg-green-100 text-green-800 px-4 py-2">
              🌱 Comprehensive Agricultural Solutions
            </Badge>

            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              Powerful Features for
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {" "}
                Smart Farming
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Discover all the tools and technologies that make AgroSenseAI the most comprehensive agricultural platform
              for modern farmers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-gray-900">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose AgroSenseAI?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built specifically for African farmers with cutting-edge technology and local expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Real-time analysis and instant recommendations" },
              { icon: Shield, title: "Secure & Reliable", desc: "Enterprise-grade security with 99.9% uptime" },
              { icon: Globe, title: "Global Reach", desc: "Serving farmers across 15+ African countries" },
              { icon: Users, title: "Expert Support", desc: "24/7 agricultural expert assistance" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Join thousands of farmers already using AgroSenseAI to transform their agricultural practices
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-medium"
                >
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/demo">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-medium bg-transparent"
                >
                  Try Demo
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
