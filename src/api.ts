// Base URL of the MoviesAPI (the "http" profile in launchSettings.json).
// Override it with VITE_API_URL in a .env file if your API runs elsewhere.
export const API_URL: string =
  import.meta.env.VITE_API_URL ?? 'http://localhost:5171/api'

export interface Genre {
  id: number
  title: string
}

export interface AudienceRating {
  id: number
  title: string
}

export interface Movie {
  id: number
  title: string
  runTime: number
  synopsis: string
  director: string
  inTheaters: boolean
  imageFileName: string
  releaseDate: string
  genre: Genre
  audienceRating: AudienceRating
  /** Average published critic rating (0–5); null when there are no published reviews */
  averageRating?: number | null
  /** Only returned by GET /movies/{id}; contains published reviews only */
  criticReviews?: CriticReview[]
}

export interface Critic {
  userId: string
  email: string
  name: string
}

export interface CriticReview {
  id: number
  movieId: number
  review: string
  rating: number
  isPublished: boolean
  createdDate: string
  user: Critic | null
}

/** Average of a list of review ratings, or null if there are none */
export function averageRating(reviews: CriticReview[]): number | null {
  if (reviews.length === 0) return null
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
}
