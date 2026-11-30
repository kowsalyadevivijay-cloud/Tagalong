import { StarIcon } from "./icons";

export default function Rating({ rate = 0, count, showValue = false }) {
  const filledStars = Math.round(rate);
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1 text-xs">
      <span className="flex" role="img" aria-label={`Rated ${rate} out of 5`}>
        {stars.map((star) => (
          <StarIcon key={star} filled={star <= filledStars} />
        ))}
      </span>
      {showValue && <span className="font-semibold text-ink">{rate.toFixed(1)}</span>}
      {count !== undefined && <span className="text-muted">({count})</span>}
    </div>
  );
}
