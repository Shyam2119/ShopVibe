import { getWishlistItems } from '@/actions/wishlist';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export const metadata = { title: 'Wishlist — ShopVibe' };

export default async function WishlistPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const items = await getWishlistItems();

  return (
    <div className="section">
      <div className="container">
        <h1 className="page-title">Your Wishlist</h1>
        <p className="page-subtitle">
          {items.length} item{items.length !== 1 ? 's' : ''} saved for later
        </p>

        {items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">❤️</div>
            <h3 className="empty-title">Your wishlist is empty</h3>
            <p className="empty-text">Save products you love to find them later!</p>
            <Link href="/products" className="btn btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="product-grid">
            {items.map((item) => (
              <ProductCard key={item.product.id} {...item.product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
