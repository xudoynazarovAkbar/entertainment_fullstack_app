<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
  import { useFetch, useBookmarks, useAuth, useAuthModal, navigateTo } from '#imports'

  const { user, fetchUser } = useAuth()
  const { openAuthModal } = useAuthModal()

  // Fetch user profile on mount to ensure access
  onMounted(async () => {
    await fetchUser()
    if (!user.value) {
      navigateTo('/')
      openAuthModal()
    }
  })

  const search = ref('')

  // Fetch bookmarked items reactively
  const { data: bookmarks, status } = useFetch<
    Array<{ id: number; category: string; isBookmarked: boolean; [key: string]: unknown }>
  >('/api/bookmarks', {
    query: computed(() => ({
      search: search.value,
    })),
    watch: [search],
    lazy: true,
  })

  // Unified list filtered for active bookmarks (hides unbookmarked items immediately)
  const activeBookmarks = computed(() => {
    if (!bookmarks.value) return []
    return bookmarks.value.filter((item) => item.isBookmarked)
  })

  // Segment active items by category (used when search is empty)
  const bookmarkedMovies = computed(() => {
    return activeBookmarks.value.filter((item) => item.category === 'Movie')
  })

  const bookmarkedTVSeries = computed(() => {
    return activeBookmarks.value.filter((item) => item.category === 'TV Series')
  })

  // Toggle bookmarks (using optimistic update)
  const { toggleBookmark } = useBookmarks()
  const handleToggleBookmark = async (mediaId: number) => {
    await toggleBookmark(mediaId, bookmarks)
  }
</script>

<template>
  <div v-if="user" class="flex flex-col gap-6 md:gap-8 w-full max-w-[1240px]">
    <!-- Search Bar -->
    <SearchBar v-model="search" placeholder="Search for bookmarked shows" />

    <!-- Loading Skeletons -->
    <div v-if="status === 'pending'" class="flex flex-col gap-6 md:gap-10">
      <!-- Loading Active Search -->
      <div v-if="search" class="flex flex-col gap-6 md:gap-8">
        <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
          Searching for '{{ search }}'...
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10">
          <MediaSkeleton v-for="n in 8" :key="n" />
        </div>
      </div>

      <!-- Loading Default Grouped View -->
      <div v-else class="flex flex-col gap-8 md:gap-12">
        <section class="flex flex-col gap-4 md:gap-6">
          <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
            Bookmarked Movies
          </h2>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10">
            <MediaSkeleton v-for="n in 4" :key="n" />
          </div>
        </section>
        <section class="flex flex-col gap-4 md:gap-6">
          <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
            Bookmarked TV Series
          </h2>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10">
            <MediaSkeleton v-for="n in 4" :key="n" />
          </div>
        </section>
      </div>
    </div>

    <!-- Active Search View -->
    <div v-else-if="search" class="flex flex-col gap-6 md:gap-8">
      <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
        Found {{ activeBookmarks.length }} results for '{{ search }}'
      </h2>
      <div
        v-if="activeBookmarks.length"
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10"
      >
        <MediaCard
          v-for="item in activeBookmarks"
          :key="item.id"
          :item="item"
          @toggle-bookmark="handleToggleBookmark"
        />
      </div>
      <div v-else class="text-pureWhite/50 text-center py-20 font-light text-lg">
        No bookmarks found matching your search.
      </div>
    </div>

    <!-- Default Grouped View (Bookmarked Movies + Bookmarked TV Series) -->
    <div v-else class="flex flex-col gap-8 md:gap-12">
      <!-- Bookmarked Movies Section -->
      <section class="flex flex-col gap-4 md:gap-6">
        <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
          Bookmarked Movies
        </h2>
        <div
          v-if="bookmarkedMovies.length"
          class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10"
        >
          <MediaCard
            v-for="item in bookmarkedMovies"
            :key="item.id"
            :item="item"
            @toggle-bookmark="handleToggleBookmark"
          />
        </div>
        <div v-else class="text-pureWhite/30 py-8 font-light text-sm md:text-base">
          You haven't bookmarked any movies yet.
        </div>
      </section>

      <!-- Bookmarked TV Series Section -->
      <section class="flex flex-col gap-4 md:gap-6">
        <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
          Bookmarked TV Series
        </h2>
        <div
          v-if="bookmarkedTVSeries.length"
          class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10"
        >
          <MediaCard
            v-for="item in bookmarkedTVSeries"
            :key="item.id"
            :item="item"
            @toggle-bookmark="handleToggleBookmark"
          />
        </div>
        <div v-else class="text-pureWhite/30 py-8 font-light text-sm md:text-base">
          You haven't bookmarked any TV series yet.
        </div>
      </section>
    </div>
  </div>
</template>
