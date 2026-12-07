export default function Footer() {
  return (
    <footer className="border-t border-ink-700 bg-ink-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-ink-400 sm:flex-row sm:px-6">
        <p>
          &copy; {new Date().getFullYear()}{' '}
          <span className="font-semibold text-orange-500">Fresh Oranges</span>
        </p>
        <p>Movie reviews you can squeeze the truth out of.</p>
      </div>
    </footer>
  )
}
