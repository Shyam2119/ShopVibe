import Link from 'next/link';
import { getFeaturedProducts, getDealsOfTheDay } from '@/actions/products';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';

export default async function HomePage() {
  const [featured, deals] = await Promise.all([
    getFeaturedProducts(),
    getDealsOfTheDay(),
  ]);

  const [productCount, userCount, orderCount] = await Promise.all([
    prisma.product.count(),
    prisma.user.count(),
    prisma.order.count(),
  ]);

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            New arrivals every week
          </div>
          <h1>
            Shop the Future of<br />
            <span className="gradient-text">Premium Tech</span>
          </h1>
          <p>
            Curated collection of cutting-edge gadgets, audio gear, and accessories.
            Experience technology that moves with you.
          </p>
          <div className="hero-actions">
            <Link href="/products" className="btn btn-primary btn-lg" id="hero-shop-btn">
              Browse Products
            </Link>
            <Link href="/signup" className="btn btn-secondary btn-lg" id="hero-signup-btn">
              Create Account
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item animate-in">
              <span className="stat-number">{productCount}+</span>
              <span className="stat-desc">Premium Products</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item animate-in" style={{ animationDelay: '0.1s' }}>
              <span className="stat-number">{userCount}+</span>
              <span className="stat-desc">Happy Customers</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item animate-in" style={{ animationDelay: '0.2s' }}>
              <span className="stat-number">{orderCount}+</span>
              <span className="stat-desc">Orders Delivered</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item animate-in" style={{ animationDelay: '0.3s' }}>
              <span className="stat-number">24/7</span>
              <span className="stat-desc">Support Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Deals of the Day */}
      {deals.length > 0 && (
        <section className="section deals-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">🔥 Deals of the Day</h2>
              <Link href="/products?sort=discount" className="section-link">View all deals →</Link>
            </div>
            <div className="product-grid">
              {deals.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card glass-card animate-in">
              <span className="feature-icon">🚀</span>
              <h3>Free Shipping</h3>
              <p>On all orders, no minimum required</p>
            </div>
            <div className="feature-card glass-card animate-in" style={{ animationDelay: '0.1s' }}>
              <span className="feature-icon">🔒</span>
              <h3>Secure Checkout</h3>
              <p>256-bit SSL encryption on every transaction</p>
            </div>
            <div className="feature-card glass-card animate-in" style={{ animationDelay: '0.2s' }}>
              <span className="feature-icon">↩️</span>
              <h3>Easy Returns</h3>
              <p>10-day hassle-free return policy</p>
            </div>
            <div className="feature-card glass-card animate-in" style={{ animationDelay: '0.3s' }}>
              <span className="feature-icon">⭐</span>
              <h3>Top Rated</h3>
              <p>Genuine products, trusted brands</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link href="/products" className="section-link">View all →</Link>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-card glass-card">
            <h2>Ready to upgrade your tech?</h2>
            <p>Join thousands of satisfied customers and discover products that redefine excellence.</p>
            <div className="hero-actions">
              <Link href="/signup" className="btn btn-primary btn-lg">Get Started Free</Link>
              <Link href="/products" className="btn btn-secondary btn-lg">Explore Products</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
