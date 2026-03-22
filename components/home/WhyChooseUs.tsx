"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Truck, PackageOpen, Tractor } from 'lucide-react';

export default function WhyChooseUs() {
  const cards = [
    {
      icon: Tractor,
      title: "Farm to Warehouse",
      desc: "Direct sourcing from the finest fields in India, cutting out middlemen for better prices."
    },
    {
      icon: PackageOpen,
      title: "Bulk Orders Welcome",
      desc: "Minimum 50kg up to wholesale tons. Custom packaging available for B2B buyers."
    },
    {
      icon: Truck,
      title: "Pan-India Delivery",
      desc: "Refrigerated transport for premium varieties, ensuring farm-fresh aroma upon arrival."
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {cards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="flex flex-col items-center text-center p-8 bg-rice-white rounded-3xl border border-cream shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group"
            >
              <div className="w-20 h-20 bg-saffron/10 group-hover:bg-saffron rounded-full flex items-center justify-center text-saffron group-hover:text-white transition-colors mb-6">
                <card.icon size={36} strokeWidth={1.5} />
              </div>
              <h3 className="font-yatra text-2xl text-earth-brown mb-4">{card.title}</h3>
              <p className="text-earth-brown/70 font-dmsans leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
