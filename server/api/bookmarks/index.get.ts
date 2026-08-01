export default defineEventHandler(async (event) => {
  const user = getUserFromEvent(event)
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized. Please login.',
    })
  }

  const query = getQuery(event)
  const search = query.search as string

  // Find all bookmarks for the user
  const bookmarks = await prisma.bookmark.findMany({
    where: {
      userId: user.userId,
      media: search
        ? {
            title: {
              contains: search,
              mode: 'insensitive',
            },
          }
        : undefined,
    },
    include: {
      media: true,
    },
    orderBy: {
      id: 'asc',
    },
  })

  // Return the media objects with isBookmarked = true
  return bookmarks.map((b) => ({
    ...b.media,
    isBookmarked: true,
  }))
})
