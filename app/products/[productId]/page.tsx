/* eslint-disable @next/next/no-img-element */
import prisma from '@/lib/db';
import { notFound } from 'next/navigation';
import OrderTypeSelector from '@/components/product/OrderTypeSelector';
import Link from 'next/link';

export default async function ProductPage({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { brand: true, variants: { orderBy: { weight: 'asc' } } }
  });

  if (!product) notFound();

  // If we had related products, we'd fetch them here, omitting for brevity.

  let gallery = [];
  try { gallery = JSON.parse(product.imageGallery as string) || []; } catch(e){}

  return (
    <div className="bg-white min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="text-sm font-medium text-earth-brown/50 mb-8 flex items-center gap-2">
           <Link href="/" className="hover:text-saffron transition-colors">Home</Link>
           <span>/</span>
           <Link href={`/brands/${product.brand.slug}`} className="hover:text-saffron transition-colors">{product.brand.name}</Link>
           <span>/</span>
           <span className="text-earth-brown">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[4/3] bg-rice-white rounded-[2rem] overflow-hidden border border-cream relative group shadow-sm">
               <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full text-sm font-bold shadow-lg text-earth-brown border border-cream">
                 {product.riceType}
               </div>
               {product.isFeatured && (
                 <div className="absolute top-6 right-6 bg-saffron text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg">
                   Featured
                 </div>
               )}
            </div>
            {gallery.length > 0 && (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                 {[product.imageUrl, ...gallery].map((img: string, i: number) => (
                    <div key={i} className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-transparent hover:border-saffron focus:border-saffron cursor-pointer flex-shrink-0 bg-rice-white transition-all shadow-sm">
                       <img src={img} alt="" className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                 ))}
              </div>
            )}
            
            <div className="pt-8 border-t border-cream hidden lg:block">
               <h3 className="font-yatra text-2xl text-earth-brown mb-4">Origin Story</h3>
               <p className="font-dmsans text-earth-brown/80 leading-relaxed bg-rice-white p-6 rounded-2xl border border-cream">
                 Sourced from the heart of {product.origin}, this {product.riceType} reflects generations of farming expertise. The unique soil composition and climate of {product.origin} give {product.name} its distinct flavor profile and aroma that {product.brand.name} is famous for.
               </p>
            </div>
          </div>

          {/* Right Column: Title & Booking */}
          <div className="lg:col-span-5 flex flex-col justify-start pt-2">
            <Link href={`/brands/${product.brand.slug}`} className="text-saffron font-bold text-sm tracking-widest uppercase mb-3 inline-block hover:underline w-max">
              {product.brand.name}
            </Link>
            <h1 className="font-yatra text-4xl md:text-5xl text-earth-brown mb-5 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-8 bg-rice-white w-max px-4 py-2 rounded-full border border-cream">
              <div className="flex text-saffron text-lg">★★★★☆</div>
              <span className="text-sm font-bold text-earth-brown/70 ml-2">4.8</span>
              <span className="text-sm text-earth-brown/50 underline cursor-pointer hover:text-saffron ml-1">(128 Reviews)</span>
            </div>

            <p className="text-earth-brown/80 font-dmsans leading-relaxed mb-8 text-lg">
              {product.longDescription}
            </p>

            <div className="grid grid-cols-3 gap-4 mb-10">
              <div className="bg-rice-white p-4 rounded-xl border border-cream flex flex-col items-center justify-center text-center shadow-sm">
                 <div className="text-[10px] text-earth-brown/50 uppercase tracking-widest font-bold mb-2">Aroma</div>
                 <div className="font-yatra text-xl text-saffron">{product.aroma}</div>
              </div>
              <div className="bg-rice-white p-4 rounded-xl border border-cream flex flex-col items-center justify-center text-center shadow-sm">
                 <div className="text-[10px] text-earth-brown/50 uppercase tracking-widest font-bold mb-2">Length</div>
                 <div className="font-yatra text-xl text-saffron">{product.grainLength}</div>
              </div>
              <div className="bg-rice-white p-4 rounded-xl border border-cream flex flex-col items-center justify-center text-center shadow-sm">
                 <div className="text-[10px] text-earth-brown/50 uppercase tracking-widest font-bold mb-2">Cook Time</div>
                 <div className="font-yatra text-xl text-saffron">{product.cookingTime}</div>
              </div>
            </div>

            <OrderTypeSelector product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
