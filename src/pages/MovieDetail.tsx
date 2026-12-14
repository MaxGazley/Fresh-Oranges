import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { API_URL, averageRating, type Movie } from '../api'
import StarRating from '../components/StarRating'

export default function MovieDetail() {
  // :id comes from the route path "/movies/:id"
  const { id } = useParams()

  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadMovie() {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`${API_URL}/movies/${id}`, {
          signal: controller.signal,
        })
        if (response.status === 404) {
          throw new Error('Movie not found')
        }
        if (!response.ok) {
          throw new Error(`API returned ${response.status}`)
        }
        const data: Movie = await response.json()
        setMovie(data)
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Could not load movie')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadMovie()
    return () => controller.abort()
  }, [id])

  // The API only returns published reviews, but filter again to be safe
  const reviews = (movie?.criticReviews ?? [])
    .filter((r) => r.isPublished)
    .sort((a, b) => b.createdDate.localeCompare(a.createdDate))

  return (
    <section>
      <Link
        to="/"
        className="text-sm font-semibold text-orange-500 hover:text-orange-400"
      >
        &larr; Back to movies
      </Link>

      {loading && <p className="mt-6 text-ink-400">Loading movie…</p>}

      {error && (
        <p className="mt-6 rounded-lg border border-red-800 bg-red-950/50 p-4 text-red-300">
          {error === 'Movie not found'
            ? 'That movie could not be found.'
            : `Couldn't reach the Movies API (${error}). Is it running at ${API_URL}?`}
        </p>
      )}

      {!loading && !error && movie && (
        <>
          <article className="mt-6 grid gap-8 md:grid-cols-[280px_1fr]">
            {movie.imageFileName ? (
              <img
                src={movie.imageFileName}
                alt={`${movie.title} poster`}
                className="aspect-[2/3] w-full max-w-xs rounded-xl border border-ink-700 object-cover"
              />
            ) : (
              <div className="flex aspect-[2/3] w-full max-w-xs items-center justify-center rounded-xl border border-ink-700 bg-ink-900 text-sm text-ink-400">
                No poster
              </div>
            )}

            <div>
              <h1 className="text-5xl">{movie.title}</h1>
              <StarRating
                value={averageRating(reviews)}
                count={reviews.length}
                className="mt-2"
              />

              {movie.inTheaters && (
                <span className="mt-4 inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-ink-950">
                  In theaters
                </span>
              )}

              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                <dt className="text-ink-400">Director</dt>
                <dd>{movie.director}</dd>
                <dt className="text-ink-400">Release date</dt>
                <dd>{new Date(movie.releaseDate).toLocaleDateString()}</dd>
                <dt className="text-ink-400">Genre</dt>
                <dd>{movie.genre?.title}</dd>
                <dt className="text-ink-400">Rated</dt>
                <dd>{movie.audienceRating?.title}</dd>
                <dt className="text-ink-400">Run time</dt>
                <dd>{movie.runTime} min</dd>
              </dl>

              <h2 className="mt-8 text-2xl">Synopsis</h2>
              <p className="mt-2 leading-relaxed">{movie.synopsis}</p>
            </div>
          </article>

          <section className="mt-12">
            <h2 className="text-3xl">Critic Reviews</h2>

            {reviews.length === 0 ? (
              <p className="mt-3 text-ink-400">
                No critic reviews have been published for this movie yet.
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {reviews.map((review) => (
                  <li
                    key={review.id}
                    className="rounded-xl border border-ink-700 bg-ink-800 p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-white">
                        {review.user?.name || 'Unknown critic'}
                      </p>
                      <p className="text-xs text-ink-400">
                        {new Date(review.createdDate).toLocaleDateString()}
                      </p>
                    </div>
                    <StarRating value={review.rating} className="mt-1" />
                    <p className="mt-3 leading-relaxed">{review.review}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </section>
  )
}
