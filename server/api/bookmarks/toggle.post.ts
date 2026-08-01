export default defineEventHandler(async (event) => {
  const user = getUserFromEvent(event)
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized. Please login.',
    })
  }

  const body = await readBody(event)
  const mediaId = Number(body.mediaId)

  if (isNaN(mediaId)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Valid mediaId is required',
    })
  }

  // Check if bookmark exists
  const existingBookmark = await prisma.bookmark.findUnique({
    where: {
      userId_mediaId: {
        userId: user.userId,
        mediaId,
      },
    },
  })

  if (existingBookmark) {
    // Delete bookmark
    await prisma.bookmark.delete({
      where: {
        id: existingBookmark.id,
      },
    })
    return { bookmarked: false }
  } else {
    // Create bookmark
    await prisma.bookmark.create({
      data: {
        userId: user.userId,
        mediaId,
      },
    })
    return { bookmarked: true }
  }
})
