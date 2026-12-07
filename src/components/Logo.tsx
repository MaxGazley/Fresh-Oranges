// Fresh Oranges logo: an orange with a leaf, plus the wordmark.
export default function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
        <circle cx="16" cy="18" r="12" className="fill-orange-500" />
        <circle cx="12" cy="14" r="3" className="fill-orange-400" />
        <path
          d="M16 6c1-3 4-4.5 7-4-0.5 3-3 5-7 4z"
          className="fill-leaf-500"
        />
        <path d="M16 6v3" className="stroke-leaf-600" strokeWidth="1.5" />
      </svg>
      <span className="font-display text-3xl leading-none tracking-wider text-white">
        Fresh <span className="text-orange-500">Oranges</span>
      </span>
    </span>
  )
}
