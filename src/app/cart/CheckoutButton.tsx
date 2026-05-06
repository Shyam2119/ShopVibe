'use client';

import { placeOrder } from '@/actions/orders';
import { useTransition } from 'react';

export default function CheckoutButton() {
  const [isPending, startTransition] = useTransition();

  const handleCheckout = () => {
    startTransition(async () => {
      await placeOrder();
    });
  };

  return (
    <button
      className="btn btn-primary btn-lg"
      onClick={handleCheckout}
      disabled={isPending}
      id="checkout-btn"
      style={{ width: '100%', marginTop: '20px' }}
    >
      {isPending ? 'Processing...' : '🔒 Place Order'}
    </button>
  );
}
