import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const mediaData = [
  // Movies
  {
    title: 'The Great Lands',
    year: '2019',
    rating: 'PG',
    category: 'Movie',
    poster: '/assets/movies/the-great-lands.png',
    isTrending: false,
  },
  {
    title: "Earth's Untouched",
    year: '2017',
    rating: '18+',
    category: 'Movie',
    poster: '/assets/movies/earths-untouched.png',
    isTrending: false,
  },
  {
    title: 'No Land Beyond',
    year: '2019',
    rating: 'E',
    category: 'Movie',
    poster: '/assets/movies/no-land-beyond.png',
    isTrending: false,
  },
  {
    title: 'Same Answer II',
    year: '2017',
    rating: 'E',
    category: 'Movie',
    poster: '/assets/movies/same-answer-ii.png',
    isTrending: false,
  },
  {
    title: 'Relentless',
    year: '2017',
    rating: 'PG',
    category: 'Movie',
    poster: '/assets/movies/relentless.png',
    isTrending: false,
  },
  {
    title: 'Beyond Earth',
    year: '2019',
    rating: 'PG',
    category: 'Movie',
    poster: '/assets/movies/beyond-earth.png',
    isTrending: true,
  },
  {
    title: 'Van Life',
    year: '2015',
    rating: 'PG',
    category: 'Movie',
    poster: '/assets/movies/van-life.png',
    isTrending: false,
  },
  {
    title: 'The Heiress',
    year: '2021',
    rating: 'PG',
    category: 'Movie',
    poster: '/assets/movies/the-heiress.png',
    isTrending: false,
  },
  {
    title: 'Off the Track',
    year: '2017',
    rating: '18+',
    category: 'Movie',
    poster: '/assets/movies/off-the-track.png',
    isTrending: false,
  },
  {
    title: 'Bottom Gear',
    year: '2021',
    rating: 'PG',
    category: 'Movie',
    poster: '/assets/movies/bottom-gear.png',
    isTrending: true,
  },
  {
    title: '1998',
    year: '2021',
    rating: '18+',
    category: 'Movie',
    poster: '/assets/movies/1998.png',
    isTrending: false,
  },
  {
    title: 'Darker',
    year: '2017',
    rating: '18+',
    category: 'Movie',
    poster: '/assets/movies/darker.png',
    isTrending: false,
  },
  {
    title: 'Mission: Saturn',
    year: '2017',
    rating: 'PG',
    category: 'Movie',
    poster: '/assets/movies/mission-saturn.png',
    isTrending: false,
  },
  {
    title: 'Whispering Hill',
    year: '2017',
    rating: 'E',
    category: 'Movie',
    poster: '/assets/movies/whispering-hill.png',
    isTrending: false,
  },
  {
    title: 'Lone Heart',
    year: '2017',
    rating: 'E',
    category: 'Movie',
    poster: '/assets/movies/lone-heart.png',
    isTrending: false,
  },
  // TV Series
  {
    title: 'Dark Side of the Moon',
    year: '2018',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/dark-side-of-the-moon.png',
    isTrending: true,
  },
  {
    title: 'The Diary',
    year: '2019',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/the-diary.png',
    isTrending: false,
  },
  {
    title: 'Autosport The Series',
    year: '2016',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/autosport-the-series.png',
    isTrending: false,
  },
  {
    title: 'Below Echo',
    year: '2016',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/below-echo.png',
    isTrending: false,
  },
  {
    title: 'The Rockies',
    year: '2015',
    rating: 'E',
    category: 'TV Series',
    poster: '/assets/tv-series/the-rockies.png',
    isTrending: false,
  },
  {
    title: 'Community of Ours',
    year: '2018',
    rating: '18+',
    category: 'TV Series',
    poster: '/assets/tv-series/community-of-ours.png',
    isTrending: false,
  },
  {
    title: 'Undiscovered Cities',
    year: '2019',
    rating: 'E',
    category: 'TV Series',
    poster: '/assets/tv-series/undiscovered-cities.png',
    isTrending: true,
  },
  {
    title: '112',
    year: '2013',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/112.png',
    isTrending: false,
  },
  {
    title: 'Asia in 24 Days',
    year: '2020',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/asia-in-24-days.png',
    isTrending: false,
  },
  {
    title: 'Production Line',
    year: '2018',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/production-line.png',
    isTrending: false,
  },
  {
    title: 'Dogs',
    year: '2016',
    rating: 'E',
    category: 'TV Series',
    poster: '/assets/tv-series/dogs.png',
    isTrending: false,
  },
  {
    title: 'The Tasty Tour',
    year: '2016',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/the-tasty-tour.png',
    isTrending: false,
  },
  {
    title: 'During the Hunt',
    year: '2016',
    rating: 'PG',
    category: 'TV Series',
    poster: '/assets/tv-series/during-the-hunt.png',
    isTrending: false,
  },
  {
    title: 'Unresolved Cases',
    year: '2018',
    rating: '18+',
    category: 'TV Series',
    poster: '/assets/tv-series/unresolved-cases.png',
    isTrending: false,
  },
]

async function main() {
  console.log('Clearing existing media...')
  await prisma.bookmark.deleteMany({})
  await prisma.media.deleteMany({})

  console.log('Seeding media data...')
  for (const media of mediaData) {
    const posterUrl = media.poster.replace(
      '/assets/',
      'https://raw.githubusercontent.com/xudoynazarovAkbar/assets/main/entertainment_fullstack_app/',
    )
    await prisma.media.create({
      data: {
        ...media,
        poster: posterUrl,
      },
    })
  }
  console.log('Seeding complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
