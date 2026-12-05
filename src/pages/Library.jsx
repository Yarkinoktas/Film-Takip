import { useState } from 'react'
import MovieList from '../components/MovieList'
import { STATUSES } from '../interfaces/movie'

function Library({
  title,
  movies,
  emptyText,
  onDelete,
  onUpdate,
  onToggleFavorite,
}) {
  const [filter, setFilter] = useState('Hepsi')

  const visible =
    filter === 'Hepsi' ? movies : movies.filter((m) => m.status === filter)

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold">{title}</h2>

      <div className="flex gap-2 flex-wrap">
        {['Hepsi', ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
              filter === s
                ? 'bg-yellow-400 text-slate-900 border-yellow-400'
                : 'border-slate-600 text-slate-300 hover:bg-slate-800'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-slate-400 text-center py-12">{emptyText}</p>
      ) : (
        <MovieList
          movies={visible}
          onDelete={onDelete}
          onUpdate={onUpdate}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </div>
  )
}

export default Library