<script setup lang="ts">
  const { isTrending = false } = defineProps<{
    isTrending?: boolean
  }>()
</script>

<template>
  <!-- Trending Card Skeleton -->
  <div
    v-if="isTrending"
    class="w-[280px] md:w-[470px] shrink-0 aspect-[1.98/1] h-[140px] md:h-[230px] rounded-lg shimmer relative p-4 md:p-6 flex flex-col justify-end gap-2"
  >
    <!-- Meta row (year, dot, category, dot, rating) -->
    <div class="flex items-center gap-2">
      <div class="w-10 h-3 bg-appBg/40 rounded-full" />
      <span class="w-1 h-1 bg-appBg/30 rounded-full" />
      <div class="w-12 h-3 bg-appBg/40 rounded-full" />
      <span class="w-1 h-1 bg-appBg/30 rounded-full" />
      <div class="w-6 h-3 bg-appBg/40 rounded-full" />
    </div>
    <!-- Title placeholder -->
    <div class="w-32 md:w-48 h-5 bg-appBg/50 rounded-md" />
  </div>

  <!-- Regular Card Skeleton -->
  <div v-else class="w-full flex flex-col gap-2">
    <!-- Poster Image Placeholder -->
    <div class="aspect-[1.62/1] w-full rounded-lg shimmer" />

    <!-- Meta row -->
    <div class="flex items-center gap-2 mt-1">
      <div class="w-10 h-3 bg-semiDarkBlue rounded-full shimmer" />
      <span class="w-1 h-1 bg-greyishBlue/50 rounded-full" />
      <div class="w-14 h-3 bg-semiDarkBlue rounded-full shimmer" />
      <span class="w-1 h-1 bg-greyishBlue/50 rounded-full" />
      <div class="w-8 h-3 bg-semiDarkBlue rounded-full shimmer" />
    </div>

    <!-- Title placeholder -->
    <div class="w-3/4 h-5 bg-semiDarkBlue rounded-md shimmer mt-0.5" />
  </div>
</template>
