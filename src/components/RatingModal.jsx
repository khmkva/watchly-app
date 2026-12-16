import { useEffect, useRef, useState } from 'react'
import { useWatchly } from '../context/WatchlyContext.jsx'
import { Button } from './Button.jsx'

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export function RatingModal() {
  const { ratingMovie } = useWatchly()
  if (!ratingMovie) return null
  return <RatingDialog key={ratingMovie.id} movie={ratingMovie} />
}

function RatingDialog({ movie }) {
  const { getEntry, saveReview, closeRating } = useWatchly()
  const entry = getEntry(movie.id)
  const [score, setScore] = useState(entry.rating)
  const [text, setText] = useState(entry.review)
  const [errors, setErrors] = useState([])
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previouslyFocused = document.activeElement

    const getFocusable = () => {
      if (!dialog) return []
      return [...dialog.querySelectorAll('button, textarea, input, select, a[href]')].filter(
        (element) => !element.disabled && element.tabIndex !== -1,
      )
    }

    dialog?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeRating()
        return
      }

      if (event.key !== 'Tab' || !dialog) return
      const items = getFocusable()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || active === dialog)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [closeRating])

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = []
    if (!score) nextErrors.push('Оберіть оцінку від 1 до 10.')
    if (!text.trim()) nextErrors.push('Напишіть рецензію. Поле не може бути порожнім.')
    setErrors(nextErrors)
    if (nextErrors.length > 0) {
      requestAnimationFrame(() => {
        document.getElementById('rating-errors')?.focus()
      })
      return
    }
    saveReview(movie.id, score, text)
  }

  return (
    <div className="modal-root">
      <button
        type="button"
        className="modal-backdrop"
        aria-label="Закрити вікно"
        tabIndex={-1}
        onClick={closeRating}
      />
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rating-title"
        aria-describedby={errors.length > 0 ? 'rating-errors' : undefined}
        tabIndex={-1}
        ref={dialogRef}
      >
        <div className="modal__head">
          <div>
            <h2 id="rating-title">Оцінка та рецензія</h2>
            <p className="modal__movie">{movie.title}</p>
          </div>
          <button type="button" className="icon-btn" onClick={closeRating} aria-label="Закрити">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <form className="rating-form" onSubmit={handleSubmit} noValidate>
          {errors.length > 0 ? (
            <div id="rating-errors" className="form-errors" role="alert" tabIndex={-1}>
              <p>Не вдалося зберегти.</p>
              <ul>
                {errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <fieldset className="score-field" aria-required="true">
            <legend>Оцінка від 1 до 10</legend>
            <div className="score-grid">
              {SCORES.map((value) => (
                <label key={value} className="score">
                  <input
                    type="radio"
                    name="score"
                    value={value}
                    checked={score === value}
                    onChange={() => {
                      setScore(value)
                      setErrors([])
                    }}
                  />
                  <span>{value}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label className="field__label" htmlFor="review-text">
              Текст рецензії
            </label>
            <textarea
              id="review-text"
              name="review"
              rows={5}
              maxLength={1000}
              value={text}
              aria-required="true"
              aria-invalid={errors.some((error) => error.includes('рецензію')) || undefined}
              placeholder="Поділіться враженням: кадр, герой або фінал."
              onChange={(event) => {
                setText(event.target.value)
                setErrors([])
              }}
            />
          </div>

          <div className="modal__actions">
            <Button variant="ghost" onClick={closeRating}>
              Скасувати
            </Button>
            <Button variant="primary" type="submit">
              Зберегти
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
