<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { useFetch, useBookmarks } from '#imports'

  const search = ref('')

  // Fetch TV series reactively
  const { data: tvSeries, status } = useFetch<
    Array<{ id: number; isBookmarked: boolean; [key: string]: unknown }>
  >('/api/media', {
    query: computed(() => ({
      category: 'TV Series',
      search: search.value,
    })),
    watch: [search],
    lazy: true,
  })

  // Toggle bookmarks
  const { toggleBookmark } = useBookmarks()
  const handleToggleBookmark = async (mediaId: number) => {
    await toggleBookmark(mediaId, tvSeries)
  }
</script>

<template>
  <div class="flex flex-col gap-6 md:gap-8 w-full max-w-[1240px]">
    <!-- Search Bar -->
    <SearchBar v-model="search" placeholder="Search for TV series" />

    <!-- Header Section -->
    <div class="flex flex-col gap-6 md:gap-8">
      <h2 class="text-pureWhite font-light text-xl md:text-3xl tracking-wide select-none">
        <template v-if="search">
          <span v-if="status === 'pending'">Searching for '{{ search }}'...</span>
          <span v-else>Found {{ tvSeries?.length || 0 }} results for '{{ search }}'</span>
        </template>
        <template v-else> TV Series </template>
      </h2>

      <!-- Loading Skeletons -->
      <div
        v-if="status === 'pending'"
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10"
      >
        <MediaSkeleton v-for="n in 8" :key="n" />
      </div>

      <!-- TV Series Grid -->
      <div
        v-else-if="tvSeries?.length"
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-10"
      >
        <MediaCard
          v-for="item in tvSeries"
          :key="item.id"
          :item="item"
          @toggle-bookmark="handleToggleBookmark"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-pureWhite/50 text-center py-20 font-light text-lg">
        No TV series found matching your search criteria.
      </div>
    </div>
  </div>
</template>
