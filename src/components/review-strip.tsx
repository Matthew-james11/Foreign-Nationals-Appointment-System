import type { ReviewSnippet } from "@/lib/types";

type ReviewStripProps = {
  reviews: ReviewSnippet[];
};

export function ReviewStrip({ reviews }: ReviewStripProps) {
  return (
    <div className="review-strip">
      {reviews.map((review) => (
        <article key={`${review.platform}-${review.reviewer}`} className="review-card">
          <p className="eyebrow">
            {review.platform} • {review.rating}
          </p>
          <p>"{review.quote}"</p>
          <strong>{review.reviewer}</strong>
        </article>
      ))}
    </div>
  );
}
