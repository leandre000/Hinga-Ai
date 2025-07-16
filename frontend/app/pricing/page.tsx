"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, X, Zap, Crown, Rocket } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "per month",
      description: "Perfect for small farms getting started with smart agriculture",
      icon: Zap,
      color: "from-green-500 to-emerald-600",
      popular: false,
      features: [
        "Basic soil analysis",
        "Weather forecasting",
        "Mobile app access",
        "Email support",
        "Up to 5 sensors",
        "Monthly reports",
      ],
      notIncluded: ["Disease detection", "Advanced analytics", "API access", "Priority support"],
    },
    {
      name: "Professional",
      price: "$79",
      period: "per month",
      description: "Comprehensive solution for medium-scale commercial farms",
      icon: Crown,
      color: "from-blue-500 to-cyan-600",
      popular: true,
      features: [
        "Advanced soil analysis",
        "AI disease detection",
        "Weather intelligence",
        "Yield predictions",
        "Up to 20 sensors",
        "Weekly reports",
        "Phone support",
        "API access",
      ],
      notIncluded: ["Custom integrations", "Dedicated support"],
    },
    {
      name: "Enterprise",
      price: "$199",
      period: "per month",
      description: "Full-scale solution for large agricultural operations",
      icon: Rocket,
      color: "from-purple-500 to-indigo-600",
      popular: false,
      features: [
        "Everything in Professional",
        "Unlimited sensors",
        "Custom integrations",
        "Advanced analytics",
        "Real-time monitoring",
        "Daily reports",
        "Dedicated support",
        "On-site training",
        "Custom development",
      ],
      notIncluded: [],
    },
  ]

  const addOns = [
    {
      name: "Additional Sensors",
      price: "$15",
      period: "per sensor/month",
      description: "Expand your monitoring capabilities",
    },
    {
      name: "Premium Support",
      price: "$50",
      period: "per month",
      description: "24/7 priority support with agricultural experts",
    },
    {
      name: "Custom Training",
      price: "$500",
      period: "per session",
      description: "On-site training for your team",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Badge className="mb-6 bg-green-100 text-green-800 px-4 py-2">💰 Transparent Pricing</Badge>

            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              Choose Your
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {" "}
                Perfect Plan
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Flexible pricing options designed to grow with your farm. Start free and upgrade as you scale your
              operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <Card
                  className={`h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${
                    plan.popular ? "ring-2 ring-blue-500" : ""
                  }`}
                >
                  <CardHeader className="text-center pb-8">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center mx-auto mb-4`}
                    >
                      <plan.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-gray-900 mb-2">{plan.name}</CardTitle>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-600 ml-2">{plan.period}</span>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                      {plan.notIncluded.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-400">
                          <X className="w-5 h-5 text-gray-300 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700"
                          : "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                      }`}
                    >
                      {plan.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Add-ons & Extensions</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Enhance your plan with additional features and services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {addOns.map((addon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{addon.name}</h3>
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-gray-900">{addon.price}</span>
                      <span className="text-gray-600 ml-1">{addon.period}</span>
                    </div>
                    <p className="text-gray-600 mb-6">{addon.description}</p>
                    <Button variant="outline" className="w-full bg-transparent">
                      Add to Plan
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Common questions about our pricing and plans</p>
          </div>

          <div className="space-y-8">
            {[
              {
                question: "Can I change my plan at any time?",
                answer:
                  "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate the billing accordingly.",
              },
              {
                question: "Is there a free trial available?",
                answer: "Yes, we offer a 14-day free trial for all plans. No credit card required to start your trial.",
              },
              {
                question: "What happens if I exceed my sensor limit?",
                answer:
                  "You can easily add more sensors through our add-on pricing, or upgrade to a higher plan for better value.",
              },
              {
                question: "Do you offer discounts for annual billing?",
                answer: "Yes, we offer a 20% discount when you choose annual billing for any of our plans.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
              >
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Farm?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Start your free trial today and see how AgroSenseAI can boost your agricultural productivity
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
