import { useState, useEffect } from 'react'
import { createMovie } from '../interfaces/movie'

const STORAGE_KEY = 'film-takip-movies'

export function useMovies() {
  const [movies, setMovies] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies))
  }, [movies])

  function addMovie(result) {
    const movie = createMovie(result)
    if (movies.some((m) => m.id === movie.id)) return
    setMovies([...movies, movie])
  }

  function deleteMovie(id) {
    setMovies(movies.filter((m) => m.id !== id))
  }

  function updateMovie(id, changes) {
    setMovies(movies.map((m) => (m.id === id ? { ...m, ...changes } : m)))
  }

  function toggleFavorite(id) {
    setMovies(
      movies.map((m) => (m.id === id ? { ...m, favorite: !m.favorite } : m))
    )
  }

  return { movies, addMovie, deleteMovie, updateMovie, toggleFavorite }
}