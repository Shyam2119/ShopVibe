export default function StarRating({ rating, count }: { rating: number; count?: number }) {
  return (
    <div className="star-rating-display">
      <div className="stars-row-small">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star-display-sm ${star <= Math.round(rating) ? 'star-filled' : ''}`}
          >
            ★
          </span>
        ))}
      </div>
      <span className="rating-text">
        {rating > 0 ? rating.toFixed(1) : 'No ratings'}
        {count !== undefined && count > 0 && ` (${count})`}
      </span>
    </div>
  );
}
