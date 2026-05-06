'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function placeOrder() {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Please sign in to place an order' };
  }

  const cartItems = await prisma.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true },
  });

  if (cartItems.length === 0) {
    return { error: 'Your cart is empty' };
  }

  // Check stock availability
  for (const item of cartItems) {
    if (item.product.stock < item.quantity) {
      return { error: `"${item.product.name}" is out of stock` };
    }
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  try {
    const order = await prisma.$transaction(async (tx) => {
      // Create the order
      const newOrder = await tx.order.create({
        data: {
          userId: session.user.id,
          total,
          status: 'confirmed',
          items: {
            create: cartItems.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
            })),
          },
        },
      });

      // Decrement stock
      for (const item of cartItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // Clear cart
      await tx.cartItem.deleteMany({
        where: { userId: session.user.id },
      });

      return newOrder;
    });

    revalidatePath('/', 'layout');
    redirect(`/orders/${order.id}`);
  } catch (error) {
    if ((error as { digest?: string })?.digest?.startsWith('NEXT_REDIRECT')) {
      throw error;
    }
    return { error: 'Failed to place order. Please try again.' };
  }
}

export async function getOrders() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  return prisma.order.findMany({
    where: { userId: session.user.id },
    include: {
      items: {
        include: {
          product: {
            select: { id: true, name: true, image: true },
          },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getOrderById(orderId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }

  return prisma.order.findUnique({
    where: { id: orderId, userId: session.user.id },
    include: {
      items: {
        include: {
          product: {
            select: { id: true, name: true, image: true },
          },
        },
      },
    },
  });
}
