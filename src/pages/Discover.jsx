import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchMovies, getPopular } from '../api/tmdb'
import PosterCard from '../components/PosterCard'

function Section({ title, items, addedIds, onAdd }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {items.map((item) => {
          const id = `${item.type}-${item.tmdbId}`
          return (
            <PosterCard
              key={id}
              item={item}
              added={addedIds.includes(id)}
              onAdd={onAdd}
            />
          )
        })}
      </ul>
    </section>
  )
}

function Discover({ addedIds, onAdd }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const [results, setResults] = useState([])
  const [popularMovies, setPopularMovies] = useState([])
  const [popularTv, setPopularTv] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isSearching = query.trim().length >= 2

  // Popüler listeler sayfa açılınca bir kez yüklenir
  useEffect(() => {
    async function load() {
      try {
        const [movies, tv] = await Promise.all([
          getPopular('movie'),
          getPopular('tv'),
        ])
        setPopularMovies(movies.slice(0, 10))
        setPopularTv(tv.slice(0, 10))
      } catch {
        setError('Liste yüklenemedi. İnternet bağlantını ve API anahtarını kontrol et.')
      }
    }
    load()
  }, [])

  // Arama: yazmayı bıraktıktan 0,5 sn sonra istek atar
  useEffect(() => {
    if (query.trim().length < 2) return

    let cancelled = false
    const timer = setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const data = await searchMovies(query.trim())
        if (!cancelled) setResults(data)
      } catch {
        if (!cancelled) setError('Arama yapılamadı. İnternet bağlantını kontrol et.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }, 500)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query])

  return (
    <div className="flex flex-col gap-8">
      <input
        type="text"
        placeholder="Film veya dizi ara..."
        value={query}
        onChange={(e) => {
          const value = e.target.value
          setSearchParams(value ? { q: value } : {}, { replace: true })
        }}
        className="w-full bg-slate-800 rounded-xl px-5 py-3 text-lg placeholder-slate-500 outline-none focus:ring-2 focus:ring-yellow-400"
      />

      {error && <p className="text-red-400">{error}</p>}

      {isSearching ? (
        <>
          {loading && <p className="text-slate-400">Aranıyor...</p>}
          {!loading && !error && results.length === 0 && (
            <p className="text-slate-400">Sonuç bulunamadı.</p>
          )}
          {results.length > 0 && (
            <Section
              title="Arama sonuçları"
              items={results}
              addedIds={addedIds}
              onAdd={onAdd}
            />
          )}
        </>
      ) : (
        <>
          <Section
            title="Popüler Filmler"
            items={popularMovies}
            addedIds={addedIds}
            onAdd={onAdd}
          />
          <Section
            title="Popüler Diziler"
            items={popularTv}
            addedIds={addedIds}
            onAdd={onAdd}
          />
        </>
      )}
    </div>
  )
}

export default Discover