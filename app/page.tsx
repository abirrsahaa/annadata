import HeroSection from '@/components/home/HeroSection';
import BrandCarousel from '@/components/home/BrandCarousel';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import BulkOrderBanner from '@/components/home/BulkOrderBanner';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import prisma from '@/lib/db';

export const revalidate = 3600; // revalidate every hour for performance

export default async function Home() {
  const brands = await prisma.brand.findMany({
    orderBy: { name: 'asc' }
  });

  const featured = await prisma.product.findMany({
    take: 8,
    orderBy: { createdAt: 'desc' }, // fallback for featured
    include: {
      brand: true,
      variants: { orderBy: { price: 'asc' } }
    }
  });

  return (
    <>
      <HeroSection />
      <BrandCarousel brands={brands} />
      <WhyChooseUs />
      <FeaturedProducts products={featured} />
      <BulkOrderBanner />
      <TestimonialsSection />
    </>
  );
}
