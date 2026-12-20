import { Star } from 'lucide-react';

export function Stars({
  rating,
  size = 14,
  className = '',
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  const rounded = Math.round(rating);
  return (
    <span
      className={`inline-flex items-center gap-0.5 ${className}`}
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <Star
          key={index}
          size={size}
          strokeWidth={0}
          className={index < rounded ? 'fill-amber-400' : 'fill-gray-200'}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
