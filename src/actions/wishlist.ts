'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function toggleWishlist(productId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Please sign in to use wishlist' };
  }

  try {
    const existing = await prisma.wishlist.findUnique({
      where: { userId_productId: { userId: session.user.id, productId } },
    });

    if (existing) {
      await prisma.wishlist.delete({ where: { id: existing.id } });
      revalidatePath('/', 'layout');
      return { success: true, wishlisted: false };
    } else {
      await prisma.wishlist.create({
        data: { userId: session.user.id, productId },
      });
      revalidatePath('/', 'layout');
      return { success: true, wishlisted: true };
    }
  } catch {
    return { error: 'Failed to update wishlist' };
  }
}

export async function getWishlistItems() {
  const session = await auth();
  if (!session?.user?.id) return [];

  return prisma.wishlist.findMany({
    where: { userId: session.user.id },
    include: { product: true },
    orderBy: { createdAt: 'desc' },
  });
}

export async function isWishlisted(productId: string) {
  const session = await auth();
  if (!session?.user?.id) return false;

  const item = await prisma.wishlist.findUnique({
    where: { userId_productId: { userId: session.user.id, productId } },
  });
  return !!item;
}

export async function getWishlistCount() {
  const session = await auth();
  if (!session?.user?.id) return 0;

  return prisma.wishlist.count({ where: { userId: session.user.id } });
}
