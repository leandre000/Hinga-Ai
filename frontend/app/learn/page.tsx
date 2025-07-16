"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Users, Play, Clock, Star, BookOpen, Video, Download } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function LearnPage() {
  const courses = [
    {
      title: "Introduction to Smart Farming",
      description: "Learn the basics of precision agriculture and how AI can transform your farm",
      duration: "2 hours",
      level: "Beginner",
      rating: 4.8,
      students: 1250,
      image: "🌱",
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Soil Health Management",
      description: "Master NPK analysis, soil testing, and fertilizer optimization techniques",
      duration: "3 hours",
      level: "Intermediate",
      rating: 4.9,
      students: 890,
      image: "🌍",
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "Disease Detection & Prevention",
      description: "Identify crop diseases early and implement effective treatment strategies",
      duration: "2.5 hours",
      level: "Intermediate",
      rating: 4.7,
      students: 650,
      image: "🔬",
      color: "from-purple-500 to-indigo-600",
    },
  ]

  const resources = [
    {
      title: "Farming Best Practices Guide",
      type: "PDF Guide",
      description: "Comprehensive guide to modern farming techniques for African farmers",
      icon: FileText,
      downloads: "5.2K",
    },
    {
      title: "Crop Disease Identification Chart",
      type: "Visual Guide",
      description: "Visual reference for identifying common crop diseases and pests",
      icon: FileText,
      downloads: "3.8K",
    },
    {
      title: "Seasonal Planting Calendar",
      type: "Calendar",
      description: "Optimal planting times for different crops across African regions",
      icon: FileText,
      downloads: "4.1K",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-white to-purple-50">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Badge className="mb-6 bg-purple-100 text-purple-800 px-4 py-2">📚 Agricultural Education Hub</Badge>

            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              Learn Smart
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                {" "}
                Farming Techniques
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Master modern agricultural techniques with our comprehensive courses, guides, and resources designed
              specifically for African farmers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Featured Courses</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Learn from agricultural experts and transform your farming practices
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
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
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${course.color} flex items-center justify-center mb-4 text-2xl`}
                    >
                      {course.image}
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        {course.level}
                      </Badge>
                      <div className="flex items-center text-sm text-gray-600">
                        <Star className="w-4 h-4 text-yellow-500 mr-1" />
                        {course.rating}
                      </div>
                    </div>
                    <CardTitle className="text-xl text-gray-900">{course.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 leading-relaxed">{course.description}</p>

                    <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {course.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {course.students} students
                      </div>
                    </div>

                    <Button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700">
                      <Play className="w-4 h-4 mr-2" />
                      Start Course
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Resources */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Free Learning Resources</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Download our comprehensive guides and resources to enhance your farming knowledge
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <resource.icon className="w-8 h-8 text-green-600" />
                    </div>

                    <Badge className="mb-4 bg-blue-100 text-blue-800">{resource.type}</Badge>

                    <h3 className="text-xl font-bold text-gray-900 mb-4">{resource.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{resource.description}</p>

                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center text-sm text-gray-600">
                        <Download className="w-4 h-4 mr-1" />
                        {resource.downloads} downloads
                      </div>
                    </div>

                    <Button variant="outline" className="w-full bg-transparent">
                      <Download className="w-4 h-4 mr-2" />
                      Download Free
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Learning Paths</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Structured learning journeys to master specific agricultural skills
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Beginner Farmer Path",
                description: "Start your journey with fundamental farming concepts and modern techniques",
                courses: 5,
                duration: "12 hours",
                icon: BookOpen,
                color: "from-green-500 to-emerald-600",
              },
              {
                title: "Advanced Analytics Path",
                description: "Master data-driven farming with advanced analytics and AI tools",
                courses: 7,
                duration: "18 hours",
                icon: Video,
                color: "from-blue-500 to-cyan-600",
              },
            ].map((path, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${path.color} flex items-center justify-center mb-6`}
                    >
                      <path.icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{path.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{path.description}</p>

                    <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                      <div>{path.courses} courses</div>
                      <div>{path.duration} total</div>
                    </div>

                    <Button className={`w-full bg-gradient-to-r ${path.color} hover:opacity-90`}>
                      Start Learning Path
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Learning?</h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Join thousands of farmers who have transformed their practices through our educational programs
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-medium"
                >
                  Start Learning Today
                </Button>
              </Link>
              <Link href="/demo">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-medium bg-transparent"
                >
                  Browse All Courses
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
