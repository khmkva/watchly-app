import { movies } from '../data/movies.js'
import { useWatchly } from '../context/WatchlyContext.jsx'
import { Button } from '../components/Button.jsx'
import { formatDuration, statusLabel } from '../utils/format.js'

export function MovieDetails() {
  const { selectedId, getEntry, setStatus, clearStatus, openRating, goBack } = useWatchly()
  const movie = movies.find((item) => item.id === selectedId)

  if (!movie) {
    return (
      <section className="page" aria-labelledby="page-title">
        <h1 id="page-title" tabIndex={-1}>
          Фільм не знайдено
        </h1>
        <p className="page__lead">Цього запису немає в каталозі.</p>
        <Button variant="secondary" onClick={goBack}>
          Назад
        </Button>
      </section>
    )
  }

  const entry = getEntry(movie.id)

  return (
    <section className="page" aria-labelledby="page-title">
      <Button variant="ghost" onClick={goBack}>
        Назад
      </Button>

      <div className="details__hero">
        <img
          className="details__poster"
          src={movie.poster}
          alt={`Постер фільму «${movie.title}»`}
          width="400"
          height="600"
        />
        <div className="details__copy">
          <h1 id="page-title" tabIndex={-1}>
            {movie.title}
          </h1>
          <p className="movie-card__info">
            {movie.year}
            <span aria-hidden="true"> · </span>
            {formatDuration(movie.duration)}
          </p>
          <ul className="chips">
            {movie.genres.map((genre) => (
              <li key={genre} className="chips__item">
                {genre}
              </li>
            ))}
          </ul>
          <p>{movie.description}</p>
        </div>
      </div>

      <section className="review" aria-labelledby="review-heading">
        <h2 id="review-heading">Оцінка та відгук</h2>
        <p>
          Статус: <strong>{statusLabel(entry.status)}</strong>
        </p>
        {entry.rating ? (
          <p>
            Поточна оцінка: <strong>{entry.rating}/10</strong>
          </p>
        ) : (
          <p>Оцінки ще немає.</p>
        )}
        {entry.review ? (
          <blockquote className="review__quote">{entry.review}</blockquote>
        ) : (
          <p>Рецензії ще немає.</p>
        )}
      </section>

      <div className="details__actions">
        <div className="status-switch" role="group" aria-label="Статус перегляду">
          <Button
            variant={entry.status === 'watching' ? 'primary' : 'secondary'}
            aria-pressed={entry.status === 'watching'}
            onClick={() => setStatus(movie.id, 'watching')}
          >
            Дивлюся
          </Button>
          <Button
            variant={entry.status === 'watched' ? 'primary' : 'secondary'}
            aria-pressed={entry.status === 'watched'}
            onClick={() => setStatus(movie.id, 'watched')}
          >
            Переглянуто
          </Button>
        </div>
        {entry.status ? (
          <Button variant="ghost" onClick={() => clearStatus(movie.id)}>
            Прибрати зі списку
          </Button>
        ) : null}
        <Button variant="primary" onClick={() => openRating(movie.id)}>
          Оцінити / Написати рецензію
        </Button>
      </div>
    </section>
  )
}
