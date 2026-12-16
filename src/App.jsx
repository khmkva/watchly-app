import { useEffect, useRef } from 'react'
import { BottomNav } from './components/BottomNav.jsx'
import { RatingModal } from './components/RatingModal.jsx'
import { WatchlyProvider, useWatchly } from './context/WatchlyContext.jsx'
import { Library } from './screens/Library.jsx'
import { MovieDetails } from './screens/MovieDetails.jsx'
import { Search } from './screens/Search.jsx'
import { Statistics } from './screens/Statistics.jsx'

const PAGE_TITLES = {
  library: 'Бібліотека',
  search: 'Пошук',
  details: 'Картка фільму',
  stats: 'Статистика',
}

function AppShell() {
  const { screen, selectedId, goTo, ratingMovie } = useWatchly()
  const isFirstRender = useRef(true)

  useEffect(() => {
    document.title = `Watchly — ${PAGE_TITLES[screen] ?? 'Watchly'}`
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    window.scrollTo(0, 0)
    document.getElementById('page-title')?.focus()
  }, [screen, selectedId])

  return (
    <>
      <div className="app" inert={Boolean(ratingMovie)}>
        <a className="skip-link" href="#main">
          Перейти до вмісту
        </a>
        <header className="topbar">
          <button type="button" className="brand" onClick={() => goTo('library')}>
            <span className="brand__mark" aria-hidden="true">
              W
            </span>
            <span className="brand__text">
              <span className="brand__name">Watchly</span>
              <span className="brand__tag">Трекер фільмів</span>
            </span>
          </button>
        </header>
        <main id="main" className="main" tabIndex={-1}>
          {screen === 'library' && <Library />}
          {screen === 'search' && <Search />}
          {screen === 'details' && <MovieDetails />}
          {screen === 'stats' && <Statistics />}
        </main>
        <BottomNav />
      </div>
      <RatingModal />
    </>
  )
}

export default function App() {
  return (
    <WatchlyProvider>
      <AppShell />
    </WatchlyProvider>
  )
}
