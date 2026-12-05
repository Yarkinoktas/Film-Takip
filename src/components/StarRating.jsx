const STAR_COUNT = 10

function StarRating({ value, showValue = true, size = 'text-sm' }) {
  const rating = Math.min(Math.max(Number(value) || 0, 0), 10)
  const stars = '★'.repeat(STAR_COUNT)

  return (
    <div className="flex flex-col gap-0.5">
      <div className={`relative w-fit leading-none ${size}`}>
        <div className="text-slate-600">{stars}</div>
        <div
          className="absolute top-0 left-0 overflow-hidden whitespace-nowrap text-yellow-400"
          style={{ width: `${rating * 10}%` }}
        >
          {stars}
        </div>
      </div>

      {showValue && (
        <span className="text-sm font-medium">
          {rating.toFixed(1)} <span className="text-slate-400">/ 10</span>
        </span>
      )}
    </div>
  )
}

export default StarRating