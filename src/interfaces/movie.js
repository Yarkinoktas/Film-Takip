
export const TYPES = ['Film', 'Dizi']
export const STATUSES = ['İzlenecek', 'İzleniyor', 'İzlendi']

export function createMovie({ tmdbId, title, type, year, poster, tmdbRating }) {
  return {
    id: `${type}-${tmdbId}`,
    tmdbId,
    title,
    type,
    year,
    poster,
    tmdbRating: tmdbRating || 0,
    status: 'İzlenecek',
    rating: 0,
    favorite: false,
  }
}

export function detailPath(item) {
  return `/${item.type === 'Film' ? 'movie' : 'tv'}/${item.tmdbId}`
}