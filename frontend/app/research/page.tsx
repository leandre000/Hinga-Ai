"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Users, Calendar, ExternalLink, Award, Microscope, TrendingUp } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function ResearchPage() {
  const papers = [
    {
      title: "AI-Powered Soil Analysis for Precision Agriculture in Sub-Saharan Africa",
      authors: "Dr. Amara Okafor, Prof. James Mwangi, Dr. Sarah Adebayo",
      journal: "Journal of Agricultural Technology",
      date: "March 2024",
      citations: 127,
      category: "Soil Science",
      abstract:
        "This study presents a novel approach to soil nutrient analysis using machine learning algorithms specifically trained on African soil samples...",
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Computer Vision for Early Disease Detection in Tropical Crops",
      authors: "Dr. Kwame Asante, Dr. Fatima Al-Rashid, Prof. David Ochieng",
      journal: "Agricultural AI Review",
      date: "February 2024",
      citations: 89,
      category: "Disease Detection",
      abstract:
        "We developed a deep learning model capable of identifying 15 common crop diseases with 95.3% accuracy using smartphone images...",
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "Climate-Smart Agriculture: Weather Prediction Models for African Farmers",
      authors: "Prof. Aisha Kone, Dr. Michael Oduya, Dr. Zara Hassan",
      journal: "Climate & Agriculture",
      date: "January 2024",
      citations: 156,
      category: "Weather Analytics",
      abstract:
        "This research introduces localized weather prediction models that improve forecast accuracy by 40% for smallholder farms...",
      color: "from-purple-500 to-indigo-600",
    },
  ]

  const projects = [
    {
      title: "Smart Irrigation Systems",
      description:
        "Developing AI-driven irrigation systems that reduce water usage by 30% while maintaining crop yields",
      status: "Ongoing",
      funding: "$2.5M",
      partners: ["University of Nairobi", "CGIAR", "Bill & Melinda Gates Foundation"],
      icon: "💧",
    },
    {
      title: "Crop Yield Prediction",
      description: "Machine learning models to predict harvest yields 3 months in advance with 85% accuracy",
      status: "Phase 2",
      funding: "$1.8M",
      partners: ["IITA", "World Bank", "African Development Bank"],
      icon: "📊",
    },
    {
      title: "Pest Management AI",
      description: "Computer vision system for early pest detection and automated treatment recommendations",
      status: "Pilot Testing",
      funding: "$3.2M",
      partners: ["FAO", "USAID", "Syngenta Foundation"],
      icon: "🔬",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-white to-indigo-50">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Badge className="mb-6 bg-indigo-100 text-indigo-800 px-4 py-2">
              🔬 Agricultural Research & Innovation
            </Badge>

            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              Advancing Agriculture Through
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {" "}
                Scientific Research
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Discover cutting-edge research, publications, and ongoing projects that are shaping the future of
              agriculture in Africa and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Research Stats */}
      <section className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "150+", label: "Research Papers", icon: FileText },
              { number: "25+", label: "Active Projects", icon: Microscope },
              { number: "500+", label: "Citations", icon: Award },
              { number: "15+", label: "Partner Universities", icon: Users },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-indigo-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Publications */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Latest Publications</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Peer-reviewed research papers from our team of agricultural scientists and AI researchers
            </p>
          </div>

          <div className="space-y-8">
            {papers.map((paper, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${paper.color} flex items-center justify-center flex-shrink-0`}
                      >
                        <FileText className="w-8 h-8 text-white" />
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <Badge className="bg-blue-100 text-blue-800">{paper.category}</Badge>
                          <div className="flex items-center text-sm text-gray-600">
                            <Calendar className="w-4 h-4 mr-1" />
                            {paper.date}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            {paper.citations} citations
                          </div>
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 mb-3">{paper.title}</h3>
                        <p className="text-gray-700 mb-3">{paper.authors}</p>
                        <p className="text-sm text-gray-600 mb-4 italic">{paper.journal}</p>
                        <p className="text-gray-600 leading-relaxed mb-6">{paper.abstract}</p>

                        <div className="flex flex-col sm:flex-row gap-4">
                          <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Read Full Paper
                          </Button>
                          <Button variant="outline">Download PDF</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Research Projects */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Active Research Projects</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ongoing research initiatives that are developing the next generation of agricultural technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mb-4 text-2xl">
                      {project.icon}
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        className={`${
                          project.status === "Ongoing"
                            ? "bg-green-100 text-green-800"
                            : project.status === "Phase 2"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {project.status}
                      </Badge>
                      <span className="text-sm font-semibold text-gray-900">{project.funding}</span>
                    </div>
                    <CardTitle className="text-xl text-gray-900">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-2">Research Partners:</h4>
                      <div className="space-y-1">
                        {project.partners.map((partner, idx) => (
                          <div key={idx} className="text-sm text-gray-600">
                            • {partner}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button variant="outline" className="w-full bg-transparent">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-bold text-white mb-6">Collaborate With Our Research Team</h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Join leading universities and research institutions in advancing agricultural science and technology
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-medium"
                >
                  Partner With Us
                </Button>
              </Link>
              <Link href="/research/publications">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-medium bg-transparent"
                >
                  View All Publications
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
