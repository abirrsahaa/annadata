"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const pseudoRandom = (seed: number) => { const x = Math.sin(seed) * 10000; return x - Math.floor(x); };
const randomValues = Array.from({length: 20}).map((_, i) => ({ 
  left: pseudoRandom(i + 1) * 100, 
  top: pseudoRandom(i + 20) * 100, 
  rotate: pseudoRandom(i + 40) * 360, 
  duration: 3 + pseudoRandom(i + 60) * 3, 
  delay: pseudoRandom(i + 80) * 2 
}));
export default function HeroSection() {
  return (
    <section className="relative w-full h-[90vh] bg-gradient-to-br from-earth-brown to-[#6B3A2A] overflow-hidden flex items-center justify-center text-center -mt-20 pt-20">
      <FloatingGrains />

      <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-8">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-yatra text-6xl md:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-saffron to-[#FFCC70] drop-shadow-[0_4px_4px_rgba(0,0,0,0.3)] leading-tight pt-10"
        >
          भारत की धरती का सोना
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-2xl text-cream font-dmsans max-w-2xl mx-auto"
        >
          Premium Wholesale Rice — Sourced from India&apos;s Finest Fields
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
        >
          <Link href="/brands/india-gate" className="px-8 py-4 bg-saffron text-earth-brown font-bold rounded-full hover:bg-white transition-all shadow-lg hover:shadow-saffron/40 hover:-translate-y-1">
            Browse Brands
          </Link>
          <Link href="/cart" className="px-8 py-4 bg-transparent border-2 border-saffron text-saffron font-bold rounded-full hover:bg-saffron/10 transition-all">
            Place Bulk Order
          </Link>
        </motion.div>
      </div>

      <StatsTicker />
    </section>
  )
}

function FloatingGrains() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {randomValues.map((val, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-4 bg-saffron/30 rounded-full blur-[1px]"
          style={{
            left: `${val.left}%`,
            top: `${val.top}%`,
            transform: `rotate(${val.rotate}deg)`
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 90, 180]
          }}
          transition={{
            duration: val.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: val.delay,
          }}
        />
      ))}
    </div>
  )
}

function StatsTicker() {
  return (
    <div className="absolute bottom-0 w-full bg-black/20 backdrop-blur-sm border-t border-white/10 py-4 overflow-hidden">
      <div className="flex justify-center gap-12 text-cream/90 font-dmsans text-sm md:text-base font-medium">
        <span>🌾 500+ Varieties</span>
        <span className="hidden sm:inline">👥 10,000+ Buyers</span>
        <span className="hidden md:inline">🚚 15 States</span>
        <span className="hidden lg:inline">🏛️ 40+ Years Heritage</span>
      </div>
    </div>
  )
}
