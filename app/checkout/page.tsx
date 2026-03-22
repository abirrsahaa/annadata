"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import { useCartStore } from '@/lib/store/cartStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { CheckCircle2, ChevronRight, Truck, CreditCard, ShoppingBag, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const steps = ["Delivery", "Review", "Payment", "Confirm"];

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const { items, subtotal, bulkDiscount, clearCart } = useCartStore();
  const [currentStep, setCurrentStep] = useState(0);

  const [address, setAddress] = useState({ fullName: '', phone: '', line1: '', city: '', state: '', pincode: '', type: 'business' });
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [gstNeeded, setGstNeeded] = useState(false);
  const [gstNumber, setGstNumber] = useState('');
  
  if (status === 'loading') return <div className="min-h-screen flex items-center justify-center font-yatra text-2xl text-saffron animate-pulse">Loading...</div>;

  if (!session) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-rice-white px-6">
        <h1 className="font-yatra text-4xl text-earth-brown mb-4">Partner Login Required</h1>
        <p className="text-earth-brown/60 mb-8 max-w-md text-center">Guest checkout is not available for wholesale orders. Please login or register your business to proceed.</p>
        <div className="flex gap-4">
          <Link href="/auth/login" className="px-8 py-3 bg-earth-brown text-white font-bold rounded-full hover:bg-saffron transition-all">Login Securely</Link>
          <Link href="/auth/register" className="px-8 py-3 bg-white text-earth-brown border-2 border-cream font-bold rounded-full hover:border-saffron transition-all">Register Business</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0 && currentStep !== 3) {
    return <div className="text-center py-32 font-yatra text-3xl text-earth-brown/50">Your cart is empty.</div>
  }

  const handleNext = () => setCurrentStep(Math.min(3, currentStep + 1));
  const handleBack = () => setCurrentStep(Math.max(0, currentStep - 1));

  const placeOrder = async () => {
    const deliveryCharge = subtotal() > 5000 ? 0 : 299;
    const sub = subtotal();
    const gst = sub * 0.05;
    const total = sub + deliveryCharge + gst;

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shippingAddress: address,
          billingAddress: address,
          paymentMethod,
          items: items.map(i => ({ productId: i.productId, variantId: i.variantId, quantity: i.quantity, price: i.orderType==='bulk'?i.variant.bulkPrice:i.variant.price, orderType: i.orderType })),
          subtotal: sub,
          deliveryCharge,
          gstAmount: gst,
          totalAmount: total,
          notes: "",
          gstNumber: gstNeeded ? gstNumber : null
        })
      });
      if (res.ok) {
        clearCart();
        handleNext();
      }
    } catch(e) {}
  };

  return (
    <div className="min-h-screen bg-rice-white pt-10 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="font-yatra text-4xl text-earth-brown mb-10 text-center">Secure Checkout</h1>

        <div className="flex items-center justify-between relative mb-12">
           <div className="absolute left-0 right-0 top-1/2 h-1 bg-cream -z-10 -translate-y-1/2 rounded-full"></div>
           <div className="absolute left-0 top-1/2 h-1 bg-saffron -z-10 -translate-y-1/2 transition-all duration-700 rounded-full" style={{ width: `${(currentStep / 3) * 100}%` }}></div>
           
           {steps.map((step, idx) => (
             <div key={idx} className="flex flex-col items-center gap-2">
               <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${currentStep >= idx ? 'bg-saffron text-white shadow-lg shadow-saffron/30 scale-110' : 'bg-rice-white border-2 border-cream text-earth-brown/40'}`}>
                 {currentStep > idx ? <CheckCircle2 size={22} /> : idx + 1}
               </div>
               <span className={`text-xs font-bold uppercase tracking-widest ${currentStep >= idx ? 'text-earth-brown' : 'text-earth-brown/40'}`}>{step}</span>
             </div>
           ))}
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl shadow-earth-brown/5 border border-cream p-6 md:p-12 min-h-[400px] relative overflow-hidden">
          <AnimatePresence mode="wait">
            
            {currentStep === 0 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                 <div className="flex items-center gap-4 mb-8 text-earth-brown">
                   <div className="p-3 bg-saffron/10 text-saffron rounded-full"><Truck size={24} /></div>
                   <h2 className="font-yatra text-2xl md:text-3xl">Delivery Details</h2>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-dmsans">
                   <div>
                     <label className="text-[11px] font-bold text-earth-brown/60 uppercase tracking-widest mb-1.5 block">Full Name</label>
                     <input value={address.fullName} onChange={e=>setAddress({...address, fullName: e.target.value})} className="w-full border border-cream rounded-xl px-4 py-3 bg-rice-white outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all shadow-inner" />
                   </div>
                   <div>
                     <label className="text-[11px] font-bold text-earth-brown/60 uppercase tracking-widest mb-1.5 block">Phone Number</label>
                     <input value={address.phone} onChange={e=>setAddress({...address, phone: e.target.value})} className="w-full border border-cream rounded-xl px-4 py-3 bg-rice-white outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all shadow-inner" />
                   </div>
                   <div className="md:col-span-2">
                     <label className="text-[11px] font-bold text-earth-brown/60 uppercase tracking-widest mb-1.5 block">Address Line 1</label>
                     <input value={address.line1} onChange={e=>setAddress({...address, line1: e.target.value})} className="w-full border border-cream rounded-xl px-4 py-3 bg-rice-white outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all shadow-inner" />
                   </div>
                   <div>
                     <label className="text-[11px] font-bold text-earth-brown/60 uppercase tracking-widest mb-1.5 block">City</label>
                     <input value={address.city} onChange={e=>setAddress({...address, city: e.target.value})} className="w-full border border-cream rounded-xl px-4 py-3 bg-rice-white outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all shadow-inner" />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="text-[11px] font-bold text-earth-brown/60 uppercase tracking-widest mb-1.5 block">State</label>
                       <input value={address.state} onChange={e=>setAddress({...address, state: e.target.value})} className="w-full border border-cream rounded-xl px-4 py-3 bg-rice-white outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all shadow-inner" />
                     </div>
                     <div>
                       <label className="text-[11px] font-bold text-earth-brown/60 uppercase tracking-widest mb-1.5 block">Pincode</label>
                       <input value={address.pincode} onChange={e=>setAddress({...address, pincode: e.target.value})} className="w-full border border-cream rounded-xl px-4 py-3 bg-rice-white outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all shadow-inner font-jetbrains" />
                     </div>
                   </div>
                 </div>
                 <div className="pt-8 mt-4 border-t border-cream flex justify-end">
                   <button onClick={handleNext} disabled={!address.fullName || !address.line1 || !address.phone || !address.city} className="px-10 py-4 bg-earth-brown text-white font-bold rounded-xl hover:bg-saffron transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-earth-brown/10 hover:-translate-y-0.5 text-lg flex items-center gap-2">
                     Continue <ChevronRight size={18} />
                   </button>
                 </div>
              </motion.div>
            )}

            {currentStep === 1 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                 <div className="flex items-center gap-4 mb-8 text-earth-brown">
                   <div className="p-3 bg-saffron/10 text-saffron rounded-full"><ShoppingBag size={24} /></div>
                   <h2 className="font-yatra text-2xl md:text-3xl">Order Review</h2>
                 </div>
                 
                 <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 scrollbar-hide">
                   {items.map(item => (
                     <div key={item.id} className="flex gap-6 p-5 border border-cream rounded-2xl bg-rice-white/50 shadow-sm border-l-4" style={{borderLeftColor: item.orderType === 'bulk' ? '#F4A024' : '#4A7C59'}}>
                        <img src={item.product?.imageUrl} className="w-20 h-20 rounded-xl object-cover shadow-sm bg-white" />
                        <div className="flex-1">
                          <h4 className="font-yatra text-xl tracking-wide text-earth-brown mb-1">{item.product?.name}</h4>
                          <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${item.orderType === 'bulk' ? 'bg-saffron text-white' : 'bg-earth-brown/10 text-earth-brown'}`}>
                            {item.orderType}
                          </span>
                          <span className="text-sm text-earth-brown/60 font-bold ml-2">{item.variant?.weight}{item.variant?.unit} Pack</span>
                        </div>
                        <div className="text-right flex flex-col justify-center">
                          <div className="font-jetbrains font-bold text-2xl text-earth-brown">₹{((item.orderType === 'bulk' ? item.variant?.bulkPrice : item.variant?.price) * item.quantity).toLocaleString()}</div>
                          <div className="text-xs text-earth-brown/50 font-medium font-jetbrains uppercase mt-1">Qty: {item.quantity}  (@ ₹{item.orderType === 'bulk' ? item.variant?.bulkPrice : item.variant?.price}/unit)</div>
                        </div>
                     </div>
                   ))}
                 </div>

                 <div className="flex justify-between items-center pt-8 border-t border-cream">
                   <button onClick={handleBack} className="px-6 py-3 font-bold text-earth-brown/50 hover:text-earth-brown hover:bg-rice-white rounded-xl transition-all">Go Back</button>
                   <button onClick={handleNext} className="px-10 py-4 bg-earth-brown text-white font-bold rounded-xl hover:bg-saffron transition-all shadow-xl shadow-earth-brown/10 hover:-translate-y-0.5 text-lg flex items-center gap-2">
                     Proceed to Payment <ChevronRight size={18} />
                   </button>
                 </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                 <div className="flex items-center gap-4 mb-8 text-earth-brown">
                   <div className="p-3 bg-saffron/10 text-saffron rounded-full"><CreditCard size={24} /></div>
                   <h2 className="font-yatra text-2xl md:text-3xl">Payment Options</h2>
                 </div>
                 
                 <div className="space-y-4">
                   {[
                     { id: 'razorpay', label: 'Credit/Debit Card, Netbanking', icon: '💳' },
                     { id: 'upi', label: 'UPI (GPay, PhonePe, Paytm)', icon: '📱' },
                     { id: 'bank_transfer', label: 'NEFT / RTGS / Bank Transfer', icon: '🏦' },
                     { id: 'cod', label: 'Cash on Delivery (Below ₹50k)', icon: '💰' }
                   ].map(method => (
                     <label key={method.id} className={`flex items-center gap-5 p-5 rounded-2xl border-2 cursor-pointer transition-all shadow-sm hover:-translate-y-0.5 ${paymentMethod === method.id ? 'border-saffron bg-saffron/10 shadow-saffron/20' : 'border-cream bg-rice-white hover:border-earth-brown/20'}`}>
                       <input type="radio" name="payment" checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} className="w-5 h-5 accent-saffron scale-125" />
                       <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-sm border border-cream/50">{method.icon}</div>
                       <span className="font-bold font-dmsans text-lg text-earth-brown tracking-wide">{method.label}</span>
                     </label>
                   ))}
                 </div>

                 <div className="mt-8 pt-8 border-t border-cream">
                   <label className="flex items-center gap-4 cursor-pointer group bg-rice-white p-4 rounded-xl border border-transparent hover:border-cream transition-colors">
                     <input type="checkbox" checked={gstNeeded} onChange={e=>setGstNeeded(e.target.checked)} className="w-5 h-5 accent-saffron rounded shrink-0" />
                     <span className="font-bold text-earth-brown text-sm">I require a GST Invoice for this order (B2B Input Credit)</span>
                   </label>
                   {gstNeeded && (
                     <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-4 px-2">
                       <label className="text-[11px] font-bold text-earth-brown/60 uppercase tracking-widest mb-1.5 block">15-Digit GSTIN Number</label>
                       <input value={gstNumber} onChange={e=>setGstNumber(e.target.value)} placeholder="07AAAAA0000A1Z5" className="w-full border-2 border-saffron focus:ring-4 focus:ring-saffron/20 bg-white rounded-xl px-4 py-3 outline-none font-jetbrains font-bold uppercase tracking-widest text-lg shadow-inner" />
                     </motion.div>
                   )}
                 </div>

                 <div className="flex justify-between items-center pt-8 border-t border-cream mt-8">
                   <button onClick={handleBack} className="px-6 py-3 font-bold text-earth-brown/50 hover:text-earth-brown hover:bg-rice-white rounded-xl transition-all">Go Back</button>
                   <button onClick={placeOrder} className="px-10 py-5 bg-terracotta text-white font-bold rounded-2xl hover:bg-[#A0350B] transition-all shadow-xl shadow-terracotta/30 hover:-translate-y-1 text-xl flex items-center gap-3 tracking-wide">
                     <ShieldCheck size={24} /> Confirm Payment
                   </button>
                 </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center text-center py-16">
                 <motion.div 
                   initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}
                   className="w-32 h-32 bg-paddy-green/10 text-paddy-green border-4 border-paddy-green/20 rounded-full flex items-center justify-center mb-8 shadow-inner"
                 >
                   <CheckCircle2 size={64} />
                 </motion.div>
                 <h2 className="font-yatra text-5xl text-earth-brown mb-4 drop-shadow-sm">Order Placed!</h2>
                 <p className="text-earth-brown/70 font-dmsans max-w-md mb-10 text-lg leading-relaxed">
                   Thank you for choosing Annadaata. Your premium wholesale grains are being prepared for dispatch.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-5">
                   <Link href="/orders" className="px-10 py-4 bg-earth-brown text-white font-bold rounded-xl hover:bg-saffron transition-all shadow-xl hover:-translate-y-0.5 tracking-wide">View My Orders</Link>
                   <Link href="/" className="px-10 py-4 bg-rice-white border-2 border-cream text-earth-brown font-bold rounded-xl hover:border-saffron hover:bg-white transition-all tracking-wide">Continue Shopping</Link>
                 </div>
              </motion.div>
            )}
            
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
