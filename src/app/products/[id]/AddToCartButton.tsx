'use client';

import { addToCart } from '@/actions/cart';
import { placeOrder } from '@/actions/orders';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';

export default function AddToCartButton({ productId, stock }: { productId: string; stock: number }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleAdd = () => {
    startTransition(async () => {
      const result = await addToCart(productId);
      if (result?.error?.includes('sign in')) {
        router.push('/login');
      }
    });
  };

  const handleBuyNow = () => {
    startTransition(async () => {
      const cartResult = await addToCart(productId);
      if (cartResult?.error?.includes('sign in')) {
        router.push('/login');
        return;
      }
      await placeOrder();
    });
  };

  return (
    <div className="buy-actions">
      <button
        className="btn btn-secondary btn-lg"
        onClick={handleAdd}
        disabled={isPending || stock === 0}
        id="add-to-cart-detail"
      >
        {stock === 0 ? 'Out of Stock' : isPending ? 'Please wait...' : '🛒 Add to Cart'}
      </button>
      <button
        className="btn btn-primary btn-lg"
        onClick={handleBuyNow}
        disabled={isPending || stock === 0}
        id="buy-now-btn"
      >
        {isPending ? 'Processing...' : '⚡ Buy Now'}
      </button>
    </div>
  );
}
