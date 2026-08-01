import { useAuth } from './useAuth'
import { useAuthModal } from './useAuthModal'

export const useBookmarks = () => {
  const { user } = useAuth()
  const { openAuthModal } = useAuthModal()

  const toggleBookmark = async (
    mediaId: number,
    itemsRef: {
      value: Array<{ id: number; isBookmarked: boolean; [key: string]: unknown }> | null
    },
  ) => {
    if (!user.value) {
      openAuthModal()
      return
    }

    if (!itemsRef.value) return

    // Capture original array for rollback
    const originalItems = [...itemsRef.value]

    // Optimistically update the state immediately
    // Re-assigning a new array reference triggers standard Vue ref and Nuxt 4 shallowRef reactivity instantly
    itemsRef.value = itemsRef.value.map((item) => {
      if (item.id === mediaId) {
        return { ...item, isBookmarked: !item.isBookmarked }
      }
      return item
    })

    try {
      const data = await $fetch<{ bookmarked: boolean }>('/api/bookmarks/toggle', {
        method: 'POST',
        body: { mediaId },
      })

      // Ensure local state matches exactly what the database resolved
      itemsRef.value = itemsRef.value.map((item) => {
        if (item.id === mediaId) {
          return { ...item, isBookmarked: data.bookmarked }
        }
        return item
      })
    } catch (error) {
      console.error('Failed to toggle bookmark:', error)
      // Rollback to original state on failure
      itemsRef.value = originalItems
    }
  }

  return {
    toggleBookmark,
  }
}
