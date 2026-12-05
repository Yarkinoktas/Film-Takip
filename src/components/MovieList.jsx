import MovieCard from './MovieCard'

function MovieList({ movies, onDelete, onUpdate, onToggleFavorite }) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onDelete={onDelete}
          onUpdate={onUpdate}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  )
}

export default MovieList