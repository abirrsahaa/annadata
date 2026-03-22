import type { Metadata } from "next";
import { Yatra_One, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Providers } from "@/components/providers";
import CartDrawer from "@/components/cart/CartDrawer";

const yatraOne = Yatra_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yatra-one",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Annadaata | Premium Indian Wholesale Rice",
  description: "Sourced from India&apos;s Finest Fields. Premium wholesale rice delivering true farm-to-table quality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${yatraOne.variable} ${dmSans.variable} ${jetbrainsMono.variable} antialiased selection:bg-saffron selection:text-white bg-rice-white`}
      >
        <Providers>
          <CartDrawer />
          <Navbar />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
