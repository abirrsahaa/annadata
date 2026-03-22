/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { auth } from '@/lib/auth';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const orders = await prisma.order.findMany({
      where: { userId: session.user.id },
      orderBy: { placedAt: 'desc' },
      include: { items: { include: { product: true } } }
    });
    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { shippingAddress, billingAddress, paymentMethod, items, subtotal, deliveryCharge, gstAmount, totalAmount, notes, gstNumber } = await req.json();

    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        shippingAddress: JSON.stringify(shippingAddress),
        billingAddress: JSON.stringify(billingAddress),
        paymentMethod,
        subtotal,
        deliveryCharge,
        gstAmount,
        totalAmount,
        notes,
        gstNumber,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
            priceAtPurchase: item.price,
            orderType: item.orderType
          }))
        }
      }
    });

    // Clear user cart
    const cart = await prisma.cart.findUnique({ where: { userId: session.user.id } });
    if (cart) {
      await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    }

    return NextResponse.json({ orderId: order.id });
  } catch (error) {
    console.error("Failed to place order:", error);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}
