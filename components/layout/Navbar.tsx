"use client";

import Link from 'next/link';
import { Search, ShoppingCart, Menu, User } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import { useAuthStore } from '@/lib/store/authStore';
import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import clsx from 'clsx';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, openDrawer } = useCartStore();
  const { openAuthModal } = useAuthStore();
  const { data: session } = useSession();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={clsx(
      "fixed top-0 w-full z-50 transition-all duration-300 flex items-center justify-between px-6 py-4 border-b",
      scrolled ? "bg-rice-white/80 backdrop-blur-md border-muted-gold/20 shadow-sm" : "bg-transparent border-transparent"
    )}>
      <div className="flex items-center gap-4">
        <Menu className="md:hidden text-earth-brown cursor-pointer" />
        <Link href="/" className="font-yatra text-2xl tracking-wide text-saffron font-bold flex items-center gap-2 drop-shadow-sm">
          🌾 ANNADAATA
        </Link>
      </div>
      
      <div className="hidden md:flex items-center gap-8 font-dmsans text-earth-brown font-medium">
        <Link href="/" className="hover:text-saffron transition-colors">Home</Link>
        <Link href="/brands/india-gate" className="hover:text-saffron transition-colors">Brands</Link>
        <Link href="/cart" className="hover:text-saffron transition-colors">Bulk Orders</Link>
        <Link href="/" className="hover:text-saffron transition-colors">About</Link>
      </div>

      <div className="flex items-center gap-5">
        <button aria-label="Search" className="text-earth-brown hover:text-saffron transition-transform hover:scale-110">
          <Search size={22} />
        </button>
        <button 
          aria-label="Cart"
          onClick={openDrawer} 
          className="relative text-earth-brown hover:text-saffron transition-transform hover:scale-110"
        >
          <ShoppingCart size={22} />
          {totalItems() > 0 && (
            <span className="absolute -top-2 -right-2 bg-terracotta text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-rice-white">
              {totalItems()}
            </span>
          )}
        </button>
        {session ? (
           <Link href="/orders" aria-label="Profile" className="text-saffron transition-transform hover:scale-110">
             <User size={22} />
           </Link>
        ) : (
           <button aria-label="Login" onClick={openAuthModal} className="text-earth-brown hover:text-saffron transition-transform hover:scale-110">
             <User size={22} />
           </button>
        )}
      </div>
    </nav>
  );
}
