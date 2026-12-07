import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { API_URL, type Movie } from '../api'

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadMovies() {
      try {
        const response = await fetch(`${API_URL}/movies`, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`API returned ${response.status}`)
        }
        const data: Movie[] = await response.json()
        setMovies(data)
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Could not load movies')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadMovies()
    return () => controller.abort()
  }, [])

  return (
    <section>
      <h1 className="mb-6 text-5xl">Now Showing</h1>

      {loading && <p className="text-ink-400">Loading movies…</p>}

      {error && (
        <p className="rounded-lg border border-red-800 bg-red-950/50 p-4 text-red-300">
          Couldn't reach the Movies API ({error}). Is it running at {API_URL}?
        </p>
      )}

      {!loading && !error && movies.length === 0 && (
        <p className="text-ink-400">No movies found.</p>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link
              to={`/movies/${movie.id}`}
              className="block h-full rounded-xl border border-ink-700 bg-ink-800 p-5 transition hover:-translate-y-0.5 hover:border-orange-500"
            >
              <h2 className="text-2xl">{movie.title}</h2>
              <p className="mt-1 text-sm text-ink-400">
                {new Date(movie.releaseDate).getFullYear()} ·{' '}
                {movie.genre?.title} · {movie.audienceRating?.title} ·{' '}
                {movie.runTime} min
              </p>
              <p className="mt-3 line-clamp-3 text-sm">{movie.synopsis}</p>
              {movie.inTheaters && (
                <span className="mt-4 inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-ink-950">
                  In theaters
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      {/* Raw data from the API, for reference while building the UI */}
      {movies.length > 0 && (
        <details className="mt-10 rounded-lg border border-ink-700 bg-ink-900 p-4">
          <summary className="cursor-pointer text-sm font-semibold text-ink-400">
            Raw API data
          </summary>
          <pre className="mt-3 overflow-x-auto text-xs">
            {JSON.stringify(movies, null, 2)}
          </pre>
        </details>
      )}
    </section>
  )
}
