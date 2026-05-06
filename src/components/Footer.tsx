import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-text">
          © {new Date().getFullYear()} ShopVibe. All rights reserved.
        </p>
        <div className="footer-links">
          <Link href="/products">Products</Link>
          <Link href="/orders">Orders</Link>
        </div>
      </div>
    </footer>
  );
}
