'use server';

import { prisma } from '@/lib/prisma';

export async function getProducts(search?: string, category?: string, sort?: string) {
  const where: Record<string, unknown> = {};

  if (search) {
    where.OR = [
      { name: { contains: search } },
      { description: { contains: search } },
    ];
  }

  if (category && category !== 'All') {
    where.category = category;
  }

  let orderBy: Record<string, string> = { createdAt: 'desc' };
  if (sort === 'price-low') orderBy = { price: 'asc' };
  else if (sort === 'price-high') orderBy = { price: 'desc' };
  else if (sort === 'discount') orderBy = { discount: 'desc' };
  else if (sort === 'newest') orderBy = { createdAt: 'desc' };

  return prisma.product.findMany({
    where,
    orderBy,
  });
}

export async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: { featured: true },
    take: 6,
    orderBy: { createdAt: 'desc' },
  });
}

export async function getDealsOfTheDay() {
  return prisma.product.findMany({
    where: { discount: { gt: 20 } },
    orderBy: { discount: 'desc' },
    take: 4,
  });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
  });
}

export async function getCategories() {
  const products = await prisma.product.findMany({
    select: { category: true },
    distinct: ['category'],
    orderBy: { category: 'asc' },
  });
  return products.map((p) => p.category);
}
