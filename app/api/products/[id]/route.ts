import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        brand: true,
        variants: true
      }
    });

    if (!product) {
      // maybe it's a slug being requested
      const productBySlug = await prisma.product.findUnique({
        where: { slug: id },
        include: {
          brand: true,
          variants: true
        }
      });
      if (!productBySlug) {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
      }
      
      const relatedProductsBySlug = await prisma.product.findMany({
        where: { brandId: productBySlug.brandId, id: { not: productBySlug.id } },
        take: 4,
        include: { brand: true, variants: true }
      });
  
      return NextResponse.json({ product: productBySlug, relatedProducts: relatedProductsBySlug });
    }

    const relatedProducts = await prisma.product.findMany({
      where: { brandId: product.brandId, id: { not: product.id } },
      take: 4,
      include: { brand: true, variants: true }
    });

    return NextResponse.json({ product, relatedProducts });
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}
