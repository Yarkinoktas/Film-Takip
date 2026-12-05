import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom'
import { getDetails } from '../api/tmdb'
import StarRating from '../components/StarRating'

function formatRuntime(type, runtime) {
  if (!runtime) return ''
  if (type === 'Dizi') return `${runtime} dk / bölüm`
  const hours = Math.floor(runtime / 60)
  const minutes = runtime % 60
  return hours > 0 ? `${hours} sa ${minutes} dk` : `${minutes} dk`
}

function DetailsContent({ type, id, movies, onAdd, onToggleFavorite }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [details, setDetails] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    getDetails(type, id)
      .then((data) => {
        if (!cancelled) setDetails(data)
      })
      .catch(() => {
        if (!cancelled) {
          setError('Detaylar yüklenemedi. İnternet bağlantını kontrol et.')
        }
      })
    return () => {
      cancelled = true
    }
  }, [type, id])

  // Uygulama içinden geldiysek geri git, doğrudan açıldıysa ana sayfaya git
  function goBack() {
    navigate(location.key !== 'default' ? -1 : '/')
  }

  const backButton = (
    <button
      onClick={goBack}
      className="self-start text-slate-300 hover:text-yellow-400 text-sm"
    >
      ← Geri
    </button>
  )

  if (error) {
    return (
      <div className="flex flex-col gap-4">
        {backButton}
        <p className="text-red-400">{error}</p>
      </div>
    )
  }

  if (!details) return <p className="text-slate-400">Yükleniyor...</p>

  const saved = movies.find((m) => m.id === `${details.type}-${details.tmdbId}`)

  const meta = [
    details.year,
    formatRuntime(details.type, details.runtime),
    details.type === 'Dizi' && details.seasons ? `${details.seasons} sezon` : '',
  ].filter(Boolean)

  return (
    <div className="flex flex-col gap-8">
      {backButton}

      <section className="relative rounded-2xl overflow-hidden bg-slate-800">
        {details.backdrop && (
          <img
            src={details.backdrop}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
        )}

        <div className="relative flex flex-col md:flex-row gap-6 p-6">
          {details.poster ? (
            <img
              src={details.poster}
              alt={details.title}
              className="w-48 md:w-64 shrink-0 mx-auto md:mx-0 rounded-xl shadow-2xl self-start"
            />
          ) : (
            <div className="w-48 md:w-64 shrink-0 mx-auto md:mx-0 aspect-[2/3] rounded-xl bg-slate-700 flex items-center justify-center text-slate-400">
              Afiş yok
            </div>
          )}

          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-3xl font-bold">{details.title}</h1>
              {details.tagline && (
                <p className="text-slate-300 italic mt-1">{details.tagline}</p>
              )}
            </div>

            <p className="text-sm text-slate-300">
              {details.type}
              {meta.length > 0 && ` · ${meta.join(' · ')}`}
            </p>

            {details.genres.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {details.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 rounded-full bg-slate-700/80 text-xs"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}

            {details.tmdbRating > 0 && (
              <p className="text-yellow-400 font-semibold">
                ★ {details.tmdbRating.toFixed(1)}
                <span className="text-slate-400 font-normal text-sm">
                  {' '}
                  / 10 · {details.voteCount} oy (TMDB)
                </span>
              </p>
            )}

            <div>
              <h2 className="font-semibold mb-1">Özet</h2>
              <p className="text-slate-200 leading-relaxed">
                {details.overview || 'Bu içerik için özet bulunamadı.'}
              </p>
            </div>

            {details.director && (
              <p className="text-sm">
                <span className="text-slate-400">
                  {details.type === 'Film' ? 'Yönetmen' : 'Yaratıcı'}:
                </span>{' '}
                {details.director}
              </p>
            )}

            <div className="pt-2">
              {saved ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="text-xs font-medium text-yellow-400">
                      {saved.status}
                    </span>
                    <StarRating value={saved.rating} />
                    <button
                      onClick={() => onToggleFavorite(saved.id)}
                      className="px-3 py-1.5 rounded-lg border border-slate-500 text-sm hover:bg-slate-700"
                    >
                      <span className={saved.favorite ? 'text-red-500' : ''}>
                        {saved.favorite ? '♥' : '♡'}
                      </span>{' '}
                      {saved.favorite ? 'Favorilerde' : 'Favorilere ekle'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-400">
                    Durumu ve puanı değiştirmek için{' '}
                    <Link to="/listem" className="underline hover:text-yellow-400">
                      Listem
                    </Link>{' '}
                    sekmesinde Düzenle'ye bas.
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => onAdd(details)}
                  className="px-5 py-2 rounded-lg bg-yellow-400 text-slate-900 font-medium hover:bg-yellow-300"
                >
                  + Listeme ekle
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {details.cast.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Oyuncular</h2>
          <ul className="flex gap-4 overflow-x-auto pb-3">
            {details.cast.map((person) => (
              <li key={person.id} className="w-28 shrink-0">
                {person.photo ? (
                  <img
                    src={person.photo}
                    alt={person.name}
                    loading="lazy"
                    className="w-full aspect-[2/3] object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-full aspect-[2/3] rounded-lg bg-slate-700 flex items-center justify-center text-slate-500 text-xs">
                    Fotoğraf yok
                  </div>
                )}
                <p className="mt-2 text-sm font-medium leading-tight">
                  {person.name}
                </p>
                <p className="text-xs text-slate-400 leading-tight">
                  {person.character}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

// Adresteki film/dizi değişince bileşen baştan kurulur (key sayesinde)
function Details(props) {
  const { type, id } = useParams()

  if (type !== 'movie' && type !== 'tv') {
    return <p className="text-slate-400">Sayfa bulunamadı.</p>
  }

  return <DetailsContent key={`${type}-${id}`} type={type} id={id} {...props} />
}

export default Details