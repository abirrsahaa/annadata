/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const brand = searchParams.get('brand');
    const type = searchParams.get('type');
    const sort = searchParams.get('sort');
    const featured = searchParams.get('featured');

    const where: any = {};
    if (brand) where.brand = { slug: brand };
    if (type) where.riceType = type;
    if (featured === 'true') where.isFeatured = true;

    const products = await prisma.product.findMany({
      where,
      include: {
        brand: true,
        variants: true
      }
    });

    if (sort === 'price_asc') {
       products.sort((a, b) => (a.variants[0]?.price || 0) - (b.variants[0]?.price || 0));
    } else if (sort === 'price_desc') {
       products.sort((a, b) => (b.variants[0]?.price || 0) - (a.variants[0]?.price || 0));
    }

    return NextResponse.json({ products });
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
