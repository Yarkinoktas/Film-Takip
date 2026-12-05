import { Link } from 'react-router-dom'
import { detailPath } from '../interfaces/movie'

function PosterCard({ item, added, onAdd }) {
  const path = detailPath(item)

  return (
    <li className="group relative rounded-xl overflow-hidden bg-slate-800 shadow-lg">
      <Link to={path} className="block">
        {item.poster ? (
          <img
            src={item.poster}
            alt={item.title}
            loading="lazy"
            className="w-full aspect-[2/3] object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full aspect-[2/3] flex items-center justify-center text-slate-500 text-sm">
            Afiş yok
          </div>
        )}
      </Link>

      {item.tmdbRating > 0 && (
        <span className="absolute top-2 left-2 bg-black/70 text-yellow-400 text-xs font-semibold px-2 py-1 rounded-full pointer-events-none">
          ★ {item.tmdbRating.toFixed(1)}
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/60 to-transparent p-3 pt-10 flex flex-col gap-2 pointer-events-none">
        <Link to={path} className="pointer-events-auto">
          <h3 className="font-semibold text-sm leading-tight line-clamp-2 hover:text-yellow-400">
            {item.title}
          </h3>
          <p className="text-xs text-slate-300">
            {item.type}
            {item.year && ` · ${item.year}`}
          </p>
        </Link>

        <button
          onClick={() => onAdd(item)}
          disabled={added}
          className="pointer-events-auto rounded-lg py-1.5 text-sm font-medium bg-yellow-400 text-slate-900 hover:bg-yellow-300 disabled:bg-slate-600 disabled:text-slate-300"
        >
          {added ? '✓ Listede' : '+ Listeme ekle'}
        </button>
      </div>
    </li>
  )
}

export default PosterCard