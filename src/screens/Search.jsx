import { useState } from 'react'
import { genres, movies } from '../data/movies.js'
import { useWatchly } from '../context/WatchlyContext.jsx'
import { MovieCard } from '../components/MovieCard.jsx'
import { Button } from '../components/Button.jsx'
import { pluralize } from '../utils/format.js'

export function Search() {
  const { getEntry } = useWatchly()
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('all')
  const [status, setStatus] = useState('all')

  const needle = query.trim().toLocaleLowerCase('uk-UA')
  const results = movies.filter((movie) => {
    const entry = getEntry(movie.id)
    const matchesQuery =
      needle.length === 0 || movie.title.toLocaleLowerCase('uk-UA').includes(needle)
    const matchesGenre = genre === 'all' || movie.genres.includes(genre)
    const matchesStatus =
      status === 'all' || (status === 'none' ? !entry.status : entry.status === status)
    return matchesQuery && matchesGenre && matchesStatus
  })

  const filtersActive = needle.length > 0 || genre !== 'all' || status !== 'all'

  function resetFilters() {
    setQuery('')
    setGenre('all')
    setStatus('all')
  }

  return (
    <section className="page" aria-labelledby="page-title">
      <header className="page__header">
        <h1 id="page-title" tabIndex={-1}>
          Пошук
        </h1>
        <p className="page__lead">Знайдіть фільм за назвою, жанром або статусом у вашій бібліотеці.</p>
      </header>

      <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="field">
          <label className="field__label" htmlFor="movie-query">
            Назва фільму
          </label>
          <input
            id="movie-query"
            type="search"
            name="query"
            value={query}
            placeholder="Наприклад, Паразити"
            autoComplete="off"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="genre-filter">
            Жанр
          </label>
          <select
            id="genre-filter"
            name="genre"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          >
            <option value="all">Усі жанри</option>
            {genres.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="status-filter">
            Статус
          </label>
          <select
            id="status-filter"
            name="status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="all">Усі статуси</option>
            <option value="watching">Дивлюся</option>
            <option value="watched">Переглянуто</option>
            <option value="none">Не в списку</option>
          </select>
        </div>
      </form>

      <div className="results-bar">
        <p className="results-count" aria-live="polite">
          Знайдено {pluralize(results.length, 'фільм', 'фільми', 'фільмів')}
        </p>
        {filtersActive ? (
          <Button variant="ghost" onClick={resetFilters}>
            Скинути фільтри
          </Button>
        ) : null}
      </div>

      {results.length === 0 ? (
        <div className="empty">
          <p>Нічого не знайдено. Спробуйте іншу назву або скиньте фільтри.</p>
          <Button variant="secondary" onClick={resetFilters}>
            Скинути фільтри
          </Button>
        </div>
      ) : (
        <div className="movie-grid">
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  )
}
