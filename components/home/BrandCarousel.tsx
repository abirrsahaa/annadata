"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Link from 'next/link';

export default function BrandCarousel({ brands }: { brands: any[] }) {
  return (
    <section className="py-20 bg-rice-white overflow-hidden border-b border-cream">
      <div className="text-center mb-12">
        <h2 className="font-yatra text-4xl text-earth-brown">Our Trusted Brands</h2>
        <div className="w-24 h-1 bg-saffron mx-auto mt-4 rounded-full"></div>
      </div>
      
      <div className="flex gap-6 px-6 overflow-x-auto pb-8 snap-x" style={{ scrollbarWidth: 'none' }}>
        {brands.map(brand => (
          <Link href={`/brands/${brand.slug}`} key={brand.id} className="min-w-[280px] md:min-w-[320px] snap-center">
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow border-2 border-transparent hover:border-saffron/30 p-8 text-center group h-full cursor-pointer relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-saffron/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="w-24 h-24 mx-auto bg-rice-white rounded-full mb-6 overflow-hidden border border-cream group-hover:border-saffron transition-all p-2 mx-auto flex items-center justify-center relative z-10">
                 <img src={brand.logoUrl} alt={brand.name} className="w-full h-full object-cover rounded-full mix-blend-multiply" />
              </div>
              
              <div className="relative z-10">
                <h3 className="font-yatra text-2xl text-earth-brown mb-2">{brand.name}</h3>
                <p className="text-sm text-earth-brown/70 mb-5 leading-relaxed">{brand.tagline}</p>
                <span className="inline-block px-4 py-1.5 bg-paddy-green/10 text-paddy-green text-xs rounded-full font-bold tracking-wide">
                  Origin: {brand.origin}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
