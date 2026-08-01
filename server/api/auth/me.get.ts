export default defineEventHandler(async (event) => {
  const user = getUserFromEvent(event)
  if (!user) {
    return { user: null }
  }
  return { user }
})
