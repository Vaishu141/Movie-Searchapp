import React, { useState, useEffect } from 'react'
import { searchMovies } from '../services/omdb'
import MovieCard from '../components/MovieCard'
import { Link } from 'react-router-dom'

export default function SearchPage(){
  const [query, setQuery] = useState('')
  const [type, setType] = useState('') // '', 'movie', 'series', 'episode'
  const [page, setPage] = useState(1)
  const [results, setResults] = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(()=>{
    if(query.trim() === '') {
      setResults([])
      setTotalResults(0)
      setError('')
      return
    }
    setLoading(true)
    setError('')
    searchMovies({ query, page, type })
      .then(data=>{
        if(data.Response === 'False'){
          setResults([])
          setTotalResults(0)
          setError(data.Error || 'No results')
        } else {
          setResults(data.Search || [])
          setTotalResults(parseInt(data.totalResults || '0', 10))
        }
      })
      .catch(err=>{
        setError(err.message || 'Error fetching')
        setResults([])
        setTotalResults(0)
      })
      .finally(()=> setLoading(false))
  }, [query, page, type])

  function handleSearch(e){
    e.preventDefault()
    setPage(1)
    setQuery(e.target.search.value.trim())
  }

  function handleTypeChange(e){
    setType(e.target.value) // uses API type parameter
    setPage(1)
  }

  const totalPages = Math.ceil(totalResults / 10)

  return (
    <div>
      <form onSubmit={handleSearch} className="mb-4 flex gap-2">
        <input name="search" className="flex-1 p-2 border rounded" placeholder="Search movies, e.g. Batman"/>
        <button className="px-4 bg-blue-600 text-white rounded">Search</button>

        <select value={type} onChange={handleTypeChange} className="ml-2 p-2 border rounded">
          <option value="">All types</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
          <option value="episode">Episode</option>
        </select>
      </form>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}

      {!loading && results.length === 0 && !error && <div>Type a search and press Search.</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {results.map(item => (
          <MovieCard key={item.imdbID} movie={item} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          <button onClick={()=> setPage(p => Math.max(1, p-1))} disabled={page===1} className="px-3 py-1 border rounded">Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button onClick={()=> setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages} className="px-3 py-1 border rounded">Next</button>
        </div>
      )}
    </div>
  )
}
