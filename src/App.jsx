import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Discover from './pages/Discover'
import Library from './pages/Library'
import Details from './pages/Details'
import { useMovies } from './hooks/useMovies'

function App() {
  const { movies, addMovie, deleteMovie, updateMovie, toggleFavorite } =
    useMovies()

  const favorites = movies.filter((m) => m.favorite)

  const counts = {
    discover: 0,
    library: movies.length,
    favorites: favorites.length,
  }

  const actions = {
    onDelete: deleteMovie,
    onUpdate: updateMovie,
    onToggleFavorite: toggleFavorite,
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 text-white">
        <Navbar counts={counts} />

        <main className="max-w-6xl mx-auto p-6">
          <Routes>
            <Route
              path="/"
              element={
                <Discover addedIds={movies.map((m) => m.id)} onAdd={addMovie} />
              }
            />
            <Route
              path="/listem"
              element={
                <Library
                  key="library"
                  title="Listem"
                  movies={movies}
                  emptyText="Listen boş. Keşfet sekmesinden film ya da dizi ekle."
                  {...actions}
                />
              }
            />
            <Route
              path="/favoriler"
              element={
                <Library
                  key="favorites"
                  title="Favoriler"
                  movies={favorites}
                  emptyText="Henüz favorin yok. Kartlardaki kalp simgesine bas."
                  {...actions}
                />
              }
            />
            <Route
              path="/:type/:id"
              element={
                <Details
                  movies={movies}
                  onAdd={addMovie}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="*"
              element={
                <p className="text-slate-400">
                  Sayfa bulunamadı.{' '}
                  <Link to="/" className="underline hover:text-yellow-400">
                    Ana sayfaya dön
                  </Link>
                </p>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App