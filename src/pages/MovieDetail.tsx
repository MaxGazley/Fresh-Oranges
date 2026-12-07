import { Link, useParams } from 'react-router'

export default function MovieDetail() {
  // :id comes from the route path "/movies/:id"
  const { id } = useParams()

  return (
    <section>
      <Link
        to="/"
        className="text-sm font-semibold text-orange-500 hover:text-orange-400"
      >
        &larr; Back to movies
      </Link>

      <h1 className="mt-4 text-5xl">Movie Details</h1>
      <p className="mt-2 text-lg">
        Movie ID: <span className="font-semibold text-orange-500">{id}</span>
      </p>
    </section>
  )
}
