import { getCartItems } from '@/actions/cart';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
import CartItem from '@/components/CartItem';
import Link from 'next/link';
import CheckoutButton from './CheckoutButton';

export const metadata = { title: 'Cart — ShopVibe' };

export default async function CartPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const items = await getCartItems();
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1 className="page-title">Shopping Cart</h1>
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h3 className="empty-title">Your cart is empty</h3>
            <p className="empty-text">Add some products to get started!</p>
            <Link href="/products" className="btn btn-primary">Browse Products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        <p className="page-subtitle">{itemCount} item{itemCount !== 1 ? 's' : ''} in your cart</p>
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <CartItem key={item.id} id={item.id} quantity={item.quantity} product={item.product} />
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({itemCount} items)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: 'var(--success)' }}>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <CheckoutButton />
          </div>
        </div>
      </div>
    </div>
  );
}
