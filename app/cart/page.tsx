"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from 'react';
import { useCartStore } from '@/lib/store/cartStore';
import Link from 'next/link';
import { Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, bulkDiscount } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { 
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);
  if (!mounted) return null;

  const deliveryCharge = subtotal() > 5000 ? 0 : 299;
  const sub = subtotal();
  const gst = sub * 0.05;
  const total = sub + deliveryCharge + gst;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-rice-white px-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg border border-cream mb-8"
        >
           <span className="text-6xl text-saffron">🛒</span>
        </motion.div>
        <h1 className="font-yatra text-4xl text-earth-brown mb-4">Your Cart is Empty</h1>
        <p className="text-earth-brown/60 max-w-md text-center mb-8 font-dmsans">
          Looks like you haven&apos;t added any premium rice to your cart yet. Explore our trusted brands and find the perfect grain.
        </p>
        <Link href="/" className="px-8 py-3.5 bg-saffron text-earth-brown font-bold rounded-full hover:bg-earth-brown hover:text-white transition-all shadow-md">
          Start Exploring
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rice-white pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="font-yatra text-4xl text-earth-brown mb-10 flex items-center gap-4">
          Shopping Cart <span className="bg-saffron text-white text-[15px] px-4 py-1 rounded-full font-dmsans font-bold shadow-sm">{items.length} items</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-5">
            <AnimatePresence>
            {items.map(item => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, scale: 0.9, marginBottom: 0 }}
                key={item.id} 
                className="bg-white p-6 rounded-3xl border border-cream shadow-sm flex flex-col sm:flex-row gap-6 relative group overflow-hidden"
              >
                <button 
                  onClick={() => removeItem(item.id)}
                  className="absolute top-6 right-6 text-earth-brown/30 md:opacity-0 group-hover:opacity-100 hover:text-terracotta transition-all bg-rice-white p-2 rounded-full"
                >
                  <Trash2 size={18} />
                </button>

                <div className="w-32 h-32 bg-rice-white rounded-2xl overflow-hidden border border-cream shrink-0">
                  <img src={item.product?.imageUrl} alt={item.product?.name} className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-1 pr-6 sm:pr-8">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-saffron tracking-widest bg-saffron/10 w-fit px-2 py-0.5 rounded mb-2">
                       {item.product?.brand?.name}
                    </div>
                    <Link href={`/products/${item.product?.id}`}>
                      <h3 className="font-yatra text-2xl text-earth-brown hover:text-saffron transition-colors mb-1">{item.product?.name}</h3>
                    </Link>
                    <div className="text-sm text-earth-brown/60 font-medium flex items-center gap-2 mt-2">
                      <span className="bg-rice-white border border-cream px-2 py-1 rounded shadow-inner">{item.variant?.weight}{item.variant?.unit}</span>
                      <span className={`text-[10px] font-bold tracking-widest ${item.orderType === 'bulk' ? 'bg-saffron text-white px-2 py-1 rounded shadow-sm' : 'bg-earth-brown/10 px-2 py-1 rounded text-earth-brown/50'}`}>
                        {item.orderType.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-6 gap-4 sm:gap-0">
                    <div className="flex items-center bg-rice-white border border-cream rounded-full w-fit px-1 h-10 shadow-inner">
                       <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="w-10 h-full flex items-center justify-center text-earth-brown/60 hover:text-saffron font-bold text-lg">-</button>
                       <span className="w-8 text-center font-jetbrains font-bold select-none text-earth-brown">{item.quantity}</span>
                       <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-10 h-full flex items-center justify-center text-earth-brown/60 hover:text-saffron font-bold text-lg">+</button>
                    </div>
                    <div className="text-right">
                      <div className="font-jetbrains font-bold text-2xl text-earth-brown flex items-center gap-1 justify-end">
                        <span className="text-saffron text-lg">₹</span>
                        {((item.orderType === 'bulk' ? item.variant?.bulkPrice : item.variant?.price) * item.quantity).toLocaleString()}
                      </div>
                      <div className="text-[11px] text-earth-brown/40 font-medium font-jetbrains uppercase tracking-wide mt-1">
                         @ ₹{item.orderType === 'bulk' ? item.variant?.bulkPrice : item.variant?.price} / unit
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
             <div className="bg-white p-8 rounded-3xl border border-cream shadow-xl sticky top-28 before:absolute before:inset-0 before:bg-gradient-to-b before:from-saffron/5 before:to-transparent before:pointer-events-none overflow-hidden">
                <h2 className="font-yatra text-2xl text-earth-brown mb-6 relative z-10">Order Summary</h2>
                
                <div className="space-y-4 font-dmsans text-earth-brown/80 relative z-10">
                   <div className="flex justify-between items-center bg-rice-white p-4 rounded-xl border border-cream/50">
                      <span>Items Subtotal</span>
                      <span className="font-jetbrains font-medium text-earth-brown">₹{sub.toLocaleString()}</span>
                   </div>
                   
                   {bulkDiscount() > 0 && (
                     <div className="flex justify-between items-center text-paddy-green bg-paddy-green/10 p-4 rounded-xl border border-paddy-green/20">
                        <span className="font-bold flex items-center gap-2">Bulk Savings</span>
                        <span className="font-jetbrains font-bold">-₹{bulkDiscount().toLocaleString()}</span>
                     </div>
                   )}

                   <div className="flex justify-between items-center px-2 py-1 mt-4">
                      <span className="flex items-center gap-2 text-sm">
                         Delivery
                         {deliveryCharge === 0 && <span className="text-[10px] font-bold bg-saffron text-white px-2 py-0.5 rounded-full uppercase">Free</span>}
                      </span>
                      <span className="font-jetbrains text-sm text-earth-brown">{deliveryCharge > 0 ? `₹${deliveryCharge}` : '₹0'}</span>
                   </div>

                   <div className="flex justify-between items-center px-2 border-b border-cream pb-6">
                      <span className="text-sm">GST (5%)</span>
                      <span className="font-jetbrains text-sm">₹{gst.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</span>
                   </div>

                   <div className="flex justify-between items-center pt-4">
                      <span className="font-yatra text-2xl text-earth-brown">Total</span>
                      <div className="text-right">
                         <div className="font-jetbrains font-bold text-3xl text-saffron tracking-tight">
                           ₹{total.toLocaleString()}
                         </div>
                      </div>
                   </div>
                </div>

                <div className="mt-8 space-y-4 relative z-10">
                   <Link href="/checkout" className="w-full flex items-center justify-center gap-2 py-4 bg-terracotta text-white font-bold rounded-xl transition-all shadow-lg shadow-terracotta/20 hover:bg-[#A0350B] hover:-translate-y-1 text-lg group">
                      Proceed to Checkout <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                   </Link>
                   
                   <p className="flex items-center justify-center gap-2 text-xs text-earth-brown/40 font-medium bg-rice-white py-2 rounded-lg">
                      <ShieldCheck size={14} className="text-paddy-green" /> Safe & Secure Payments
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
