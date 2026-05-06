import { getProducts, getCategories } from '@/actions/products';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

interface Props {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}

export const metadata = {
  title: 'Products — ShopVibe',
  description: 'Browse our full catalog of premium tech products.',
};

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const search = params.search || '';
  const category = params.category || 'All';
  const sort = params.sort || 'newest';
  const [products, categories] = await Promise.all([
    getProducts(search, category, sort),
    getCategories(),
  ]);

  const allCategories = ['All', ...categories];
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'discount', label: 'Best Discounts' },
  ];

  const buildUrl = (overrides: Record<string, string>) => {
    const p = { search, category, sort, ...overrides };
    const qs = Object.entries(p).filter(([, v]) => v && v !== 'All' && v !== 'newest').map(([k, v]) => `${k}=${v}`).join('&');
    return `/products${qs ? '?' + qs : ''}`;
  };

  return (
    <div className="section">
      <div className="container">
        <h1 className="page-title">Products</h1>
        <p className="page-subtitle">Discover our curated collection of premium tech</p>

        <div className="filters">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <form>
              <input
                type="text"
                name="search"
                className="form-input"
                placeholder="Search products..."
                defaultValue={search}
                style={{ paddingLeft: '44px', width: '100%' }}
                id="search-input"
              />
              {category !== 'All' && <input type="hidden" name="category" value={category} />}
              {sort !== 'newest' && <input type="hidden" name="sort" value={sort} />}
            </form>
          </div>
          <div className="sort-dropdown">
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '8px' }}>Sort by:</span>
            <div className="sort-options">
              {sortOptions.map((opt) => (
                <Link
                  key={opt.value}
                  href={buildUrl({ sort: opt.value })}
                  className={`sort-chip ${sort === opt.value ? 'active' : ''}`}
                >
                  {opt.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="category-tabs" style={{ marginBottom: '24px' }}>
          {allCategories.map((cat) => (
            <Link
              key={cat}
              href={buildUrl({ category: cat })}
              className={`category-tab ${category === cat ? 'active' : ''}`}
              id={`category-${cat.toLowerCase()}`}
            >
              {cat}
            </Link>
          ))}
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Showing {products.length} result{products.length !== 1 ? 's' : ''}
          {search && <> for &quot;<strong>{search}</strong>&quot;</>}
          {category !== 'All' && <> in <strong>{category}</strong></>}
        </p>

        {products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3 className="empty-title">No products found</h3>
            <p className="empty-text">Try adjusting your search or filter criteria.</p>
            <Link href="/products" className="btn btn-secondary">Clear filters</Link>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
