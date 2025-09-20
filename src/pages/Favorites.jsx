import React, { useState, useEffect } from 'react'
import MovieCard from '../components/MovieCard'

export default function Favorites(){
  const [favorites, setFavorites] = useState([])

  useEffect(()=>{
    const fav = JSON.parse(localStorage.getItem('favorites') || '[]')
    setFavorites(fav)
  }, [])

  function handleClear(){
    if(confirm('Clear all favorites?')){
      localStorage.removeItem('favorites')
      setFavorites([])
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Favorites</h2>
        <button onClick={handleClear} className="px-3 py-1 border rounded">Clear</button>
      </div>

      {favorites.length === 0 && <div>No favorites yet.</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {favorites.map(f => <MovieCard movie={f} key={f.imdbID} />)}
      </div>
    </div>
  )
}
