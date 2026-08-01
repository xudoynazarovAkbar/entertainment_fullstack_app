<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { useFetch, useBookmarks } from '#imports'

  const search = ref('')

  // Fetch all media items reactively
  const { data: mediaItems } = await useFetch<
    Array<{ id: number; isTrending: boolean; isBookmarked: boolean; [key: string]: unknown }>
  >('/api/media', {
    query: computed(() => ({
      search: search.value,
    })),
    watch: [search],
  })

  // Filter items
  const trendingItems = computed(() => {
    if (!mediaItems.value) return []
    return mediaItems.value.filter((item) => item.isTrending)
  })

  const recommendedItems = computed(() => {
    if (!mediaItems.value) return []
    // If searching, show all matches. If not, only show non-trending recommended items.
    return search.value ? mediaItems.value : mediaItems.value.filter((item) => !item.isTrending)
  })

  // Toggle bookmarks
  const { toggleBookmark } = useBookmarks()
  const handleToggleBookmark = async (mediaId: number) => {
    await toggleBookmark(mediaId, mediaItems)
  }
</script>

<template>
  <div class="flex flex-col gap-6 md:gap-8 w-full max-w-[1240px]">
    <!-- Search Bar -->
    <SearchBar v-model="search" placeholder="Search for movies or TV series" />

    <!-- Active Search View -->
    <div v-if="search" class="flex flex-col gap-6 md:gap-8">
      <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
        Found {{ recommendedItems.length }} results for '{{ search }}'
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10">
        <MediaCard
          v-for="item in recommendedItems"
          :key="item.id"
          :item="item"
          @toggle-bookmark="handleToggleBookmark"
        />
      </div>
    </div>

    <!-- Default Home View (Trending + Recommended) -->
    <div v-else class="flex flex-col gap-6 md:gap-10">
      <!-- Trending Section -->
      <section v-if="trendingItems.length" class="flex flex-col gap-4 md:gap-6">
        <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
          Trending
        </h2>
        <TrendingCarousel :trending-items="trendingItems" @toggle-bookmark="handleToggleBookmark" />
      </section>

      <!-- Recommended Section -->
      <section class="flex flex-col gap-4 md:gap-6">
        <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
          Recommended for you
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10">
          <MediaCard
            v-for="item in recommendedItems"
            :key="item.id"
            :item="item"
            @toggle-bookmark="handleToggleBookmark"
          />
        </div>
      </section>
    </div>
  </div>
</template>
