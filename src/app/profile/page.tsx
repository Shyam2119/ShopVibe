import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getInitials } from '@/lib/utils';
import Link from 'next/link';

export const metadata = { title: 'Profile — ShopVibe' };

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const [orderCount, cartCount] = await Promise.all([
    prisma.order.count({ where: { userId: session.user.id } }),
    prisma.cartItem.aggregate({ where: { userId: session.user.id }, _sum: { quantity: true } }),
  ]);

  return (
    <div className="profile-page">
      <div className="container">
        <h1 className="page-title">Profile</h1>
        <div className="glass-card profile-card animate-in">
          <div className="profile-header">
            <div className="profile-avatar">
              {getInitials(session.user.name || session.user.email || 'U')}
            </div>
            <div className="profile-info">
              <h2>{session.user.name || 'User'}</h2>
              <p>{session.user.email}</p>
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat-card">
              <div className="stat-value">{orderCount}</div>
              <div className="stat-label">Total Orders</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{cartCount._sum.quantity || 0}</div>
              <div className="stat-label">Cart Items</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/orders" className="btn btn-secondary">View Orders</Link>
            <Link href="/cart" className="btn btn-secondary">View Cart</Link>
            <Link href="/products" className="btn btn-primary">Shop Now</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
