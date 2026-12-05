import { useState } from 'react'
import { Link } from 'react-router-dom'
import { STATUSES, detailPath } from '../interfaces/movie'
import StarRating from './StarRating'

function MovieCard({ movie, onDelete, onUpdate, onToggleFavorite }) {
  const [isEditing, setIsEditing] = useState(false)
  const [status, setStatus] = useState(movie.status)
  const [rating, setRating] = useState(movie.rating)

  function handleSave() {
    const value = Math.min(10, Math.max(0, Number(rating) || 0))
    onUpdate(movie.id, { status, rating: Math.round(value * 10) / 10 })
    setIsEditing(false)
  }

  function handleCancel() {
    setStatus(movie.status)
    setRating(movie.rating)
    setIsEditing(false)
  }

  return (
    <li className="bg-slate-800 rounded-xl shadow-lg overflow-hidden flex flex-col">
      <div className="relative">
        <Link to={detailPath(movie)} className="block">
          {movie.poster ? (
            <img
              src={movie.poster}
              alt={movie.title}
              loading="lazy"
              className="w-full aspect-[2/3] object-cover"
            />
          ) : (
            <div className="w-full aspect-[2/3] bg-slate-700 flex items-center justify-center text-slate-400 text-sm">
              Afiş yok
            </div>
          )}
        </Link>

        <button
          onClick={() => onToggleFavorite(movie.id)}
          title={movie.favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
          className="absolute top-2 right-2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-xl"
        >
          <span className={movie.favorite ? 'text-red-500' : 'text-white'}>
            {movie.favorite ? '♥' : '♡'}
          </span>
        </button>
      </div>

      <div className="p-3 flex flex-col gap-2 flex-1">
        <div>
          <Link to={detailPath(movie)} className="hover:text-yellow-400">
            <h2 className="font-semibold leading-tight">{movie.title}</h2>
          </Link>
          <p className="text-xs text-slate-400">
            {movie.type}
            {movie.year && ` · ${movie.year}`}
          </p>
        </div>

        {isEditing ? (
          <div className="flex flex-col gap-2">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="bg-slate-700 rounded px-2 py-1 text-sm"
            >
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <div className="flex flex-col gap-2">
              <input
                type="number"
                min="0"
                max="10"
                step="0.1"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="bg-slate-700 rounded px-2 py-1 w-20 text-sm"
              />
              <StarRating value={rating} showValue={false} />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <p className="text-xs font-medium text-yellow-400">
              {movie.status}
            </p>
            <StarRating value={movie.rating} />
          </div>
        )}

        <div className="mt-auto pt-2 flex gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleCancel}
                className="flex-1 border border-slate-600 text-slate-300 rounded py-1 text-sm hover:bg-slate-700"
              >
                İptal
              </button>
              <button
                onClick={handleSave}
                className="flex-1 bg-yellow-400 text-slate-900 rounded py-1 text-sm font-medium hover:bg-yellow-300"
              >
                Kaydet
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 border border-slate-500 text-slate-200 rounded py-1 text-sm hover:bg-slate-700"
              >
                Düzenle
              </button>
              <button
                onClick={() => onDelete(movie.id)}
                className="flex-1 border border-red-500 text-red-400 rounded py-1 text-sm hover:bg-red-500/10"
              >
                Sil
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  )
}

export default MovieCard