import { useWatchly } from '../context/WatchlyContext.jsx'

const items = [
  {
    id: 'library',
    label: 'Бібліотека',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    id: 'search',
    label: 'Пошук',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="6" />
        <path d="M16 16l4 4" />
      </svg>
    ),
  },
  {
    id: 'stats',
    label: 'Статистика',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 19V10M12 19V5M19 19v-7" />
      </svg>
    ),
  },
]

export function BottomNav() {
  const { screen, goTo } = useWatchly()

  return (
    <nav className="bottom-nav" aria-label="Головна навігація">
      <div className="bottom-nav__inner">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="bottom-nav__item"
            aria-current={screen === item.id ? 'page' : undefined}
            onClick={() => goTo(item.id)}
          >
            <span className="bottom-nav__icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
