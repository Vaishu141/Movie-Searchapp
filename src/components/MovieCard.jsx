import React from 'react'
import { Link } from 'react-router-dom'

export default function MovieCard({ movie }){
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x445?text=No+Image'
  return (
    <div className="bg-white rounded shadow p-3 flex flex-col">
      <img src={poster} alt={movie.Title} className="w-full h-64 object-cover rounded mb-2" />
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{movie.Title}</h3>
        <p className="text-sm text-gray-600">{movie.Year} • {movie.Type}</p>
      </div>
      <div className="mt-2 flex gap-2">
        <Link to={`/movie/${movie.imdbID}`} className="text-sm px-3 py-1 border rounded">Details</Link>
        <button onClick={()=>{
          const fav = JSON.parse(localStorage.getItem('favorites') || '[]')
          if(!fav.find(f => f.imdbID === movie.imdbID)){
            fav.push(movie)
            localStorage.setItem('favorites', JSON.stringify(fav))
            alert('Added to favorites')
          } else {
            alert('Already in favorites')
          }
        }} className="text-sm px-3 py-1 border rounded">Add Favorite</button>
      </div>
    </div>
  )
}
