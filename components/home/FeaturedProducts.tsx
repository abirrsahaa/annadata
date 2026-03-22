"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProducts({ products }: { products: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll('.product-card');
    
    gsap.fromTo(cards, 
      { opacity: 0, y: 60 },
      { 
        opacity: 1, 
        y: 0, 
        stagger: 0.1, 
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { 
          trigger: containerRef.current, 
          start: "top 80%" 
        } 
      }
    );
  }, [products]);

  return (
    <section className="py-24 bg-cream/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-yatra text-4xl text-earth-brown">Hall of Grains</h2>
          <div className="w-24 h-1 bg-saffron mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-earth-brown/70 font-dmsans max-w-xl mx-auto">
            Discover our most sought-after varieties, from everyday Sona Masuri to chef-grade extra-long Basmati.
          </p>
        </div>

        <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => {
            const variant = product.variants?.[0] || { price: 0, bulkPrice: 0 };
            return (
              <div key={product.id} className="product-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all group flex flex-col border border-cream hover:border-saffron/50">
                <Link href={`/products/${product.id}`} className="relative block h-64 overflow-hidden bg-rice-white">
                  <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-earth-brown shadow-sm border border-cream">
                    {product.brand?.name}
                  </div>
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </Link>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-2">
                    <span className="text-[10px] uppercase font-bold text-saffron tracking-wider">{product.riceType}</span>
                  </div>
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-yatra text-xl text-earth-brown mb-2 group-hover:text-terracotta transition-colors">{product.name}</h3>
                  </Link>
                  <div className="mt-auto pt-4 border-t border-cream flex items-end justify-between">
                    <div>
                      <div className="text-sm text-earth-brown/60">Starting from</div>
                      <div className="font-jetbrains font-bold text-lg text-earth-brown">₹{variant.bulkPrice}/kg <span className="text-xs font-normal text-terracotta ml-1">Bulk</span></div>
                    </div>
                    <button className="h-10 w-10 bg-rice-white rounded-full flex items-center justify-center text-earth-brown hover:bg-saffron hover:text-white transition-colors">
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
