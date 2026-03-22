"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { PackageOpen, MapPin, Receipt, CheckCircle } from 'lucide-react';

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (session) {
      fetch('/api/orders').then(r => r.json()).then(d => setOrders(d.orders || []));
    }
  }, [session]);

  if (status === 'loading') return <div className="min-h-screen flex items-center justify-center font-yatra text-2xl text-saffron animate-pulse">Loading Dashboard...</div>;
  if (!session) return <div className="p-20 text-center font-yatra text-3xl text-terracotta bg-white shadow-sm mt-10 rounded-3xl max-w-lg mx-auto border border-cream">Please login to view orders.</div>;

  return (
    <div className="min-h-screen bg-rice-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-yatra text-4xl text-earth-brown mb-10 flex items-center gap-4">
          <PackageOpen size={36} className="text-saffron" /> Order History
        </h1>
        
        {orders.length === 0 ? (
          <div className="bg-white p-16 rounded-3xl text-center border border-cream shadow-sm flex flex-col items-center">
            <div className="w-24 h-24 bg-saffron/10 rounded-full flex items-center justify-center mb-6 text-saffron">
              <Receipt size={40} />
            </div>
            <h2 className="font-yatra text-2xl mb-4 text-earth-brown">No orders placed yet</h2>
            <p className="text-earth-brown/60 mb-8 font-dmsans max-w-sm text-center leading-relaxed">Looks like you haven&apos;t placed any wholesale orders with Annadaata. Time to secure your inventory!</p>
            <Link href="/brands/india-gate" className="px-10 py-4 bg-saffron text-white font-bold rounded-xl shadow-lg shadow-saffron/20 hover:bg-earth-brown transition-colors">Start Sourcing Now</Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((o: any) => (
              <div key={o.id} className="bg-white rounded-3xl border border-cream shadow-sm hover:shadow-lg transition-all overflow-hidden group">
                <div className="bg-earth-brown/5 px-6 py-5 md:px-8 md:py-6 flex flex-wrap justify-between items-center gap-6 border-b border-cream">
                  <div className="flex gap-10 flex-wrap">
                    <div>
                      <div className="text-[10px] font-bold text-earth-brown/50 uppercase tracking-widest mb-1.5 flex items-center gap-1.5"><Receipt size={12}/> Order ID</div>
                      <div className="font-jetbrains text-earth-brown font-medium tracking-tight">#{o.id.substring(o.id.length - 8).toUpperCase()}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-earth-brown/50 uppercase tracking-widest mb-1.5">Date Placed</div>
                      <div className="font-jetbrains text-earth-brown font-medium">{new Date(o.placedAt).toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'})}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="hidden sm:block">
                      <div className="text-[10px] font-bold text-earth-brown/50 uppercase tracking-widest mb-1.5 text-right">Total Amount</div>
                      <div className="font-jetbrains font-bold text-2xl text-saffron">₹{o.totalAmount.toLocaleString()}</div>
                    </div>
                    <div className="flex items-center gap-2 bg-white border border-cream px-4 py-2 rounded-full shadow-sm">
                      <CheckCircle size={16} className="text-paddy-green" />
                      <div className="font-bold text-paddy-green uppercase tracking-widest text-[11px]">{o.orderStatus}</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-4">
                      <h4 className="text-xs font-bold text-earth-brown/50 uppercase tracking-widest mb-4">Items Included</h4>
                      {o.items.map((item: any) => (
                        <div key={item.id} className="flex items-center gap-5 bg-rice-white p-4 rounded-2xl border border-cream shadow-inner hover:border-saffron/30 transition-colors">
                          <div className="w-16 h-16 bg-white rounded-xl border border-cream overflow-hidden shrink-0 shadow-sm">
                             <img src={item.product?.imageUrl} className="w-full h-full object-cover mix-blend-multiply" />
                          </div>
                          <div className="flex-1">
                            <div className="font-yatra text-lg tracking-wide text-earth-brown leading-tight mb-1">{item.product?.name}</div>
                            <div className="text-xs font-bold text-earth-brown/60 uppercase tracking-wider flex items-center gap-2">
                               <span className={`px-2 py-0.5 rounded ${item.orderType === 'bulk' ? 'bg-saffron/10 text-saffron' : 'bg-earth-brown/5'}`}>{item.orderType}</span>
                               <span className="font-jetbrains">Qty: {item.quantity}</span>
                            </div>
                          </div>
                          <div className="text-right">
                             <div className="font-jetbrains font-bold text-earth-brown text-lg">₹{(item.priceAtPurchase * item.quantity).toLocaleString()}</div>
                             <div className="text-[10px] font-jetbrains text-earth-brown/40 mt-0.5">@ ₹{item.priceAtPurchase}/unit</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-rice-white rounded-2xl p-6 border border-cream h-fit">
                      <h4 className="text-xs font-bold text-earth-brown/50 uppercase tracking-widest mb-4 flex items-center gap-2"><MapPin size={14}/> Delivery Address</h4>
                      <div className="font-dmsans text-sm text-earth-brown/80 leading-relaxed font-medium">
                        {(() => {
                          try {
                            const addr = JSON.parse(o.shippingAddress);
                            return (
                              <>
                                <div className="font-bold text-earth-brown mb-1 uppercase tracking-wide">{addr.fullName} <span className="bg-earth-brown/10 px-2 py-0.5 rounded-full text-[10px] ml-2 font-bold text-earth-brown/60">Business</span></div>
                                <div>{addr.phone}</div>
                                <div className="mt-2">{addr.line1}</div>
                                <div>{addr.city}, {addr.state} - {addr.pincode}</div>
                              </>
                            )
                          } catch (e) {
                             return "Address parsing failed";
                          }
                        })()}
                      </div>
                      
                      <div className="mt-6 pt-6 border-t border-cream">
                         <div className="flex justify-between text-sm mb-2 text-earth-brown/60"><span>Payment Method</span><span className="font-bold uppercase tracking-wider text-earth-brown">{o.paymentMethod.replace('_', ' ')}</span></div>
                         <div className="flex justify-between text-sm mb-4 text-earth-brown/60"><span>GST Included</span><span className="font-jetbrains font-medium text-earth-brown">₹{o.gstAmount.toLocaleString()}</span></div>
                         <div className="flex justify-between text-base font-bold text-earth-brown mb-2 mt-4 pt-4 border-t border-cream items-center bg-white p-3 rounded-xl shadow-sm">
                           <span>Order Total:</span>
                           <span className="font-jetbrains text-xl text-saffron">₹{o.totalAmount.toLocaleString()}</span>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
