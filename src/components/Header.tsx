import Link from 'next/link';
import { auth } from '@/lib/auth';
import { getCartCount } from '@/actions/cart';
import { getWishlistCount } from '@/actions/wishlist';
import { getInitials } from '@/lib/utils';
import SignOutButton from './SignOutButton';

export default async function Header() {
  const session = await auth();
  const cartCount = await getCartCount();
  const wishlistCount = session?.user ? await getWishlistCount() : 0;

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo" id="logo">
          <span className="logo-icon">⚡</span>ShopVibe
        </Link>

        <nav className="nav-links">
          <Link href="/products" className="nav-link" id="nav-products">
            Products
          </Link>

          {session?.user ? (
            <>
              <Link href="/wishlist" className="nav-link cart-btn" id="nav-wishlist" title="Wishlist">
                ❤️
                {wishlistCount > 0 && (
                  <span className="cart-badge wishlist-badge">{wishlistCount}</span>
                )}
              </Link>
              <Link href="/cart" className="nav-link cart-btn" id="nav-cart" title="Cart">
                🛒
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </Link>
              <Link href="/orders" className="nav-link" id="nav-orders">
                Orders
              </Link>
              <Link href="/profile" className="nav-link" id="nav-profile">
                <span className="user-avatar">
                  {getInitials(session.user.name || session.user.email || 'U')}
                </span>
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="nav-link" id="nav-login">
                Log in
              </Link>
              <Link href="/signup" className="btn btn-primary btn-sm" id="nav-signup">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
