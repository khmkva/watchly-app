import { formatDuration, statusLabel } from '../utils/format.js'
import { useWatchly } from '../context/WatchlyContext.jsx'
import { Button } from './Button.jsx'

export function MovieCard({ movie }) {
  const { getEntry, openMovie, openRating } = useWatchly()
  const entry = getEntry(movie.id)

  return (
    <article className="movie-card">
      <h3 className="movie-card__heading">
        <button type="button" className="movie-card__open" onClick={() => openMovie(movie.id)}>
          <img
            className="movie-card__poster"
            src={movie.poster}
            alt={`Постер фільму «${movie.title}»`}
            width="400"
            height="600"
          />
          <span className="movie-card__title">{movie.title}</span>
        </button>
      </h3>
      <p className="movie-card__info">
        {movie.year}
        <span aria-hidden="true"> · </span>
        {formatDuration(movie.duration)}
      </p>
      <p className="movie-card__genres">{movie.genres.join(', ')}</p>
      <div className="badges">
        <span className={`badge ${entry.status ? `badge--${entry.status}` : 'badge--none'}`}>
          {statusLabel(entry.status)}
        </span>
        {entry.rating ? <span className="badge badge--score">{entry.rating}/10</span> : null}
      </div>
      <Button variant="secondary" onClick={() => openRating(movie.id)}>
        {entry.rating ? 'Змінити оцінку' : 'Оцінити'}
      </Button>
    </article>
  )
}
