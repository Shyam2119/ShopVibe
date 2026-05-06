import { getOrders } from '@/actions/orders';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

export const metadata = { title: 'Orders — ShopVibe' };

export default async function OrdersPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const orders = await getOrders();

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="page-title">Your Orders</h1>
        <p className="page-subtitle">Track and review your purchase history</p>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3 className="empty-title">No orders yet</h3>
            <p className="empty-text">When you place an order, it will appear here.</p>
            <Link href="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <Link href={`/orders/${order.id}`} key={order.id} className="order-card" id={`order-${order.id}`}>
                <div className="order-header">
                  <div>
                    <p className="order-id">Order #{order.id.slice(-8).toUpperCase()}</p>
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <span className={`badge ${order.status === 'confirmed' ? 'badge-success' : order.status === 'pending' ? 'badge-warning' : 'badge-info'}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-items-preview">
                  {order.items.map((item) => (
                    <div key={item.id} className="order-item-thumb">
                      <img src={item.product.image} alt={item.product.name} />
                    </div>
                  ))}
                </div>
                <div className="order-footer">
                  <span className="order-total">{formatPrice(order.total)}</span>
                  <span className="section-link">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
