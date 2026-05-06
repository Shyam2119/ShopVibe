import { getProductById } from '@/actions/products';
import { getProductReviews, getProductRating } from '@/actions/reviews';
import { isWishlisted } from '@/actions/wishlist';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
import { auth } from '@/lib/auth';
import AddToCartButton from './AddToCartButton';
import WishlistButton from '@/components/WishlistButton';
import StarRating from '@/components/StarRating';
import ReviewForm from '@/components/ReviewForm';
import ReviewList from '@/components/ReviewList';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  const session = await auth();
  const [reviews, rating, wishlisted, relatedProducts] = await Promise.all([
    getProductReviews(id),
    getProductRating(id),
    session?.user ? isWishlisted(id) : Promise.resolve(false),
    prisma.product.findMany({
      where: { category: product.category, id: { not: product.id } },
      take: 4,
    }),
  ]);

  // Delivery estimate
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 4);
  const deliveryStr = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <div className="section">
      <div className="container">
        <Link href="/products" className="btn btn-secondary btn-sm" style={{ marginBottom: '24px' }}>
          ← Back to products
        </Link>
        <div className="product-detail">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
            <WishlistButton productId={product.id} isWishlisted={wishlisted} size="lg" />
          </div>
          <div className="product-detail-info">
            {product.brand && <span className="product-brand">{product.brand}</span>}
            <span className="product-detail-category">{product.category}</span>
            <h1 className="product-detail-name">{product.name}</h1>
            <StarRating rating={rating.average} count={rating.count} />

            {/* Amazon/Flipkart style pricing */}
            <div className="detail-price-block">
              {product.discount > 0 && (
                <span className="detail-discount-tag">-{product.discount}%</span>
              )}
              <span className="product-detail-price">{formatPrice(product.price)}</span>
            </div>
            {product.originalPrice > product.price && (
              <p className="detail-mrp">
                M.R.P.: <span className="strikethrough">{formatPrice(product.originalPrice)}</span>
              </p>
            )}

            <p className="product-detail-desc">{product.description}</p>

            {/* Delivery info */}
            <div className="delivery-block">
              <div className="delivery-row">
                <span>🚚</span>
                <div>
                  <strong>FREE Delivery</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Get it by <strong style={{ color: 'var(--text-primary)' }}>{deliveryStr}</strong>
                  </p>
                </div>
              </div>
              <div className="delivery-row">
                <span>↩️</span>
                <div>
                  <strong>10 Day Returns</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Free returns available</p>
                </div>
              </div>
              <div className="delivery-row">
                <span>🔒</span>
                <div>
                  <strong>Secure Transaction</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Your data is protected</p>
                </div>
              </div>
            </div>

            <p className="stock-info">
              {product.stock > 0 ? (
                <span className="in-stock">✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className="out-of-stock">✕ Out of Stock</span>
              )}
            </p>

            <AddToCartButton productId={product.id} stock={product.stock} />
          </div>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <div className="section-header">
            <h2 className="section-title">Customer Reviews</h2>
            <div className="rating-summary">
              <span className="rating-big">{rating.average.toFixed(1)}</span>
              <div>
                <StarRating rating={rating.average} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {rating.count} review{rating.count !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>
          {session?.user && <ReviewForm productId={product.id} />}
          {!session?.user && (
            <div style={{ textAlign: 'center', padding: '24px', marginBottom: '24px' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>Sign in to leave a review</p>
              <Link href="/login" className="btn btn-secondary btn-sm">Sign in</Link>
            </div>
          )}
          <ReviewList reviews={reviews} />
        </div>

        {relatedProducts.length > 0 && (
          <div className="section" style={{ paddingTop: '40px' }}>
            <div className="section-header">
              <h2 className="section-title">Customers Also Bought</h2>
            </div>
            <div className="product-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
