import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { movies } from '../data/movies.js'

const WatchlyContext = createContext(null)

const EMPTY_ENTRY = Object.freeze({
  status: null,
  rating: null,
  review: '',
})

const initialEntries = {
  'dune-part-two': { status: 'watching', rating: null, review: '' },
  'spider-verse': { status: 'watching', rating: null, review: '' },
  interstellar: {
    status: 'watching',
    rating: 9,
    review:
      'Масштаб і тиша космосу тримають до останньої сцени. Хочеться додивитися вдруге й зловити деталі.',
  },
  oppenheimer: {
    status: 'watched',
    rating: 9,
    review:
      'Щільний, нервовий портрет людини, яка зібрала формулу й побачила її ціну. Три години минають на одному подиху.',
  },
  parasite: {
    status: 'watched',
    rating: 10,
    review:
      'Жанр змінюється разом із поверхами будинку. Фінал лишає гіркий післясмак, який не відпускає.',
  },
  'top-gun-maverick': {
    status: 'watched',
    rating: 8,
    review:
      'Чисте кіно про швидкість і відповідальність. Практичні польоти відчуваються тілом, а не лише картинкою.',
  },
  'la-la-land': {
    status: 'watched',
    rating: 7,
    review:
      'Кольори й музика закохують одразу. Фінал чесний: мрія і близькість не завжди вміщаються разом.',
  },
}

function buildStats(catalog, entries) {
  let watchedCount = 0
  let watchingCount = 0
  let totalMinutes = 0
  let ratingSum = 0
  let ratingCount = 0
  const genreCounts = new Map()

  for (const movie of catalog) {
    const entry = entries[movie.id]
    if (!entry) continue

    if (typeof entry.rating === 'number') {
      ratingSum += entry.rating
      ratingCount += 1
    }

    if (entry.status === 'watched') {
      watchedCount += 1
      totalMinutes += movie.duration
    } else if (entry.status === 'watching') {
      watchingCount += 1
    }

    if (entry.status) {
      for (const genre of movie.genres) {
        genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1)
      }
    }
  }

  const genreActivity = [...genreCounts.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label, 'uk'))

  return {
    watchedCount,
    watchingCount,
    totalHours: totalMinutes / 60,
    averageRating: ratingCount ? ratingSum / ratingCount : null,
    ratingCount,
    genres: genreActivity,
    statuses: [
      { label: 'Дивлюся', value: watchingCount },
      { label: 'Переглянуто', value: watchedCount },
    ],
  }
}

export function WatchlyProvider({ children }) {
  const [screen, setScreen] = useState('library')
  const [previousScreen, setPreviousScreen] = useState('library')
  const [selectedId, setSelectedId] = useState(null)
  const [entries, setEntries] = useState(initialEntries)
  const [ratingMovieId, setRatingMovieId] = useState(null)
  const screenRef = useRef(screen)
  screenRef.current = screen

  const stats = useMemo(() => buildStats(movies, entries), [entries])

  const goTo = useCallback((next) => {
    setPreviousScreen(screenRef.current)
    setScreen(next)
  }, [])

  const openMovie = useCallback((id) => {
    setPreviousScreen(screenRef.current)
    setSelectedId(id)
    setScreen('details')
  }, [])

  const goBack = useCallback(() => {
    setScreen(previousScreen === 'details' ? 'library' : previousScreen)
  }, [previousScreen])

  const getEntry = useCallback((id) => entries[id] ?? EMPTY_ENTRY, [entries])

  const setStatus = useCallback((id, status) => {
    setEntries((prev) => {
      const current = prev[id] ?? { status: null, rating: null, review: '' }
      return {
        ...prev,
        [id]: { ...current, status },
      }
    })
  }, [])

  const clearStatus = useCallback((id) => {
    setEntries((prev) => {
      const current = prev[id]
      if (!current) return prev
      return {
        ...prev,
        [id]: { ...current, status: null },
      }
    })
  }, [])

  const openRating = useCallback((id) => {
    setRatingMovieId(id)
  }, [])

  const closeRating = useCallback(() => {
    setRatingMovieId(null)
  }, [])

  const saveReview = useCallback((id, rating, review) => {
    const score = Number(rating)
    const text = review.trim()
    if (!Number.isInteger(score) || score < 1 || score > 10 || text.length === 0) return

    setEntries((prev) => {
      const current = prev[id] ?? { status: null, rating: null, review: '' }
      return {
        ...prev,
        [id]: { ...current, rating: score, review: text },
      }
    })
    setRatingMovieId(null)
  }, [])

  const ratingMovie = movies.find((movie) => movie.id === ratingMovieId) ?? null

  const value = useMemo(
    () => ({
      screen,
      previousScreen,
      selectedId,
      goTo,
      goBack,
      openMovie,
      getEntry,
      setStatus,
      clearStatus,
      openRating,
      closeRating,
      saveReview,
      ratingMovie,
      stats,
    }),
    [
      screen,
      previousScreen,
      selectedId,
      goTo,
      goBack,
      openMovie,
      getEntry,
      setStatus,
      clearStatus,
      openRating,
      closeRating,
      saveReview,
      ratingMovie,
      stats,
    ],
  )

  return <WatchlyContext.Provider value={value}>{children}</WatchlyContext.Provider>
}

export function useWatchly() {
  const context = useContext(WatchlyContext)
  if (!context) {
    throw new Error('useWatchly must be used within WatchlyProvider')
  }
  return context
}
