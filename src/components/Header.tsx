import { Link, NavLink } from 'react-router'
import Logo from './Logo'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-ink-700 bg-ink-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" aria-label="Fresh Oranges home">
          <Logo />
        </Link>

        <nav className="flex gap-6 text-sm font-semibold uppercase tracking-wide">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'text-orange-500'
                : 'text-ink-400 transition-colors hover:text-white'
            }
          >
            Movies
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
