import { useState } from 'react'
import { movies } from '../data/movies.js'
import { useWatchly } from '../context/WatchlyContext.jsx'
import { MovieCard } from '../components/MovieCard.jsx'
import { Button } from '../components/Button.jsx'
import { pluralize } from '../utils/format.js'

const TABS = [
  { id: 'watching', label: 'Дивлюся', panelLabel: 'tab-watching' },
  { id: 'watched', label: 'Переглянуто', panelLabel: 'tab-watched' },
]

export function Library() {
  const { getEntry, stats, goTo } = useWatchly()
  const [tab, setTab] = useState('watching')
  const counts = {
    watching: stats.watchingCount,
    watched: stats.watchedCount,
  }
  const list = movies.filter((movie) => getEntry(movie.id).status === tab)

  function handleTabKey(event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const index = TABS.findIndex((item) => item.id === tab)
    const shift = event.key === 'ArrowRight' ? 1 : -1
    const next = TABS[(index + shift + TABS.length) % TABS.length]
    setTab(next.id)
    requestAnimationFrame(() => {
      document.getElementById(next.panelLabel)?.focus()
    })
  }

  return (
    <section className="page" aria-labelledby="page-title">
      <header className="page__header">
        <h1 id="page-title" tabIndex={-1}>
          Бібліотека
        </h1>
        <p className="page__lead">Фільми, які ви дивитеся зараз, і ті, що вже завершили.</p>
      </header>

      <div className="tabs" role="tablist" aria-label="Списки фільмів">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="tabs__btn"
            id={item.panelLabel}
            role="tab"
            aria-selected={tab === item.id}
            aria-controls="library-panel"
            tabIndex={tab === item.id ? 0 : -1}
            onClick={() => setTab(item.id)}
            onKeyDown={handleTabKey}
          >
            {item.label}
            <span className="tabs__count">{counts[item.id]}</span>
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="library-panel"
        aria-labelledby={tab === 'watching' ? 'tab-watching' : 'tab-watched'}
      >
        <p className="results-count">
          {tab === 'watching' ? 'Зараз у перегляді' : 'Уже завершені'}:{' '}
          {pluralize(list.length, 'фільм', 'фільми', 'фільмів')}
        </p>

        {list.length === 0 ? (
          <div className="empty">
            <p>
              {tab === 'watching'
                ? 'Цей список порожній. Знайдіть фільм і позначте статус «Дивлюся».'
                : 'Ви ще не завершили жоден фільм. Після перегляду змініть статус на «Переглянуто».'}
            </p>
            <Button variant="primary" onClick={() => goTo('search')}>
              Перейти до пошуку
            </Button>
          </div>
        ) : (
          <div className="movie-grid">
            {list.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
