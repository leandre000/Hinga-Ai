"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
  Leaf,
  Camera,
  Upload,
  Scan,
  CheckCircle,
  Play,
  Pause,
  RotateCcw,
  Bug,
  ImageIcon,
  FileImage,
  X,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function DemoPage() {
  const [activeDemo, setActiveDemo] = useState("soil")
  const [isScanning, setIsScanning] = useState(false)
  const [scanComplete, setScanComplete] = useState(false)
  const [cameraActive, setCameraActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleScan = () => {
    setIsScanning(true)
    setScanComplete(false)

    setTimeout(() => {
      setIsScanning(false)
      setScanComplete(true)
    }, 3000)
  }

  const resetDemo = () => {
    setIsScanning(false)
    setScanComplete(false)
    setCameraActive(false)
    setUploadedImage(null)
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
      // Fallback to regular scan if camera access fails
      handleScan()
    }
  }

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas")
      canvas.width = videoRef.current.videoWidth
      canvas.height = videoRef.current.videoHeight
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0)
        const imageData = canvas.toDataURL("image/jpeg")
        setUploadedImage(imageData)
      }
    }
    stopCamera()
    handleScan()
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach((track) => track.stop())
      videoRef.current.srcObject = null
    }
    setCameraActive(false)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
        handleScan()
      }
      reader.readAsDataURL(file)
    }
  }

  const useSampleImage = () => {
    // Simulate using a sample image
    setUploadedImage("/placeholder.svg?height=300&width=400")
    handleScan()
  }

  const tabs = [
    {
      id: "soil",
      label: "Soil Analysis",
      icon: Leaf,
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
      textColor: "text-green-400",
    },
    {
      id: "disease",
      label: "Disease Detection",
      icon: Camera,
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      textColor: "text-blue-400",
    },
    {
      id: "pest",
      label: "Pest Detection",
      icon: Bug,
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
      textColor: "text-orange-400",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-emerald-900">
      <Navbar />

      {/* Demo Content */}
      <main className="pt-20 container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-6">Experience AgroSenseAI Live Demo</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Try our AI-powered agricultural tools and see how they can transform your farming practices
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Custom Tab Navigation */}
          <div className="relative mb-8">
            <div className="flex bg-white/5 backdrop-blur-sm rounded-2xl p-2 border border-white/10">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const isActive = activeDemo === tab.id

                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => {
                      setActiveDemo(tab.id)
                      resetDemo()
                    }}
                    className={`
                      relative flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-xl
                      font-medium text-lg transition-all duration-300 ease-out
                      ${isActive ? "text-white shadow-lg" : "text-white/60 hover:text-white/80 hover:bg-white/5"}
                    `}
                    whileHover={{ scale: isActive ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Active background */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className={`
                          absolute inset-0 rounded-xl
                          bg-gradient-to-r ${tab.color}
                          shadow-lg shadow-black/20
                        `}
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Tab content */}
                    <div className="relative z-10 flex items-center gap-3">
                      <motion.div
                        animate={{
                          scale: isActive ? 1.1 : 1,
                          rotate: isActive ? [0, -10, 10, 0] : 0,
                        }}
                        transition={{
                          duration: 0.3,
                          rotate: { duration: 0.6, ease: "easeInOut" },
                        }}
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>
                      <span className="hidden sm:block">{tab.label}</span>
                    </div>

                    {/* Glow effect for active tab */}
                    {isActive && (
                      <motion.div
                        className={`
                          absolute inset-0 rounded-xl
                          bg-gradient-to-r ${tab.color}
                          opacity-20 blur-xl
                        `}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.2 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Tab Content with AnimatePresence */}
          <AnimatePresence mode="wait">
            {/* Soil Analysis Demo */}
            {activeDemo === "soil" && (
              <motion.div
                key="soil"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {/* Demo Interface */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Leaf className="w-6 h-6 mr-2 text-green-400" />
                        NPK Soil Analysis Demo
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {!cameraActive ? (
                        <div className="text-center">
                          <div className="w-32 h-32 mx-auto mb-6 relative">
                            <div className="w-full h-full bg-gradient-to-br from-green-400/20 to-emerald-500/20 rounded-full flex items-center justify-center border-2 border-green-400/30">
                              {isScanning ? (
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                                  className="w-16 h-16 border-4 border-green-400 border-t-transparent rounded-full"
                                />
                              ) : (
                                <Scan className="w-16 h-16 text-green-400" />
                              )}
                            </div>
                          </div>

                          <div className="space-y-4">
                            <Button
                              onClick={startCamera}
                              disabled={isScanning}
                              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 w-full"
                            >
                              <Camera className="w-4 h-4 mr-2" />
                              Start Camera Analysis
                            </Button>

                            <Button
                              onClick={handleScan}
                              disabled={isScanning}
                              variant="outline"
                              className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                            >
                              {isScanning ? (
                                <>
                                  <Pause className="w-4 h-4 mr-2" />
                                  Scanning Soil...
                                </>
                              ) : (
                                <>
                                  <Play className="w-4 h-4 mr-2" />
                                  Use Sample Data
                                </>
                              )}
                            </Button>

                            {scanComplete && (
                              <Button
                                onClick={resetDemo}
                                variant="outline"
                                className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                              >
                                <RotateCcw className="w-4 h-4 mr-2" />
                                Reset Demo
                              </Button>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="text-center">
                          <div className="relative mb-6">
                            <video
                              ref={videoRef}
                              autoPlay
                              playsInline
                              className="w-full h-64 bg-black rounded-lg object-cover"
                            />
                            <div className="absolute inset-0 border-2 border-green-400 rounded-lg pointer-events-none">
                              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-green-400 rounded-lg"></div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <p className="text-white/70 text-sm">Position soil sample in the center frame</p>
                            <div className="flex space-x-4">
                              <Button
                                onClick={captureImage}
                                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 flex-1"
                              >
                                <Camera className="w-4 h-4 mr-2" />
                                Capture & Analyze
                              </Button>
                              <Button
                                onClick={stopCamera}
                                variant="outline"
                                className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}

                      {uploadedImage && (
                        <div className="mt-4">
                          <img
                            src={uploadedImage || "/placeholder.svg"}
                            alt="Captured soil sample"
                            className="w-full h-32 object-cover rounded-lg border border-white/20"
                          />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Results Panel */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Analysis Results</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {!scanComplete && !isScanning && (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Leaf className="w-8 h-8 text-white/50" />
                          </div>
                          <p className="text-white/70">Start camera or use sample data to begin analysis</p>
                        </div>
                      )}

                      {isScanning && (
                        <div className="space-y-4">
                          <div className="text-white/70 text-sm">Analyzing soil composition...</div>
                          <Progress value={33} className="mb-2" />
                          <div className="text-white/70 text-sm">Reading NPK levels...</div>
                          <Progress value={66} className="mb-2" />
                          <div className="text-white/70 text-sm">Generating recommendations...</div>
                          <Progress value={90} />
                        </div>
                      )}

                      {scanComplete && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6 }}
                          className="space-y-4"
                        >
                          <div className="grid grid-cols-3 gap-4">
                            <div className="bg-green-500/20 rounded-lg p-4 border border-green-500/30">
                              <div className="text-green-300 text-sm mb-1">Nitrogen (N)</div>
                              <div className="text-2xl font-bold text-white">82%</div>
                              <Badge className="bg-green-500/20 text-green-300 mt-2">Optimal</Badge>
                            </div>

                            <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/30">
                              <div className="text-blue-300 text-sm mb-1">Phosphorus (P)</div>
                              <div className="text-2xl font-bold text-white">68%</div>
                              <Badge className="bg-yellow-500/20 text-yellow-300 mt-2">Moderate</Badge>
                            </div>

                            <div className="bg-orange-500/20 rounded-lg p-4 border border-orange-500/30">
                              <div className="text-orange-300 text-sm mb-1">Potassium (K)</div>
                              <div className="text-2xl font-bold text-white">78%</div>
                              <Badge className="bg-green-500/20 text-green-300 mt-2">Good</Badge>
                            </div>
                          </div>

                          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                            <h4 className="text-white font-medium mb-2 flex items-center">
                              <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                              AI Recommendations
                            </h4>
                            <ul className="text-white/70 text-sm space-y-1">
                              <li>• Nitrogen levels are optimal - maintain current fertilization</li>
                              <li>• Consider adding phosphorus-rich fertilizer (20kg/ha)</li>
                              <li>• Potassium levels support healthy plant development</li>
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            )}

            {/* Disease Detection Demo */}
            {activeDemo === "disease" && (
              <motion.div
                key="disease"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {/* Upload Interface */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Camera className="w-6 h-6 mr-2 text-blue-400" />
                        Crop Disease Detection
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {!uploadedImage ? (
                        <div className="border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Upload className="w-8 h-8 text-white/70" />
                          </div>
                          <p className="text-white/70 mb-4">Upload a crop image or use sample</p>
                          <div className="space-y-2">
                            <Button
                              onClick={useSampleImage}
                              disabled={isScanning}
                              className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 w-full"
                            >
                              <ImageIcon className="w-4 h-4 mr-2" />
                              {isScanning ? "Analyzing Image..." : "Use Sample Image"}
                            </Button>
                            <Button
                              onClick={() => fileInputRef.current?.click()}
                              variant="outline"
                              className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                            >
                              <FileImage className="w-4 h-4 mr-2" />
                              Upload Your Image
                            </Button>
                            <Input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="relative">
                            <img
                              src={uploadedImage || "/placeholder.svg"}
                              alt="Uploaded crop image"
                              className="w-full h-64 object-cover rounded-lg border border-white/20"
                            />
                            <Button
                              onClick={() => setUploadedImage(null)}
                              variant="outline"
                              size="sm"
                              className="absolute top-2 right-2 border-white/20 text-white hover:bg-white/10 bg-black/50"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              onClick={() => fileInputRef.current?.click()}
                              variant="outline"
                              className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                            >
                              <Upload className="w-4 h-4 mr-2" />
                              Change Image
                            </Button>
                            <Input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Analysis Results */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Detection Results</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {!scanComplete && !isScanning && (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Camera className="w-8 h-8 text-white/50" />
                          </div>
                          <p className="text-white/70">Upload an image to start analysis</p>
                        </div>
                      )}

                      {isScanning && (
                        <div className="space-y-4">
                          <div className="text-white/70 text-sm">Processing image...</div>
                          <Progress value={25} className="mb-2" />
                          <div className="text-white/70 text-sm">Detecting diseases...</div>
                          <Progress value={50} className="mb-2" />
                          <div className="text-white/70 text-sm">Analyzing symptoms...</div>
                          <Progress value={75} className="mb-2" />
                          <div className="text-white/70 text-sm">Generating treatment plan...</div>
                          <Progress value={100} />
                        </div>
                      )}

                      {scanComplete && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6 }}
                          className="space-y-4"
                        >
                          <div className="bg-green-500/20 rounded-lg p-4 border border-green-500/30">
                            <div className="flex items-center mb-2">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                              <span className="text-green-300 font-medium">Healthy Crop Detected</span>
                            </div>
                            <div className="text-white text-2xl font-bold mb-2">95% Confidence</div>
                            <p className="text-green-200 text-sm">
                              No signs of disease or pest damage detected in this crop leaf.
                            </p>
                          </div>

                          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                            <h4 className="text-white font-medium mb-3">Detailed Analysis</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-white/70">Leaf Color</span>
                                <span className="text-green-300">Healthy Green</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-white/70">Texture</span>
                                <span className="text-green-300">Normal</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-white/70">Spots/Lesions</span>
                                <span className="text-green-300">None Detected</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-white/70">Disease Signs</span>
                                <span className="text-green-300">None</span>
                              </div>
                            </div>
                          </div>

                          <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/30">
                            <h4 className="text-blue-300 font-medium mb-2 flex items-center">
                              <Leaf className="w-4 h-4 mr-2" />
                              Preventive Care Tips
                            </h4>
                            <ul className="text-blue-200 text-sm space-y-1">
                              <li>• Continue regular monitoring for early detection</li>
                              <li>• Maintain proper spacing for air circulation</li>
                              <li>• Apply preventive fungicide before rainy season</li>
                            </ul>
                          </div>

                          <Button
                            onClick={resetDemo}
                            variant="outline"
                            className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                          >
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Try Another Image
                          </Button>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            )}

            {/* Pest Detection Demo */}
            {activeDemo === "pest" && (
              <motion.div
                key="pest"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {/* Upload Interface */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Bug className="w-6 h-6 mr-2 text-orange-400" />
                        Pest Detection & Identification
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {!uploadedImage ? (
                        <div className="border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Bug className="w-8 h-8 text-white/70" />
                          </div>
                          <p className="text-white/70 mb-4">Upload an image with pests or use sample</p>
                          <div className="space-y-2">
                            <Button
                              onClick={useSampleImage}
                              disabled={isScanning}
                              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 w-full"
                            >
                              <Bug className="w-4 h-4 mr-2" />
                              {isScanning ? "Analyzing Pests..." : "Use Sample Image"}
                            </Button>
                            <Button
                              onClick={() => fileInputRef.current?.click()}
                              variant="outline"
                              className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                            >
                              <FileImage className="w-4 h-4 mr-2" />
                              Upload Your Image
                            </Button>
                            <Input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="relative">
                            <img
                              src={uploadedImage || "/placeholder.svg"}
                              alt="Uploaded pest image"
                              className="w-full h-64 object-cover rounded-lg border border-white/20"
                            />
                            <Button
                              onClick={() => setUploadedImage(null)}
                              variant="outline"
                              size="sm"
                              className="absolute top-2 right-2 border-white/20 text-white hover:bg-white/10 bg-black/50"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              onClick={() => fileInputRef.current?.click()}
                              variant="outline"
                              className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                            >
                              <Upload className="w-4 h-4 mr-2" />
                              Change Image
                            </Button>
                            <Input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Analysis Results */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Pest Analysis Results</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {!scanComplete && !isScanning && (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Bug className="w-8 h-8 text-white/50" />
                          </div>
                          <p className="text-white/70">Upload an image to start pest analysis</p>
                        </div>
                      )}

                      {isScanning && (
                        <div className="space-y-4">
                          <div className="text-white/70 text-sm">Processing image...</div>
                          <Progress value={20} className="mb-2" />
                          <div className="text-white/70 text-sm">Detecting pests...</div>
                          <Progress value={40} className="mb-2" />
                          <div className="text-white/70 text-sm">Identifying species...</div>
                          <Progress value={70} className="mb-2" />
                          <div className="text-white/70 text-sm">Generating treatment recommendations...</div>
                          <Progress value={100} />
                        </div>
                      )}

                      {scanComplete && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6 }}
                          className="space-y-4"
                        >
                          <div className="bg-orange-500/20 rounded-lg p-4 border border-orange-500/30">
                            <div className="flex items-center mb-2">
                              <AlertTriangle className="w-5 h-5 text-orange-400 mr-2" />
                              <span className="text-orange-300 font-medium">Aphids Detected</span>
                            </div>
                            <div className="text-white text-2xl font-bold mb-2">87% Confidence</div>
                            <p className="text-orange-200 text-sm">
                              Green aphids found on leaf surface. Moderate infestation level.
                            </p>
                          </div>

                          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                            <h4 className="text-white font-medium mb-3">Pest Details</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-white/70">Species</span>
                                <span className="text-orange-300">Green Peach Aphid</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-white/70">Infestation Level</span>
                                <span className="text-yellow-300">Moderate</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-white/70">Risk Level</span>
                                <span className="text-orange-300">Medium</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-white/70">Action Required</span>
                                <span className="text-red-300">Yes</span>
                              </div>
                            </div>
                          </div>

                          <div className="bg-red-500/20 rounded-lg p-4 border border-red-500/30">
                            <h4 className="text-red-300 font-medium mb-2 flex items-center">
                              <Bug className="w-4 h-4 mr-2" />
                              Treatment Recommendations
                            </h4>
                            <ul className="text-red-200 text-sm space-y-1">
                              <li>• Apply neem oil spray (organic treatment)</li>
                              <li>• Use insecticidal soap solution</li>
                              <li>• Introduce beneficial insects (ladybugs)</li>
                              <li>• Monitor weekly for population changes</li>
                            </ul>
                          </div>

                          <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/30">
                            <h4 className="text-blue-300 font-medium mb-2">Prevention Tips</h4>
                            <ul className="text-blue-200 text-sm space-y-1">
                              <li>• Remove weeds that harbor aphids</li>
                              <li>• Avoid over-fertilizing with nitrogen</li>
                              <li>• Plant companion crops (marigolds, basil)</li>
                              <li>• Regular inspection of undersides of leaves</li>
                            </ul>
                          </div>

                          <Button
                            onClick={resetDemo}
                            variant="outline"
                            className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                          >
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Try Another Image
                          </Button>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Card className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30 max-w-2xl mx-auto bg-transparent">
            <CardContent className="p-8 bg-transparent">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Transform Your Farm?</h3>
              <p className="text-white/70 mb-6">
                Experience the full power of AgroSenseAI with real sensors, comprehensive analytics, and personalized
                recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                  >
                    Start Free Trial
                  </Button>
                </Link>
                <Link href="/">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
