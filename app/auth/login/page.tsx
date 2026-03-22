"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export default function LoginPage() {
  const { register, handleSubmit } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data: any) => {
    await signIn('credentials', { ...data, callbackUrl: '/checkout' });
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-rice-white py-12 px-6">
      <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl border border-cream relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-saffron to-terracotta"></div>
        <h1 className="font-yatra text-4xl text-earth-brown mb-2 text-center mt-2">Welcome Back</h1>
        <p className="text-center text-earth-brown/60 mb-8 font-dmsans">Login to your Annadaata wholesale account</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="text-sm font-bold text-earth-brown/80 mb-2 block uppercase tracking-wide">Email Address</label>
            <input {...register('email')} className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron focus:ring-1 focus:ring-saffron font-jetbrains transition-all" placeholder="partner@example.com" />
          </div>
          <div>
            <label className="text-sm font-bold text-earth-brown/80 mb-2 block uppercase tracking-wide">Password</label>
            <input type="password" {...register('password')} className="w-full bg-rice-white border border-cream rounded-xl px-4 py-3 outline-none focus:border-saffron focus:ring-1 focus:ring-saffron font-jetbrains transition-all" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full py-4 bg-earth-brown text-white font-bold rounded-xl hover:bg-saffron transition-all mt-6 font-dmsans tracking-wide shadow-md hover:-translate-y-0.5 text-lg">
            Login Securely
          </button>
        </form>

        <div className="my-8 flex items-center gap-4 text-earth-brown/30">
          <div className="h-px bg-cream flex-1"></div>
          <span className="text-xs font-bold uppercase tracking-widest">or</span>
          <div className="h-px bg-cream flex-1"></div>
        </div>

        <button onClick={() => signIn('google', { callbackUrl: '/checkout' })} className="w-full py-3.5 bg-white border-2 border-cream text-earth-brown font-bold rounded-xl hover:border-saffron hover:bg-rice-white transition-all flex items-center justify-center gap-3">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
          Continue with Google
        </button>

        <p className="text-center mt-8 text-sm text-earth-brown/70 font-dmsans">
          Don&apos;t have an account? <Link href="/auth/register" className="text-saffron font-bold hover:underline">Register for Wholesale</Link>
        </p>
      </div>
    </div>
  )
}
