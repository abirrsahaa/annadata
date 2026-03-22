"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function BrandHeader({ brand, productCount }: { brand: any, productCount: number }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="relative h-[60vh] min-h-[400px] overflow-hidden bg-earth-brown flex items-end">
      <motion.div style={{ y }} className="absolute inset-0 top-[-20%] bottom-[-20%] z-0">
        <img src={brand.bannerUrl} alt={brand.name} className="w-full h-full object-cover opacity-60" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-earth-brown via-earth-brown/40 to-transparent z-10"></div>
      
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pb-12 flex flex-col md:flex-row items-end gap-8">
        <div className="w-32 h-32 md:w-48 md:h-48 bg-white rounded-2xl p-4 shadow-xl border-4 border-cream/20 flex-shrink-0 z-30 relative overflow-hidden group">
          <img src={brand.logoUrl} alt={brand.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
        </div>
        <div className="text-white space-y-4 flex-1">
          <div className="flex items-center gap-4 flex-wrap">
            <h1 className="font-yatra text-4xl md:text-6xl text-saffron drop-shadow-md">{brand.name}</h1>
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider border border-white/20">
              Est. {brand.established}
            </span>
          </div>
          <p className="text-xl md:text-2xl text-cream/90 font-yatra max-w-2xl">{brand.tagline}</p>
          <p className="font-dmsans text-cream/70 max-w-3xl leading-relaxed text-sm md:text-base">{brand.description}</p>
          <div className="flex items-center gap-6 pt-2 font-jetbrains text-sm text-saffron font-medium">
            <span className="bg-saffron/10 px-3 py-1 rounded-md">Origin: {brand.origin}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cream/30"></span>
            <span className="bg-white/5 px-3 py-1 rounded-md border border-white/10">{productCount} Products Available</span>
          </div>
        </div>
      </div>
    </div>
  )
}
