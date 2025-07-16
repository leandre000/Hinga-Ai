"use client"

import Link from "next/link"
import { Leaf, Twitter, Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-white/10">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">AgroSenseAI</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Empowering African farmers with AI-powered agricultural solutions for sustainable and profitable farming.
            </p>
            <div className="flex space-x-4">
              <Button size="icon" variant="ghost" className="text-white/70 hover:text-green-400 hover:bg-white/10">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" className="text-white/70 hover:text-green-400 hover:bg-white/10">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" className="text-white/70 hover:text-green-400 hover:bg-white/10">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" className="text-white/70 hover:text-green-400 hover:bg-white/10">
                <Linkedin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Products</h3>
            <div className="space-y-2">
              <Link href="/features" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Smart Sensors
              </Link>
              <Link href="/analytics" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Analytics Dashboard
              </Link>
              <Link href="/demo" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                AI Disease Detection
              </Link>
              <Link href="/sensors" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Soil Monitoring
              </Link>
              <Link href="/pricing" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Weather Forecasting
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Resources</h3>
            <div className="space-y-2">
              <Link href="/learn" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Learning Center
              </Link>
              <Link href="/research" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Research Papers
              </Link>
              <Link href="/demo" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Case Studies
              </Link>
              <Link href="/learn" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Best Practices
              </Link>
              <Link href="/research" className="block text-white/70 hover:text-green-400 text-sm transition-colors">
                Documentation
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-white/70 text-sm">
                <Mail className="w-4 h-4" />
                <span>support@agrosenseai.com</span>
              </div>
              <div className="flex items-center space-x-2 text-white/70 text-sm">
                <Phone className="w-4 h-4" />
                <span>+254 700 123 456</span>
              </div>
              <div className="flex items-center space-x-2 text-white/70 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Kigali,Rwanda</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-2">
              <h4 className="text-white text-sm font-medium">Stay Updated</h4>
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm"
                />
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                >
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/70 text-sm">© 2024 AgroSenseAI. All rights reserved.</div>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-white/70 hover:text-green-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-white/70 hover:text-green-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-white/70 hover:text-green-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
