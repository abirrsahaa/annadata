"use client";
import React from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-rice-white py-12 px-6">
      <div className="w-full max-w-xl bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-cream relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-saffron to-[#4A7C59]"></div>
        <h1 className="font-yatra text-4xl text-earth-brown mb-2 text-center mt-2">Become a Partner</h1>
        <p className="text-center text-earth-brown/60 mb-8 font-dmsans">Register your business for Annadaata wholesale pricing</p>

        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); window.location.href='/auth/login'; }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-bold text-earth-brown/80 mb-2 block uppercase tracking-wider">Full Name</label>
              <input required className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron font-dmsans transition-all shadow-inner" placeholder="Rajesh Kumar" />
            </div>
            <div>
              <label className="text-xs font-bold text-earth-brown/80 mb-2 block uppercase tracking-wider">Phone Number</label>
              <input required className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron font-jetbrains transition-all shadow-inner" placeholder="+91 98765 43210" />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-earth-brown/80 mb-2 block uppercase tracking-wider">Business Name (Optional)</label>
              <input className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron font-dmsans transition-all shadow-inner" placeholder="Rajesh Traders Pvt. Ltd." />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-earth-brown/80 mb-2 block uppercase tracking-wider">GST Number (Optional)</label>
              <input className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron font-jetbrains transition-all shadow-inner uppercase" placeholder="22AAAAA0000A1Z5" />
            </div>
            <div className="md:col-span-2 mt-4 pt-6 border-t border-cream">
              <label className="text-xs font-bold text-earth-brown/80 mb-2 block uppercase tracking-wider">Email Address</label>
              <input type="email" required className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron font-jetbrains transition-all shadow-inner" placeholder="business@example.com" />
            </div>
            <div>
              <label className="text-xs font-bold text-earth-brown/80 mb-2 block uppercase tracking-wider">Password</label>
              <input type="password" required className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron font-jetbrains transition-all shadow-inner" placeholder="••••••••" />
            </div>
            <div>
              <label className="text-xs font-bold text-earth-brown/80 mb-2 block uppercase tracking-wider">Confirm Password</label>
              <input type="password" required className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron font-jetbrains transition-all shadow-inner" placeholder="••••••••" />
            </div>
          </div>

          <label className="flex items-start gap-4 mt-8 bg-rice-white p-4 rounded-xl border border-cream cursor-pointer group hover:border-saffron/50 transition-colors">
             <input type="checkbox" required className="mt-1 w-5 h-5 accent-saffron shrink-0" />
             <span className="text-sm text-earth-brown/70 leading-relaxed">
               I confirm that I am a verified food retail / wholesale entity and agree to the <span className="text-saffron font-bold hover:underline">Terms & Conditions</span> and <span className="text-saffron font-bold hover:underline">Privacy Policy</span>.
             </span>
          </label>

          <button type="submit" className="w-full py-4 bg-terracotta text-white font-bold rounded-xl hover:bg-[#A0350B] transition-all mt-8 font-dmsans text-lg tracking-wide shadow-lg shadow-terracotta/20 hover:-translate-y-0.5">
            Create Wholesale Account
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-earth-brown/70 font-dmsans">
          Already have an account? <Link href="/auth/login" className="text-saffron font-bold hover:underline">Login Securely</Link>
        </p>
      </div>
    </div>
  )
}
