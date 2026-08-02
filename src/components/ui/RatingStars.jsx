/**
 * RatingStars.jsx
 * -----------------------------------------
 * الاستخدام: عرض تقييم بالنجوم (من 1 لـ 5)، بيتكرر في: ProductCard, StorePage,
 * ReviewForm. بيشتغل في وضعين: readOnly (عرض بس) أو تفاعلي (لما المستخدم بيقيّم).
 */
function RatingStars({ value, onChange, readOnly = false }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rating-stars">
      {stars.map((star) => (
        <span
          key={star}
          onClick={() => !readOnly && onChange?.(star)}
          className={star <= value ? "filled" : "empty"}
          style={{ cursor: readOnly ? "default" : "pointer" }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default RatingStars;
