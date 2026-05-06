import { getOrderById } from '@/actions/orders';
import { auth } from '@/lib/auth';
import { redirect, notFound } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({ params }: Props) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) notFound();

  return (
    <div className="order-detail">
      <div className="container">
        <Link href="/orders" className="btn btn-secondary btn-sm" style={{ marginBottom: '24px' }}>
          ← Back to orders
        </Link>

        <div className="order-detail-header">
          <h1 className="page-title">Order #{order.id.slice(-8).toUpperCase()}</h1>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span className={`badge ${order.status === 'confirmed' ? 'badge-success' : 'badge-warning'}`}>
              {order.status}
            </span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>Items</h2>
        <div className="order-detail-items">
          {order.items.map((item) => (
            <div key={item.id} className="order-detail-item">
              <div className="order-detail-item-img">
                <img src={item.product.image} alt={item.product.name} />
              </div>
              <div className="order-detail-item-info">
                <p className="order-detail-item-name">{item.product.name}</p>
                <p className="order-detail-item-meta">Qty: {item.quantity} × {formatPrice(item.price)}</p>
              </div>
              <span className="order-detail-item-total">{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <div className="order-summary-box">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(order.total)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span style={{ color: 'var(--success)' }}>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
