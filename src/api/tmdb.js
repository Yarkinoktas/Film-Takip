const API_KEY = import.meta.env.VITE_TMDB_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMG_URL = 'https://image.tmdb.org/t/p/w342'
const POSTER_LARGE_URL = 'https://image.tmdb.org/t/p/w500'
const BACKDROP_URL = 'https://image.tmdb.org/t/p/w1280'
const PROFILE_URL = 'https://image.tmdb.org/t/p/w185'

function normalize(r, forcedType) {
  const mediaType = forcedType || r.media_type
  return {
    tmdbId: r.id,
    type: mediaType === 'movie' ? 'Film' : 'Dizi',
    title: r.title || r.name,
    year: (r.release_date || r.first_air_date || '').slice(0, 4),
    poster: r.poster_path ? `${IMG_URL}${r.poster_path}` : null,
    tmdbRating: r.vote_average ? Math.round(r.vote_average * 10) / 10 : 0,
  }
}

async function get(path, params = {}) {
  const query = new URLSearchParams({
    api_key: API_KEY,
    language: 'tr-TR',
    ...params,
  })
  const res = await fetch(`${BASE_URL}${path}?${query}`)
  if (!res.ok) throw new Error('TMDB isteği başarısız')
  return res.json()
}

export async function searchMovies(query) {
  const data = await get('/search/multi', { query })
  return data.results
    .filter((r) => r.media_type === 'movie' || r.media_type === 'tv')
    .map((r) => normalize(r))
}

export async function getPopular(type) {
  const data = await get(`/${type}/popular`)
  return data.results.map((r) => normalize(r, type))
}

export async function getDetails(type, id) {
  const data = await get(`/${type}/${id}`, { append_to_response: 'credits' })
  const isMovie = type === 'movie'

 
  let overview = data.overview
  if (!overview) {
    const en = await get(`/${type}/${id}`, { language: 'en-US' })
    overview = en.overview
  }

  const director = isMovie
    ? data.credits.crew.find((c) => c.job === 'Director')?.name
    : (data.created_by || []).map((c) => c.name).join(', ')

  return {
    tmdbId: data.id,
    type: isMovie ? 'Film' : 'Dizi',
    title: data.title || data.name,
    tagline: data.tagline,
    overview,
    year: (data.release_date || data.first_air_date || '').slice(0, 4),
    poster: data.poster_path ? `${POSTER_LARGE_URL}${data.poster_path}` : null,
    backdrop: data.backdrop_path ? `${BACKDROP_URL}${data.backdrop_path}` : null,
    tmdbRating: data.vote_average ? Math.round(data.vote_average * 10) / 10 : 0,
    voteCount: data.vote_count,
    runtime: isMovie ? data.runtime : data.episode_run_time?.[0] || 0,
    genres: (data.genres || []).map((g) => g.name),
    seasons: data.number_of_seasons,
    director,
    cast: data.credits.cast.slice(0, 15).map((c) => ({
      id: c.id,
      name: c.name,
      character: c.character,
      photo: c.profile_path ? `${PROFILE_URL}${c.profile_path}` : null,
    })),
  }
}