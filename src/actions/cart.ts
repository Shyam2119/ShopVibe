'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function addToCart(productId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Please sign in to add items to cart' };
  }

  try {
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId: {
          userId: session.user.id,
          productId,
        },
      },
    });

    if (existingItem) {
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + 1 },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          userId: session.user.id,
          productId,
          quantity: 1,
        },
      });
    }

    revalidatePath('/', 'layout');
    return { success: true };
  } catch {
    return { error: 'Failed to add item to cart' };
  }
}

export async function removeFromCart(cartItemId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Unauthorized' };
  }

  try {
    await prisma.cartItem.delete({
      where: { id: cartItemId, userId: session.user.id },
    });

    revalidatePath('/', 'layout');
    return { success: true };
  } catch {
    return { error: 'Failed to remove item' };
  }
}

export async function updateCartQuantity(cartItemId: string, quantity: number) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Unauthorized' };
  }

  if (quantity < 1) {
    return removeFromCart(cartItemId);
  }

  try {
    await prisma.cartItem.update({
      where: { id: cartItemId, userId: session.user.id },
      data: { quantity },
    });

    revalidatePath('/', 'layout');
    return { success: true };
  } catch {
    return { error: 'Failed to update quantity' };
  }
}

export async function getCartItems() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  return prisma.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true },
    orderBy: { product: { name: 'asc' } },
  });
}

export async function getCartCount() {
  const session = await auth();
  if (!session?.user?.id) {
    return 0;
  }

  const result = await prisma.cartItem.aggregate({
    where: { userId: session.user.id },
    _sum: { quantity: true },
  });

  return result._sum.quantity || 0;
}

export async function clearCart() {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Unauthorized' };
  }

  await prisma.cartItem.deleteMany({
    where: { userId: session.user.id },
  });

  revalidatePath('/', 'layout');
  return { success: true };
}
