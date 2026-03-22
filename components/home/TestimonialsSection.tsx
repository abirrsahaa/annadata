"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Rajesh Kumar",
    city: "New Delhi",
    business: "Biryani House Owner",
    quote: "The extra-long Basmati from Dawaat we get through Annadaata is unmatched. The bulk pricing saved our margins.",
    image: "https://picsum.photos/seed/t1/150/150"
  },
  {
    name: "Lakshmi N.",
    city: "Chennai",
    business: "Retail Grocer",
    quote: "Consistent quality of Sona Masuri every single month. The refrigerated transport keeps the aroma intact.",
    image: "https://picsum.photos/seed/t2/150/150"
  },
  {
    name: "Sandeep S.",
    city: "Chandigarh",
    business: "Catering Services",
    quote: "Their wholesale interface is so easy. I just click and order 5 quintals, and it arrives flawlessly packaged.",
    image: "https://picsum.photos/seed/t3/150/150"
  }
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-rice-white relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-yatra text-4xl text-earth-brown mb-16">Stories from our Partners</h2>
        
        <div className="relative h-[320px] md:h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full"
            >
              <div className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-6 border-4 border-white shadow-lg">
                <img src={testimonials[current].image} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-center gap-1 text-saffron mb-6">
                {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={18} />)}
              </div>
              <p className="text-xl md:text-2xl text-earth-brown/80 font-yatra leading-relaxed mb-6">
                &quot;{testimonials[current].quote}&quot;
              </p>
              <div>
                <div className="font-bold text-earth-brown">{testimonials[current].name}</div>
                <div className="text-sm text-saffron font-bold tracking-wider uppercase mt-1">
                  {testimonials[current].business} • {testimonials[current].city}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              aria-label={`Slide ${i+1}`}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all ${i === current ? 'bg-saffron scale-125' : 'bg-cream'}`} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
