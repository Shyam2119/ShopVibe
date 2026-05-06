'use client';

import { formatPrice } from '@/lib/utils';
import { removeFromCart, updateCartQuantity } from '@/actions/cart';
import { useTransition } from 'react';

interface CartItemProps {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
}

export default function CartItem({ id, quantity, product }: CartItemProps) {
  const [isPending, startTransition] = useTransition();

  const handleQuantityChange = (newQuantity: number) => {
    startTransition(async () => {
      await updateCartQuantity(id, newQuantity);
    });
  };

  const handleRemove = () => {
    startTransition(async () => {
      await removeFromCart(id);
    });
  };

  return (
    <div className="cart-item" id={`cart-item-${id}`} style={{ opacity: isPending ? 0.6 : 1 }}>
      <div className="cart-item-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="cart-item-info">
        <p className="cart-item-name">{product.name}</p>
        <p className="cart-item-price">{formatPrice(product.price)}</p>
      </div>
      <div className="cart-item-actions">
        <div className="qty-control">
          <button className="qty-btn" onClick={() => handleQuantityChange(quantity - 1)} disabled={isPending}>
            −
          </button>
          <span className="qty-value">{quantity}</span>
          <button className="qty-btn" onClick={() => handleQuantityChange(quantity + 1)} disabled={isPending}>
            +
          </button>
        </div>
        <span style={{ fontWeight: 700, minWidth: '80px', textAlign: 'right' }}>
          {formatPrice(product.price * quantity)}
        </span>
        <button className="btn btn-danger btn-sm" onClick={handleRemove} disabled={isPending}>
          ✕
        </button>
      </div>
    </div>
  );
}
