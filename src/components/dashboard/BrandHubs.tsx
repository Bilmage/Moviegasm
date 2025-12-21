'use client'

import { motion } from 'framer-motion'
import { Rocket, Sword, Skull, Zap, Heart, Search } from 'lucide-react'

const hubs = [
    { id: 'action', label: 'Action', icon: Sword, color: 'from-blue-600 to-blue-900', shadow: 'shadow-blue-500/20' },
    { id: 'sci-fi', label: 'Sci-Fi', icon: Rocket, color: 'from-purple-600 to-purple-900', shadow: 'shadow-purple-500/20' },
    { id: 'horror', label: 'Horror', icon: Skull, color: 'from-red-600 to-red-900', shadow: 'shadow-red-500/20' },
    { id: 'comedy', label: 'Comedy', icon: Zap, color: 'from-yellow-500 to-orange-700', shadow: 'shadow-yellow-500/20' },
    { id: 'romance', label: 'Romance', icon: Heart, color: 'from-pink-500 to-rose-700', shadow: 'shadow-pink-500/20' },
]

export function BrandHubs() {
    return (
        <div className="py-8">
            <h2 className="text-xl font-semibold mb-6 px-2 text-white/80">Browse by Vibe</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {hubs.map((hub, index) => (
                    <motion.button
                        key={hub.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className={`
              relative h-32 w-full overflow-hidden rounded-xl border border-white/10
              bg-gradient-to-br ${hub.color} ${hub.shadow} shadow-lg
              group flex flex-col items-center justify-center gap-3
            `}
                    >
                        {/* Glass overlay */}
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-20 transition-opacity" />

                        {/* Icon */}
                        <hub.icon className="h-8 w-8 text-white drop-shadow-lg" />

                        {/* Label */}
                        <span className="font-bold text-white tracking-wide uppercase text-sm drop-shadow-md">
                            {hub.label}
                        </span>
                    </motion.button>
                ))}
            </div>
        </div>
    )
}
