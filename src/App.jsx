import { useState } from 'react'
import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchType, setSearchType] = useState('movie')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    
    if (!searchQuery.trim()) {
      setError('Please enter a search query')
      return
    }

    setLoading(true)
    setError('')
    setResults([])

    try {
      if (searchType === 'movie') {
        // TMDB API - Movies
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=YOUR_TMDB_API_KEY&query=${encodeURIComponent(searchQuery)}`
        )
        const data = await response.json()
        setResults(data.results || [])
      } else {
        // Google Books API - Books
        try {
          const response = await fetch(
            `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(searchQuery)}&maxResults=12`
          )
          if (!response.ok) {
            throw new Error('Books API error')
          }
          const data = await response.json()
          const books = data.items || []
          console.log('Books found:', books.length)
          setResults(books)
        } catch (bookErr) {
          console.error('Book search error:', bookErr)
          setError('Could not fetch books. Try again!')
          setResults([])
        }
      }
    } catch (err) {
      setError('Failed to fetch results. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-950 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-white mb-2">🎬 📚 Movie & Book Search</h1>
          <p className="text-slate-400">Discover your next favorite movie or book</p>
        </div>
      </header>

      {/* Search Section */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <form onSubmit={handleSearch} className="bg-slate-800 rounded-lg p-6 shadow-xl">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <input
              type="text"
              placeholder="Search for a movie or book..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="px-4 py-3 rounded-lg bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="movie">🎬 Movies</option>
              <option value="book">📚 Books</option>
            </select>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
            >
              Search
            </button>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </form>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <p className="text-center text-slate-400">Searching...</p>
        </div>
      )}

      {/* Results Grid */}
      {results.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            Results ({results.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((item, index) => (
              <div key={index} className="bg-slate-800 rounded-lg overflow-hidden hover:shadow-xl transition">
                <div className="aspect-video bg-slate-700 flex items-center justify-center text-slate-500">
                  {item.poster_path || item.volumeInfo?.imageLinks?.thumbnail ? (
                    <img
                      src={item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : item.volumeInfo?.imageLinks?.thumbnail}
                      alt="poster"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>No Image</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white truncate mb-2">
                    {item.title || item.volumeInfo?.title}
                  </h3>
                  <p className="text-sm text-slate-400 line-clamp-2 mb-3">
                    {item.overview || item.volumeInfo?.description}
                  </p>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>⭐ {item.vote_average?.toFixed(1) || 'N/A'}</span>
                    <span>{item.release_date || item.volumeInfo?.publishedDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {!loading && results.length === 0 && searchQuery && (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <p className="text-center text-slate-400">No results found. Try a different search!</p>
        </div>
      )}
    </div>
  )
}

export default App
