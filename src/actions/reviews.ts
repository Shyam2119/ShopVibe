'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function addReview(productId: string, rating: number, comment: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Please sign in to leave a review' };
  }

  if (rating < 1 || rating > 5) {
    return { error: 'Rating must be between 1 and 5' };
  }

  if (!comment.trim()) {
    return { error: 'Please write a comment' };
  }

  try {
    const existing = await prisma.review.findUnique({
      where: { userId_productId: { userId: session.user.id, productId } },
    });

    if (existing) {
      await prisma.review.update({
        where: { id: existing.id },
        data: { rating, comment },
      });
    } else {
      await prisma.review.create({
        data: { userId: session.user.id, productId, rating, comment },
      });
    }

    revalidatePath(`/products/${productId}`);
    return { success: true };
  } catch {
    return { error: 'Failed to submit review' };
  }
}

export async function deleteReview(reviewId: string) {
  const session = await auth();
  if (!session?.user?.id) return { error: 'Unauthorized' };

  try {
    await prisma.review.delete({
      where: { id: reviewId, userId: session.user.id },
    });
    revalidatePath('/');
    return { success: true };
  } catch {
    return { error: 'Failed to delete review' };
  }
}

export async function getProductReviews(productId: string) {
  return prisma.review.findMany({
    where: { productId },
    include: { user: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getProductRating(productId: string) {
  const result = await prisma.review.aggregate({
    where: { productId },
    _avg: { rating: true },
    _count: { rating: true },
  });
  return {
    average: result._avg.rating || 0,
    count: result._count.rating,
  };
}
