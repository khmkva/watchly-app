import { useWatchly } from '../context/WatchlyContext.jsx'
import { formatAverage, formatHours, pluralize } from '../utils/format.js'

function ActivityList({ items }) {
  const hasData = items.some((item) => item.value > 0)
  if (!hasData) {
    return <p className="page__lead">Поки немає даних. Додайте фільми до списків.</p>
  }

  const max = Math.max(...items.map((item) => item.value), 1)

  return (
    <ul className="bars">
      {items.map((item) => (
        <li key={item.label} className="bars__item">
          <span>{item.label}</span>
          <span className="bars__value">{item.value}</span>
          <div className="bars__track" aria-hidden="true">
            <div
              className="bars__fill"
              style={{ width: `${Math.round((item.value / max) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Statistics() {
  const { stats } = useWatchly()

  return (
    <section className="page" aria-labelledby="page-title">
      <header className="page__header">
        <h1 id="page-title" tabIndex={-1}>
          Статистика
        </h1>
        <p className="page__lead">
          Показники самі перераховуються після оцінки, рецензії та зміни статусу перегляду.
        </p>
      </header>

      <dl className="metrics">
        <div className="metric">
          <dt>Переглянуті фільми</dt>
          <dd>
            <span className="metric__value">{stats.watchedCount}</span>
            <span className="metric__hint">Зі статусом «Переглянуто»</span>
          </dd>
        </div>
        <div className="metric">
          <dt>Час перегляду</dt>
          <dd>
            <span className="metric__value">
              {formatHours(stats.totalHours)}
              <span className="metric__unit">год</span>
            </span>
            <span className="metric__hint">Лише завершені фільми</span>
          </dd>
        </div>
        <div className="metric">
          <dt>Середня оцінка</dt>
          <dd>
            <span className="metric__value">
              {formatAverage(stats.averageRating)}
              {stats.averageRating != null ? <span className="metric__unit">/10</span> : null}
            </span>
            <span className="metric__hint">
              {stats.ratingCount > 0
                ? pluralize(stats.ratingCount, 'оцінка', 'оцінки', 'оцінок')
                : 'Ще немає оцінок'}
            </span>
          </dd>
        </div>
        <div className="metric">
          <dt>Зараз дивлюся</dt>
          <dd>
            <span className="metric__value">{stats.watchingCount}</span>
            <span className="metric__hint">Фільми в процесі</span>
          </dd>
        </div>
      </dl>

      <div className="stats-grid">
        <section className="panel" aria-labelledby="genre-heading">
          <h2 id="genre-heading">Активність за жанрами</h2>
          <p className="page__lead">
            Фільм із кількома жанрами враховується в кожному. Рахуються списки «Дивлюся» та «Переглянуто».
          </p>
          <ActivityList items={stats.genres} />
        </section>
        <section className="panel" aria-labelledby="status-heading">
          <h2 id="status-heading">Активність за статусами</h2>
          <p className="page__lead">Скільки фільмів зараз у кожному списку.</p>
          <ActivityList items={stats.statuses} />
        </section>
      </div>
    </section>
  )
}
