function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function createPoster(title, year, accent) {
  const letter = escapeXml((title || 'W').trim().charAt(0).toUpperCase())
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.92"/>
        <stop offset="55%" stop-color="#1c1c1c" stop-opacity="0.96"/>
        <stop offset="100%" stop-color="#141414" stop-opacity="1"/>
      </linearGradient>
      <radialGradient id="glow" cx="75%" cy="22%" r="55%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="600" fill="url(#bg)"/>
    <rect width="400" height="600" fill="url(#glow)"/>
    <rect x="20" y="20" width="360" height="560" rx="20" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>
    <circle cx="200" cy="265" r="88" fill="#141414" fill-opacity="0.35" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5"/>
    <text x="200" y="302" text-anchor="middle" fill="#ffffff" fill-opacity="0.9" font-family="Montserrat, Arial, sans-serif" font-size="104" font-weight="700">${letter}</text>
    <line x1="140" y1="395" x2="260" y2="395" stroke="#e50914" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
    <text x="200" y="432" text-anchor="middle" fill="#e5e5e5" fill-opacity="0.72" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="600" letter-spacing="4">${escapeXml(year)}</text>
  </svg>`

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

// duration — тривалість у хвилинах
export const movies = [
  {
    id: 'dune-part-two',
    title: 'Дюна: Частина друга',
    year: 2024,
    duration: 166,
    genres: ['Фантастика', 'Пригоди'],
    description:
      'Пол Атрід збирає народи пустелі й іде на війну, якої боїться сам. Масштаб Арракіса тримає в напрузі, а кожен союз має свою ціну.',
    poster: createPoster('Дюна: Частина друга', 2024, '#D4763A'),
  },
  {
    id: 'oppenheimer',
    title: 'Оппенгеймер',
    year: 2023,
    duration: 180,
    genres: ['Драма', 'Історичний'],
    description:
      'Історія людини, яка зібрала найяскравіші уми й побачила, як формула змінює світ. Діалоги звучать як зворотний відлік.',
    poster: createPoster('Оппенгеймер', 2023, '#E0B15A'),
  },
  {
    id: 'poor-things',
    title: 'Бідні створіння',
    year: 2023,
    duration: 141,
    genres: ['Драма', 'Фантастика'],
    description:
      'Молода жінка відкриває світ наново: від першого кроку до власних правил. Гротеск і ніжність живуть в одному кадрі.',
    poster: createPoster('Бідні створіння', 2023, '#6E7CFF'),
  },
  {
    id: 'killers-flower-moon',
    title: 'Вбивці квіткової повні',
    year: 2023,
    duration: 206,
    genres: ['Кримінал', 'Драма'],
    description:
      'На землях осейджів любов, нафта і мовчання сплітаються в довгу історію злочину. Фільм не поспішає, і саме тому біль стає видимим.',
    poster: createPoster('Вбивці квіткової повні', 2023, '#A33B3B'),
  },
  {
    id: 'barbie',
    title: 'Барбі',
    year: 2023,
    duration: 114,
    genres: ['Комедія', 'Фантастика'],
    description:
      'Ідеальний світ дає тріщину, і лялька виходить у справжнє місто шукати, ким вона є. Комедія, яка серйозно говорить про вибір.',
    poster: createPoster('Барбі', 2023, '#E0458B'),
  },
  {
    id: 'everything-everywhere',
    title: 'Все скрізь і одразу',
    year: 2022,
    duration: 139,
    genres: ['Фантастика', 'Комедія'],
    description:
      'Пральня, податки й мультивсесвіт звалюються на одну родину в один день. Хаос тут є способом говорити про увагу одне до одного.',
    poster: createPoster('Все скрізь і одразу', 2022, '#2BA87A'),
  },
  {
    id: 'top-gun-maverick',
    title: 'Топ Ґан: Меверік',
    year: 2022,
    duration: 130,
    genres: ['Бойовик', 'Драма'],
    description:
      'Пілот, який усе життя обганяв правила, повертається вчити тих, хто летить після нього. Швидкість відчувається майже фізично.',
    poster: createPoster('Топ Ґан: Меверік', 2022, '#3E7CB8'),
  },
  {
    id: 'parasite',
    title: 'Паразити',
    year: 2019,
    duration: 132,
    genres: ['Трилер', 'Драма'],
    description:
      'Дві родини ділять один будинок, не називаючи цього вголос. Посмішка поступово стає трилером, і дороги назад уже немає.',
    poster: createPoster('Паразити', 2019, '#3E8C6E'),
  },
  {
    id: 'interstellar',
    title: 'Інтерстеллар',
    year: 2014,
    duration: 169,
    genres: ['Фантастика', 'Драма'],
    description:
      'Батько летить крізь час, щоб встигнути за донькою, яка росте на Землі. Космос тут величезний, а обіцянка дуже конкретна.',
    poster: createPoster('Інтерстеллар', 2014, '#245C94'),
  },
  {
    id: 'la-la-land',
    title: 'Ла-Ла Ленд',
    year: 2016,
    duration: 128,
    genres: ['Мюзикл', 'Драма'],
    description:
      'Піаніст і акторка зустрічаються в місті, яке любить мрії більше за плани. Музика світить яскраво, навіть коли фінал обирає інший шлях.',
    poster: createPoster('Ла-Ла Ленд', 2016, '#E08A3C'),
  },
  {
    id: 'spider-verse',
    title: 'Людина-павук: Крізь Всесвіт',
    year: 2023,
    duration: 140,
    genres: ['Анімація', 'Бойовик'],
    description:
      'Майлз Моралес вчиться бути героєм між вимірами, де кожен Павук уже обрав свою ціну. Малюнок рухається так, ніби комікс дихає.',
    poster: createPoster('Людина-павук: Крізь Всесвіт', 2023, '#D23A4A'),
  },
  {
    id: 'joker',
    title: 'Джокер',
    year: 2019,
    duration: 122,
    genres: ['Драма', 'Трилер'],
    description:
      'Самотній комік повільно втрачає опору в місті, яке на нього не дивиться. Сміх у цьому фільмі звучить як попередження.',
    poster: createPoster('Джокер', 2019, '#7A3E78'),
  },
]

export const genres = [...new Set(movies.flatMap((movie) => movie.genres))].sort((a, b) =>
  a.localeCompare(b, 'uk'),
)