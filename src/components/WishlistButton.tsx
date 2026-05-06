'use client';

import { toggleWishlist } from '@/actions/wishlist';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';

interface WishlistButtonProps {
  productId: string;
  isWishlisted: boolean;
  size?: 'sm' | 'lg';
}

export default function WishlistButton({ productId, isWishlisted: initial, size = 'sm' }: WishlistButtonProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleToggle = () => {
    startTransition(async () => {
      const result = await toggleWishlist(productId);
      if (result?.error?.includes('sign in')) {
        router.push('/login');
      }
    });
  };

  return (
    <button
      className={`wishlist-btn ${size === 'lg' ? 'wishlist-btn-lg' : ''} ${initial ? 'wishlisted' : ''}`}
      onClick={handleToggle}
      disabled={isPending}
      title={initial ? 'Remove from wishlist' : 'Add to wishlist'}
      id={`wishlist-${productId}`}
    >
      {initial ? '❤️' : '🤍'}
    </button>
  );
}
