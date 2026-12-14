import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { API_URL, type Movie } from '../api'
import StarRating from '../components/StarRating'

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

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link
              to={`/movies/${movie.id}`}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-ink-700 bg-ink-800 transition hover:-translate-y-0.5 hover:border-orange-500"
            >
              {movie.imageFileName ? (
                <img
                  src={movie.imageFileName}
                  alt={`${movie.title} poster`}
                  className="aspect-[2/3] w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full items-center justify-center bg-ink-900 text-sm text-ink-400">
                  No poster
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-2xl">{movie.title}</h2>
                <StarRating value={movie.averageRating} className="mt-1" />
                <p className="mt-2 text-sm text-ink-400">
                  {new Date(movie.releaseDate).getFullYear()} ·{' '}
                  {movie.genre?.title} · {movie.audienceRating?.title} ·{' '}
                  {movie.runTime} min
                </p>
                {movie.inTheaters && (
                  <span className="mt-4 self-start rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-ink-950">
                    In theaters
                  </span>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
