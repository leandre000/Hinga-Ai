"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { User, Home, Bell, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const [name, setName] = useState("John Doe")
  const [email, setEmail] = useState("farmer@example.com")
  const [location, setLocation] = useState("Kaduna, Nigeria")
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const router = useRouter()

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    setTimeout(() => {
      setSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }, 1200)
  }

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
    router.push('/auth/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 flex flex-col items-center py-12 px-4">
      {/* Navigation Bar */}
      <nav className="w-full max-w-2xl mx-auto flex justify-between items-center mb-8 px-2">
        <Link href="/dashboard" className="flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium">
          <Home className="w-5 h-5" /> Dashboard
        </Link>
        <Link href="/notifications" className="flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium">
          <Bell className="w-5 h-5" /> Notifications
        </Link>
        <button onClick={handleLogout} className="flex items-center gap-2 text-gray-700 hover:text-red-600 font-medium">
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </nav>
      <Card className="w-full max-w-2xl mx-auto shadow-2xl">
        <CardHeader className="flex flex-col items-center pb-0">
          <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center mb-4 mt-6">
            <User className="w-14 h-14 text-green-500" />
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900 mb-2">Your Profile</CardTitle>
          <p className="text-gray-500">Manage your personal information</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-6 mt-8" onSubmit={handleSave}>
            <div>
              <label className="block text-gray-700 font-semibold mb-1" htmlFor="name">Name</label>
              <Input
                id="name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full h-12 text-lg"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1" htmlFor="email">Email</label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full h-12 text-lg"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1" htmlFor="location">Location</label>
              <Input
                id="location"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full h-12 text-lg"
                required
              />
            </div>
            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 text-lg font-semibold"
                disabled={saving}
              >
                {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
} 