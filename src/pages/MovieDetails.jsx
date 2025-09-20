import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getMovieById } from '../services/omdb'

export default function MovieDetails(){
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(()=>{
    setLoading(true)
    setError('')
    getMovieById(id)
      .then(data=>{
        if(data.Response === 'False'){
          setError(data.Error || 'Not found')
          setMovie(null)
        } else {
          setMovie(data)
        }
      })
      .catch(err=>{
        setError(err.message || 'Error fetching details')
        setMovie(null)
      })
      .finally(()=> setLoading(false))
  }, [id])

  function handleToggleFavorite(){
    const stored = JSON.parse(localStorage.getItem('favorites') || '[]')
    const exists = stored.find(f => f.imdbID === movie.imdbID)
    if(exists){
      const updated = stored.filter(f => f.imdbID !== movie.imdbID)
      localStorage.setItem('favorites', JSON.stringify(updated))
      alert('Removed from favorites')
    } else {
      const toSave = { imdbID: movie.imdbID, Title: movie.Title, Year: movie.Year, Poster: movie.Poster, Type: movie.Type }
      stored.push(toSave)
      localStorage.setItem('favorites', JSON.stringify(stored))
      alert('Added to favorites')
    }
  }

  if(loading) return <div>Loading details...</div>
  if(error) return <div className="text-red-600">{error}</div>
  if(!movie) return null

  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Image'

  return (
    <div className="bg-white rounded p-4 shadow">
      <div className="flex flex-col md:flex-row gap-4">
        <img src={poster} alt={movie.Title} className="w-full md:w-1/3 object-cover rounded" />
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{movie.Title} ({movie.Year})</h2>
          <p className="text-sm text-gray-600">{movie.Genre} • {movie.Runtime} • {movie.Type}</p>
          <p className="mt-4">{movie.Plot}</p>

          <div className="mt-4">
            <strong>Director:</strong> {movie.Director}<br />
            <strong>Actors:</strong> {movie.Actors}<br />
            <strong>Language:</strong> {movie.Language}<br />
            <strong>Awards:</strong> {movie.Awards}<br />
          </div>

          <div className="mt-4 flex gap-2">
            <button onClick={handleToggleFavorite} className="px-3 py-1 border rounded">Toggle Favorite</button>
          </div>
        </div>
      </div>
    </div>
  )
}
