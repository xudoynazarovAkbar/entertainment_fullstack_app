<script setup lang="ts">
  import { computed } from 'vue'

  const props = defineProps<{
    trendingItems: Array<{
      id: number
      title: string
      year: string
      rating: string
      category: string
      poster: string
      isTrending: boolean
      isBookmarked: boolean
    }>
  }>()

  const emit = defineEmits<{
    (e: 'toggle-bookmark', id: number): void
  }>()

  // Duplicate items dynamically if we have too few to ensure a seamless, glitch-free loop in Swiper
  const loopedItems = computed(() => {
    let list = props.trendingItems || []
    if (list.length === 0) return []
    // If list length is less than 10, repeat it so Swiper's infinite loop has enough slides to clone
    while (list.length < 10) {
      list = [...list, ...props.trendingItems.map((item) => ({ ...item }))]
    }
    return list
  })
</script>

<template>
  <div class="trending-carousel w-full overflow-hidden">
    <swiper-container
      slides-per-view="auto"
      space-between="40"
      loop="true"
      loop-additional-slides="3"
      autoplay="true"
      autoplay-delay="4000"
      autoplay-disable-on-interaction="false"
      autoplay-pause-on-mouse-enter="true"
      class="swiper-wrapper-container"
    >
      <swiper-slide
        v-for="(item, idx) in loopedItems"
        :key="`${item.id}-${idx}`"
        class="slide-item"
      >
        <MediaCard
          :item="item"
          :is-trending-card="true"
          @toggle-bookmark="emit('toggle-bookmark', $event)"
        />
      </swiper-slide>
    </swiper-container>
  </div>
</template>

<style scoped>
  .swiper-wrapper-container {
    width: 100%;
    display: flex;
  }
  .slide-item {
    width: auto;
    flex-shrink: 0;
  }
</style>
