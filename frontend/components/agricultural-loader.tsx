"use client"

import { motion } from "framer-motion"

export function AgriculturalLoader() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Main SVG Animation */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Soil Base */}
            <motion.path
              d="M10 90 Q60 85 110 90 L110 110 L10 110 Z"
              fill="#8B4513"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            />

            {/* Plant Stem */}
            <motion.path
              d="M60 90 Q62 70 60 50 Q58 30 60 10"
              stroke="#22C55E"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />

            {/* Leaves */}
            <motion.path
              d="M60 40 Q45 35 40 25 Q45 15 60 20"
              fill="#16A34A"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            />

            <motion.path
              d="M60 40 Q75 35 80 25 Q75 15 60 20"
              fill="#16A34A"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            />

            <motion.path
              d="M60 60 Q45 55 40 45 Q45 35 60 40"
              fill="#22C55E"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.6 }}
            />

            <motion.path
              d="M60 60 Q75 55 80 45 Q75 35 60 40"
              fill="#22C55E"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.8 }}
            />

            {/* Flower/Fruit */}
            <motion.circle
              cx="60"
              cy="15"
              r="8"
              fill="#F59E0B"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 2 }}
            />

            {/* Roots */}
            <motion.path
              d="M60 90 Q50 95 45 105"
              stroke="#8B4513"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 2.2 }}
            />

            <motion.path
              d="M60 90 Q70 95 75 105"
              stroke="#8B4513"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 2.4 }}
            />

            {/* Water Drops */}
            <motion.circle
              cx="30"
              cy="20"
              r="2"
              fill="#3B82F6"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: [0, 1, 0] }}
              transition={{ duration: 2, delay: 2.5, repeat: Number.POSITIVE_INFINITY }}
            />

            <motion.circle
              cx="90"
              cy="30"
              r="2"
              fill="#3B82F6"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: [0, 1, 0] }}
              transition={{ duration: 2, delay: 3, repeat: Number.POSITIVE_INFINITY }}
            />
          </svg>

          {/* Rotating Ring */}
          <motion.div
            className="absolute inset-0 border-4 border-green-400/30 border-t-green-400 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
        </div>

        {/* Loading Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-white">AgroSenseAI</h2>
          <p className="text-green-200">Cultivating Intelligence...</p>

          {/* Progress Bar */}
          <div className="w-64 h-2 bg-white/20 rounded-full mx-auto overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 3, delay: 0.5 }}
            />
          </div>

          {/* Loading Steps */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-sm text-green-300 space-y-1"
          >
            <motion.div
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0 }}
            >
              Initializing soil sensors...
            </motion.div>
            <motion.div
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            >
              Loading AI models...
            </motion.div>
            <motion.div
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
            >
              Preparing dashboard...
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
