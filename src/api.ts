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
}
