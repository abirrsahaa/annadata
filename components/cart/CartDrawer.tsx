"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from 'react';
import { useCartStore } from '@/lib/store/cartStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, removeItem, updateQuantity, subtotal, bulkDiscount } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { 
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-earth-brown/60 backdrop-blur-sm z-[100] cursor-pointer"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-rice-white z-[101] shadow-2xl border-l border-cream flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-cream bg-white/50 backdrop-blur-md">
              <h2 className="font-yatra text-2xl text-earth-brown">
                Cart <span className="text-saffron bg-saffron/10 px-2 py-0.5 rounded-full text-lg ml-2">{items.length}</span>
              </h2>
              <button onClick={closeDrawer} className="p-2 text-earth-brown/60 hover:text-terracotta hover:bg-terracotta/10 rounded-full transition-colors active:scale-95">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-earth-brown/50">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-cream">🛒</div>
                  <p className="font-dmsans text-lg font-medium">Your cart is empty.</p>
                  <Link href="/" onClick={closeDrawer} className="text-saffron font-bold hover:underline">Start exploring our brands →</Link>
                </div>
              ) : (
                items.map(item => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0, scale: 0.9 }}
                    key={item.id} 
                    className="flex gap-4 p-4 bg-white rounded-2xl border border-cream hover:border-saffron/40 transition-colors shadow-sm relative pr-10"
                  >
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="absolute top-4 right-4 text-earth-brown/30 hover:text-terracotta transition-colors bg-rice-white p-1.5 rounded-full"
                    >
                      <Trash2 size={14} />
                    </button>

                    <div className="w-20 h-20 bg-rice-white rounded-xl overflow-hidden border border-cream shrink-0">
                      <img src={item.product?.imageUrl} alt={item.product?.name} className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-saffron tracking-widest">{item.product?.brand?.name || 'Brand'}</div>
                        <h3 className="font-yatra text-lg text-earth-brown leading-tight">{item.product?.name}</h3>
                        <div className="text-xs text-earth-brown/60 font-medium mt-1 flex gap-1 items-center">
                          <span className="bg-rice-white px-1.5 py-0.5 rounded border border-cream">{item.variant?.weight}{item.variant?.unit}</span>
                          <span className={`text-[10px] font-bold ${item.orderType === 'bulk' ? 'text-saffron' : 'text-earth-brown/40'}`}>{item.orderType.toUpperCase()}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center bg-rice-white border border-cream rounded-full px-1 h-7">
                           <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="w-6 flex justify-center text-earth-brown/60 hover:text-saffron font-bold">-</button>
                           <span className="w-5 text-center text-xs font-bold font-jetbrains">{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 flex justify-center text-earth-brown/60 hover:text-saffron font-bold">+</button>
                        </div>
                        <div className="font-jetbrains font-bold text-earth-brown text-sm">
                          ₹{((item.orderType === 'bulk' ? item.variant?.bulkPrice : item.variant?.price) * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-cream shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-10">
                <div className="space-y-3 mb-6 font-dmsans text-sm">
                  <div className="flex justify-between text-earth-brown/70">
                    <span>Subtotal</span>
                    <span className="font-jetbrains font-medium text-earth-brown">₹{subtotal().toLocaleString()}</span>
                  </div>
                  {bulkDiscount() > 0 && (
                    <div className="flex justify-between text-paddy-green font-medium bg-paddy-green/10 px-2 py-1 rounded-md -mx-2">
                      <span>Bulk Savings</span>
                      <span className="font-jetbrains font-bold">-₹{bulkDiscount().toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-earth-brown/50 text-xs pb-3 border-b border-cream">
                    <span>Estimated Delivery</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-xl font-yatra text-earth-brown pt-1">
                    <span>Total Estimated</span>
                    <span className="text-saffron font-sans font-bold">₹{(subtotal()).toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link 
                    href="/cart" 
                    onClick={closeDrawer}
                    className="py-3 text-center border border-earth-brown/20 bg-rice-white text-earth-brown hover:bg-earth-brown hover:text-white hover:border-earth-brown font-bold rounded-xl transition-all font-dmsans shadow-sm"
                  >
                    View Cart
                  </Link>
                  <Link 
                    href="/checkout" 
                    onClick={closeDrawer}
                    className="py-3 text-center bg-terracotta text-white hover:bg-[#A0350B] font-bold rounded-xl transition-all font-dmsans shadow-lg shadow-terracotta/20 hover:-translate-y-0.5"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
