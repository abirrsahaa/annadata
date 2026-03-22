import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-earth-brown text-cream pt-16 pb-8 border-t-4 border-saffron">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        <div className="space-y-4">
          <h3 className="font-yatra text-2xl text-saffron tracking-wide flex items-center gap-2">
            🌾 ANNADAATA
          </h3>
          <p className="text-sm text-cream/80 leading-relaxed font-dmsans">
            India&apos;s premium wholesale rice connection. Sourcing the finest grains directly from the farms to your warehouse.
          </p>
          <div className="flex gap-4 pt-2">
            <Link href="#" className="hover:text-saffron transition-transform hover:scale-110"><Facebook size={20} /></Link>
            <Link href="#" className="hover:text-saffron transition-transform hover:scale-110"><Instagram size={20} /></Link>
            <Link href="#" className="hover:text-saffron transition-transform hover:scale-110"><Twitter size={20} /></Link>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-yatra text-xl text-saffron">Our Brands</h4>
          <ul className="space-y-2 text-sm text-cream/80 font-dmsans">
            <li><Link href="/brands/india-gate" className="hover:text-saffron transition-colors">India Gate</Link></li>
            <li><Link href="/brands/dawaat" className="hover:text-saffron transition-colors">Dawaat</Link></li>
            <li><Link href="/brands/kohinoor" className="hover:text-saffron transition-colors">Kohinoor</Link></li>
            <li><Link href="/brands/sree-mahalakshmi" className="hover:text-saffron transition-colors">Sree Mahalakshmi</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-yatra text-xl text-saffron">Rice Types</h4>
          <ul className="space-y-2 text-sm text-cream/80 font-dmsans">
            <li><Link href="/search?type=Basmati" className="hover:text-saffron transition-colors">Aged Basmati</Link></li>
            <li><Link href="/search?type=Sona+Masuri" className="hover:text-saffron transition-colors">Sona Masuri</Link></li>
            <li><Link href="/search?type=Ponni" className="hover:text-saffron transition-colors">Ponni Raw</Link></li>
            <li><Link href="/search?type=Brown" className="hover:text-saffron transition-colors">Brown & Health</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-yatra text-xl text-saffron">Contact Us</h4>
          <ul className="space-y-3 text-sm text-cream/80 font-dmsans">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-saffron shrink-0 mt-0.5" />
              <span>124/A, Agrarian Layout, New Delhi, India 110001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-saffron shrink-0" />
              <span>+91 1800 123 4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-saffron shrink-0" />
              <span>wholesale@annadaata.in</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between text-xs text-cream/60 font-dmsans">
        <p>© {new Date().getFullYear()} Annadaata Wholesale. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span>GSTIN: 07AABCU9603R1ZM</span>
          <span>FSSAI: 10012011000123</span>
        </div>
      </div>
    </footer>
  );
}
