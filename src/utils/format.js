export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours <= 0) return `${rest} хв`
  if (rest === 0) return `${hours} год`
  return `${hours} год ${rest} хв`
}

export function formatHours(hours) {
  return hours.toLocaleString('uk-UA', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
}

export function formatAverage(value) {
  if (value == null) return '—'
  return value.toLocaleString('uk-UA', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
}

export function pluralize(count, one, few, many) {
  const abs = Math.abs(count) % 100
  const last = abs % 10
  if (abs > 10 && abs < 20) return `${count} ${many}`
  if (last === 1) return `${count} ${one}`
  if (last >= 2 && last <= 4) return `${count} ${few}`
  return `${count} ${many}`
}

const STATUS_LABELS = {
  watching: 'Дивлюся',
  watched: 'Переглянуто',
}

export function statusLabel(status) {
  return STATUS_LABELS[status] ?? 'Не в списку'
}
