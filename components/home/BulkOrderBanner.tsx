"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function BulkOrderBanner() {
  const [weight, setWeight] = useState(50);
  const retailPrice = 85; 
  const bulkPrice = 72;
  const savings = (retailPrice - bulkPrice) * weight;

  return (
    <section className="py-20 bg-earth-brown relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <h2 className="font-yatra text-4xl md:text-5xl text-saffron mb-6">
          Order 50kg+ and save up to 20%
        </h2>
        <p className="text-cream/80 text-lg mb-12 font-dmsans max-w-2xl mx-auto">
          Partner with Annadaata for your restaurant, catering business, or retail shop. Transparent bulk pricing tailored for Indian businesses.
        </p>

        <div className="bg-white/5 backdrop-blur-md border border-saffron/20 rounded-3xl p-8 md:p-12 mb-10 max-w-3xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {[50, 100, 500, 1000].map(w => (
              <button 
                key={w}
                onClick={() => setWeight(w)}
                className={`px-6 py-3 rounded-full font-jetbrains font-bold transition-all ${weight === w ? 'bg-saffron text-earth-brown scale-105 shadow-lg shadow-saffron/20' : 'bg-transparent border border-cream/20 text-cream hover:bg-cream/10'}`}
              >
                {w === 1000 ? '1 Quintal+' : `${w}kg`}
              </button>
            ))}
          </div>

          <div className="flex flex-col items-center">
            <div className="text-sm text-cream/60 uppercase tracking-widest mb-2">Estimated Savings</div>
            <motion.div 
              key={savings}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-5xl md:text-6xl font-yatra text-white tracking-wider flex items-center gap-2"
            >
              <span className="text-saffron">₹</span>{savings.toLocaleString()}
            </motion.div>
          </div>
        </div>

        <Link href="/cart" className="inline-block px-10 py-5 bg-terracotta text-white font-bold rounded-full hover:bg-white hover:text-terracotta transition-all shadow-xl hover:-translate-y-1 font-dmsans tracking-wide text-lg">
          Request Bulk Quote
        </Link>
      </div>
    </section>
  )
}
