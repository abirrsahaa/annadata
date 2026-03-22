"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/lib/store/cartStore';
import { toast } from 'sonner';

export default function ProductCard({ product }: { product: any }) {
  const [orderType, setOrderType] = useState<'selective' | 'bulk'>('selective');
  const { addItem } = useCartStore();
  const variant = product.variants?.[0];
  const bulkVariant = product.variants?.find((v:any) => v.weight >= 50) || variant;

  const currentVariant = orderType === 'bulk' ? bulkVariant : variant;
  const currentPrice = orderType === 'bulk' ? currentVariant.bulkPrice : currentVariant.price;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, currentVariant, 1, orderType);
    toast.success(`${product.name} added to cart`, {
      description: `1 x ${currentVariant.weight}${currentVariant.unit} (${orderType})`
    });
  };

  return (
    <div className="product-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col border border-cream hover:border-saffron/50 h-full">
      <Link href={`/products/${product.id}`} className="relative block h-56 overflow-hidden bg-rice-white">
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
        <div className="flex items-center justify-between mb-2">
           <span className="text-[10px] uppercase font-bold text-saffron tracking-wider bg-saffron/10 px-2 py-0.5 rounded">{product.riceType}</span>
           <span className="text-[10px] uppercase font-bold text-earth-brown/60 tracking-wider bg-cream px-2 py-0.5 rounded">{product.grainLength}</span>
        </div>
        
        <Link href={`/products/${product.id}`} className="flex-1">
          <h3 className="font-yatra text-xl text-earth-brown mb-2 group-hover:text-terracotta transition-colors">{product.name}</h3>
        </Link>
        
        <div className="mt-4 pb-4 border-b border-cream">
          <div className="font-jetbrains font-bold text-xl text-earth-brown">₹{variant?.price}/{variant?.unit}</div>
          <div className="text-xs text-earth-brown/50 font-medium tracking-wide mt-1">
            Bulk: ₹{bulkVariant?.bulkPrice}/{bulkVariant?.unit} (50kg+)
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex bg-rice-white rounded-full p-1 border border-cream">
            <button 
              onClick={(e) => { e.preventDefault(); setOrderType('selective'); }}
              className={`flex-1 text-xs font-bold py-1.5 rounded-full transition-colors ${orderType === 'selective' ? 'bg-white text-earth-brown shadow-sm' : 'text-earth-brown/60 hover:text-earth-brown'}`}
            >
              Selective
            </button>
            <button 
              onClick={(e) => { e.preventDefault(); setOrderType('bulk'); }}
              className={`flex-1 text-xs font-bold py-1.5 rounded-full transition-colors ${orderType === 'bulk' ? 'bg-saffron text-white shadow-sm' : 'text-earth-brown/60 hover:text-earth-brown'}`}
            >
              Bulk
            </button>
          </div>
          
          <button 
            onClick={handleAdd}
            className="w-full py-2.5 bg-earth-brown hover:bg-saffron text-white font-bold rounded-xl transition-colors font-dmsans tracking-wide active:scale-95 flex items-center justify-center gap-2"
          >
            Add to Cart — ₹{currentPrice}
          </button>
        </div>
      </div>
    </div>
  )
}
