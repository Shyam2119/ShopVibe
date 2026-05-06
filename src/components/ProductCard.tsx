'use client';

import { formatPrice } from '@/lib/utils';
import { addToCart } from '@/actions/cart';
import Link from 'next/link';
import { useTransition, useState, useEffect } from 'react';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  brand?: string;
  image: string;
  category: string;
  stock: number;
}

export default function ProductCard({ id, name, price, originalPrice, discount, brand, image, category, stock }: ProductCardProps) {
  const [isPending, startTransition] = useTransition();

  const handleAddToCart = () => {
    startTransition(async () => {
      await addToCart(id);
    });
  };

  const [deliveryStr, setDeliveryStr] = useState<string>('');

  useEffect(() => {
    // Generate a pseudo-random but stable delivery date based on product ID
    const charCodeSum = id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const daysToAdd = 3 + (charCodeSum % 5);
    
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + daysToAdd);
    setDeliveryStr(deliveryDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
  }, [id]);

  return (
    <div className="product-card animate-in" id={`product-card-${id}`}>
      <Link href={`/products/${id}`}>
        <div className="product-card-image">
          <img src={image} alt={name} loading="lazy" />
          <span className="product-card-category">{category}</span>
          {discount && discount > 0 && (
            <span className="discount-badge">-{discount}%</span>
          )}
        </div>
      </Link>
      <div className="product-card-body">
        {brand && <span className="product-brand">{brand}</span>}
        <Link href={`/products/${id}`}>
          <h3 className="product-card-name">{name}</h3>
        </Link>
        <div className="price-block">
          <span className="product-card-price">{formatPrice(price)}</span>
          {originalPrice && originalPrice > price && (
            <>
              <span className="original-price">{formatPrice(originalPrice)}</span>
              <span className="discount-text">{discount}% off</span>
            </>
          )}
        </div>
        <div className="delivery-info">
          <span className="delivery-icon">🚚</span>
          <span>Free delivery by <strong>{deliveryStr || '...'}</strong></span>
        </div>
        <div className="product-card-footer">
          <button
            className="btn btn-primary btn-sm"
            onClick={handleAddToCart}
            disabled={isPending || stock === 0}
            id={`add-to-cart-${id}`}
            style={{ flex: 1 }}
          >
            {stock === 0 ? 'Out of stock' : isPending ? 'Adding...' : '🛒 Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
