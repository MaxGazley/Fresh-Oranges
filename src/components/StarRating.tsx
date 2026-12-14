interface StarRatingProps {
  /** Score from 0 to 5; null/undefined means "not rated yet" */
  value: number | null | undefined
  /** Number of reviews, shown after the score when given */
  count?: number
  className?: string
}

/** Shows a critic score as stars plus text, e.g. ★★★★☆ 4.0 out of 5 */
export default function StarRating({ value, count, className = '' }: StarRatingProps) {
  if (value == null) {
    return <p className={`text-sm text-ink-400 ${className}`}>No critic reviews yet</p>
  }

  const rounded = Math.round(value)

  return (
    <p className={`flex items-center gap-2 text-sm ${className}`}>
      <span className="text-lg tracking-tight text-orange-500" aria-hidden="true">
        {'★'.repeat(rounded)}
        <span className="text-ink-700">{'★'.repeat(5 - rounded)}</span>
      </span>
      <span>
        <span className="font-semibold text-white">{value.toFixed(1)}</span> out of 5
        {count !== undefined && (
          <span className="text-ink-400">
            {' '}
            ({count} {count === 1 ? 'review' : 'reviews'})
          </span>
        )}
      </span>
    </p>
  )
}
