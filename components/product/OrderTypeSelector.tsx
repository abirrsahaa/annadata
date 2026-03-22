"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import { useCartStore } from '@/lib/store/cartStore';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function OrderTypeSelector({ product }: { product: any }) {
  const [orderType, setOrderType] = useState<'selective' | 'bulk'>('selective');
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id);
  const { addItem } = useCartStore();

  const currentVariant = product.variants.find((v: any) => v.id === selectedVariantId) || product.variants[0];
  const isBulkEligible = currentVariant.weight >= 50; 

  const price = orderType === 'bulk' && isBulkEligible ? currentVariant.bulkPrice : currentVariant.price;
  const total = price * quantity;

  const handleAdd = () => {
    addItem(product, currentVariant, quantity, orderType);
    toast.success(`${quantity} x ${product.name} added to cart`, {
      description: `Weight: ${currentVariant.weight}${currentVariant.unit} | Type: ${orderType}`
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex bg-rice-white rounded-xl p-1.5 border border-cream shadow-inner relative overflow-hidden">
        {/* Animated Background Pill */}
        <motion.div 
          className="absolute inset-y-1.5 top-1.5 bottom-1.5 bg-white rounded-lg shadow-sm border border-saffron/20 transition-all duration-300 pointer-events-none"
          initial={false}
          animate={{
            left: orderType === 'selective' ? '0.375rem' : '50%',
            right: orderType === 'selective' ? '50%' : '0.375rem',
            backgroundColor: orderType === 'bulk' ? '#F4A024' : '#FFFFFF'
          }}
        />
        
        <button 
          onClick={() => setOrderType('selective')}
          className={`relative z-10 flex-1 text-sm font-bold py-3 transition-colors ${orderType === 'selective' ? 'text-earth-brown' : 'text-earth-brown/60 hover:text-earth-brown'}`}
        >
          Selective Order
        </button>
        <button 
          onClick={() => { setOrderType('bulk'); if(!isBulkEligible) setSelectedVariantId(product.variants.find((v:any)=>v.weight>=50)?.id || selectedVariantId); }}
          className={`relative z-10 flex-1 text-sm font-bold py-3 transition-colors ${orderType === 'bulk' ? 'text-white' : 'text-earth-brown/60 hover:text-earth-brown'}`}
        >
          Bulk Order
        </button>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-earth-brown/70 uppercase tracking-wide">Select Packaging</label>
        <div className="flex flex-wrap gap-3">
          {product.variants.map((v: any) => {
            const disabled = orderType === 'bulk' && v.weight < 50;
            return (
              <button 
                key={v.id}
                disabled={disabled}
                onClick={() => setSelectedVariantId(v.id)}
                className={`px-4 py-2 rounded-full border-2 text-sm font-jetbrains transition-all focus:outline-none ${selectedVariantId === v.id ? 'border-saffron bg-saffron/10 text-saffron font-bold' : disabled ? 'border-cream/50 bg-rice-white/50 text-earth-brown/30 cursor-not-allowed' : 'border-cream bg-white text-earth-brown hover:border-saffron/50 hover:bg-saffron/5'}`}
              >
                {v.weight}{v.unit}
              </button>
            )
          })}
        </div>
        {orderType === 'bulk' && !isBulkEligible && (
          <p className="text-xs text-terracotta mt-2 flex items-center gap-1">⚠️ Bulk pricing starts at 50kg bags.</p>
        )}
      </div>

      <div className="flex items-center gap-6 py-6 border-y border-cream">
        <div className="flex items-center bg-rice-white border border-cream rounded-full px-1">
           <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center text-earth-brown/60 hover:text-saffron transition-colors text-xl font-bold rounded-full hover:bg-saffron/10">-</button>
           <span className="w-10 text-center font-jetbrains font-bold text-lg text-earth-brown">{quantity}</span>
           <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 flex items-center justify-center text-earth-brown/60 hover:text-saffron transition-colors text-xl font-bold rounded-full hover:bg-saffron/10">+</button>
        </div>
        
        <div className="flex flex-col">
          <motion.div 
            key={total}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-jetbrains font-bold text-earth-brown flex items-baseline gap-1"
          >
            <span className="text-xl text-saffron">₹</span>{total.toLocaleString()}
          </motion.div>
          {orderType === 'bulk' && isBulkEligible && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm font-bold tracking-wide mt-1 bg-gradient-to-r from-paddy-green to-emerald-500 bg-clip-text text-transparent"
            >
              Bulk Savings: ₹{((currentVariant.price - currentVariant.bulkPrice) * quantity).toLocaleString()}
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={handleAdd}
          className="flex-1 py-4 border-2 border-earth-brown text-earth-brown hover:bg-earth-brown hover:text-white font-bold rounded-xl transition-all font-dmsans text-lg"
        >
          Add to Cart
        </button>
        <button 
          onClick={() => { handleAdd(); window.location.href='/checkout'; }}
          className="flex-1 py-4 bg-terracotta text-white hover:bg-[#A0350B] font-bold rounded-xl transition-all font-dmsans text-lg shadow-xl shadow-terracotta/20 hover:-translate-y-1"
        >
          Buy Now
        </button>
      </div>

      <div className="text-xs text-earth-brown/50 text-center font-medium">Prices inclusive of 5% GST & handling</div>
    </div>
  )
}
