'use client';

import { useState, useTransition } from 'react';
import { addReview } from '@/actions/reviews';

interface ReviewFormProps {
  productId: string;
}

export default function ReviewForm({ productId }: ReviewFormProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    startTransition(async () => {
      const result = await addReview(productId, rating, comment);
      if (result?.error) {
        setError(result.error);
      } else {
        setSuccess(true);
        setComment('');
        setTimeout(() => setSuccess(false), 3000);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="review-form glass-card" id="review-form">
      <h3 style={{ fontWeight: 700, marginBottom: '16px' }}>Write a Review</h3>

      {error && <div className="form-error">{error}</div>}
      {success && (
        <div style={{
          color: 'var(--success)', fontSize: '0.85rem', fontWeight: 500,
          background: 'rgba(34,197,94,0.1)', padding: '10px 14px',
          borderRadius: 'var(--radius-sm)', border: '1px solid rgba(34,197,94,0.2)',
        }}>
          ✓ Review submitted successfully!
        </div>
      )}

      <div className="star-input">
        <label className="form-label">Rating</label>
        <div className="stars-row">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={`star-btn ${star <= (hoverRating || rating) ? 'star-active' : ''}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
            >
              ★
            </button>
          ))}
          <span style={{ marginLeft: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {rating}/5
          </span>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="review-comment">Your Review</label>
        <textarea
          id="review-comment"
          className="form-input"
          rows={4}
          placeholder="Share your experience with this product..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          style={{ resize: 'vertical' }}
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}
