import { Link, NavLink } from 'react-router-dom'
import Icon from '../ui/Icon'

interface NavigationProps {
  count: number
}

const navClass = 'flex items-center gap-1.5 border-b-[3px] border-transparent pt-[3px] text-sm font-medium text-muted transition-colors hover:text-accent aria-[current=page]:border-accent aria-[current=page]:text-accent sm:gap-2 sm:px-1 sm:text-base'

export default function Navigation({ count }: NavigationProps) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-stretch justify-between gap-2 px-4 sm:h-20 sm:px-8">
        <Link to="/" className="flex items-center gap-1.5 text-xl font-extrabold tracking-[-0.05em] sm:gap-2 sm:text-[27px]">
          <svg aria-hidden="true" viewBox="0 0 36 36" className="size-7 text-accent sm:size-9" fill="currentColor">
            <path d="M2 9a2 2 0 0 1 1-1.7L16.3 1a4 4 0 0 1 3.4 0L33 7.3a1.9 1.9 0 0 1 0 3.4L19.7 17a4 4 0 0 1-3.4 0L3 10.7A2 2 0 0 1 2 9Z" />
            <path d="m3.7 14.5 12.6 6a4 4 0 0 0 3.4 0l12.6-6a1.3 1.3 0 0 1 1.7 1.2v2.6c0 .9-.5 1.5-1.2 1.9l-13.1 6.2a4 4 0 0 1-3.4 0L3.2 20.2A2 2 0 0 1 2 18.3v-2.6a1.3 1.3 0 0 1 1.7-1.2Z" />
            <path d="m3.7 23.8 12.6 6a4 4 0 0 0 3.4 0l12.6-6a1.3 1.3 0 0 1 1.7 1.2v2.4c0 .8-.5 1.5-1.2 1.8l-13.1 6.2a4 4 0 0 1-3.4 0L3.2 29.2A2 2 0 0 1 2 27.4V25a1.3 1.3 0 0 1 1.7-1.2Z" />
          </svg>
          Полка
        </Link>
        <nav className="flex gap-3 min-[380px]:gap-5 sm:gap-8" aria-label="Основная навигация">
          <NavLink to="/" className={navClass}>
            <Icon name="grid" className="hidden size-[18px] sm:block" />
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={navClass}>
            <Icon name="heart" className="hidden size-5 sm:block" />
            Избранное
            <span className="min-w-5 rounded-full bg-accent-soft px-1.5 text-center text-xs leading-5 font-semibold text-accent sm:min-w-6 sm:leading-6" aria-live="polite">
              {count}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
