import BrandHeader from '@/components/brand/BrandHeader';
import ProductCard from '@/components/product/ProductCard';
import prisma from '@/lib/db';
import { notFound } from 'next/navigation';

export default async function BrandPage({ params }: { params: Promise<{ brandSlug: string }> }) {
  const { brandSlug } = await params;
  const brand = await prisma.brand.findUnique({
    where: { slug: brandSlug },
    include: {
      products: {
        include: {
          brand: true,
          variants: { orderBy: { price: 'asc' } }
        }
      }
    }
  });

  if (!brand) notFound();

  return (
    <div className="bg-rice-white min-h-screen">
      <BrandHeader brand={brand} productCount={brand.products.length} />
      
      {/* Sticky Filter Bar */}
      <div className="sticky top-[72px] z-40 bg-white/80 backdrop-blur-md border-b border-cream py-4 px-6 shadow-sm hidden md:block">
         <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex gap-2">
               <select className="bg-rice-white border border-cream text-sm rounded-lg px-3 py-2 font-dmsans text-earth-brown focus:ring-1 focus:ring-saffron outline-none cursor-pointer">
                  <option>Rice Type: All</option>
                  <option>Basmati</option>
                  <option>Sona Masuri</option>
               </select>
               <select className="bg-rice-white border border-cream text-sm rounded-lg px-3 py-2 font-dmsans text-earth-brown focus:ring-1 focus:ring-saffron outline-none cursor-pointer">
                  <option>Sort: Popular</option>
                  <option>Price: Low to High</option>
               </select>
            </div>
            <div className="text-sm text-earth-brown/60 font-medium bg-cream/50 px-4 py-2 rounded-full">
               Showing {brand.products.length} products
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
           {brand.products.map(product => (
              <ProductCard key={product.id} product={product} />
           ))}
        </div>
      </div>
    </div>
  );
}
