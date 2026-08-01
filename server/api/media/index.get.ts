export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const category = query.category as string
  const isTrending = query.isTrending === 'true'
  const search = query.search as string

  // Build prisma search conditions
  const where: Record<string, unknown> = {}

  if (category) {
    where.category = category
  }

  if (query.isTrending !== undefined && query.isTrending !== '') {
    where.isTrending = isTrending
  }

  if (search) {
    where.title = {
      contains: search,
      mode: 'insensitive', // PostgreSQL case-insensitive search
    }
  }

  // Fetch media
  const mediaItems = await prisma.media.findMany({
    where,
    orderBy: {
      id: 'asc',
    },
  })

  // Check user bookmarks if logged in
  const user = getUserFromEvent(event)
  let bookmarkedIds = new Set<number>()

  if (user) {
    const bookmarks = await prisma.bookmark.findMany({
      where: {
        userId: user.userId,
      },
      select: {
        mediaId: true,
      },
    })
    bookmarkedIds = new Set(bookmarks.map((b) => b.mediaId))
  }

  return mediaItems.map((item) => ({
    ...item,
    isBookmarked: bookmarkedIds.has(item.id),
  }))
})
