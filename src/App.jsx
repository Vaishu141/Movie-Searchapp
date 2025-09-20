import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import SearchPage from './pages/SearchPage'
import MovieDetails from './pages/MovieDetails'
import Favorites from './pages/Favorites'

export default function App(){
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">Movies Search App</Link>
          <nav>
            <Link to="/favorites" className="mr-4 text-blue-600">Favorites</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  )
}
