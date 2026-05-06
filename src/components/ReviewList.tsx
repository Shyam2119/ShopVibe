import { getInitials } from '@/lib/utils';

interface ReviewListProps {
  reviews: {
    id: string;
    rating: number;
    comment: string;
    createdAt: Date;
    user: { id: string; name: string | null; email: string };
  }[];
}

export default function ReviewList({ reviews }: ReviewListProps) {
  if (reviews.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-secondary)' }}>
        <p>No reviews yet. Be the first to review this product!</p>
      </div>
    );
  }

  return (
    <div className="reviews-list">
      {reviews.map((review) => (
        <div key={review.id} className="review-card">
          <div className="review-header">
            <div className="review-user">
              <div className="review-avatar">
                {getInitials(review.user.name || review.user.email)}
              </div>
              <div>
                <p className="review-user-name">{review.user.name || 'User'}</p>
                <p className="review-date">
                  {new Date(review.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'short', day: 'numeric',
                  })}
                </p>
              </div>
            </div>
            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={`star-display ${star <= review.rating ? 'star-filled' : ''}`}>
                  ★
                </span>
              ))}
            </div>
          </div>
          <p className="review-comment">{review.comment}</p>
        </div>
      ))}
    </div>
  );
}
