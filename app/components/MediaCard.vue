<script setup lang="ts">
  const props = withDefaults(
    defineProps<{
      item: {
        id: number
        title?: string
        year?: string
        rating?: string
        category?: string
        poster?: string
        isTrending?: boolean
        isBookmarked: boolean
      }
      isTrendingCard?: boolean
    }>(),
    {
      isTrendingCard: false,
    },
  )

  const emit = defineEmits<{
    (e: 'toggle-bookmark', id: number): void
  }>()

  const handleBookmarkClick = (e: Event) => {
    e.stopPropagation()
    e.preventDefault()
    emit('toggle-bookmark', props.item.id)
  }
</script>

<template>
  <div
    class="group relative flex flex-col gap-2 cursor-pointer"
    :class="[isTrendingCard ? 'w-[280px] md:w-[470px] shrink-0' : 'w-full']"
  >
    <!-- Poster Container -->
    <div
      class="relative overflow-hidden rounded-lg bg-semi-dark-blue"
      :class="[
        isTrendingCard ? 'aspect-[1.98/1] h-[140px] md:h-[230px] w-full' : 'aspect-[1.62/1] w-full',
      ]"
    >
      <img
        :src="props.item.poster"
        :alt="props.item.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      <!-- Play Button Overlay -->
      <div
        class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10"
      >
        <div
          class="flex items-center gap-4 bg-white/20 backdrop-blur px-5 py-2.5 rounded-full hover:bg-white/30 transition-colors duration-200"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 0C6.72 0 0 6.72 0 15C0 23.28 6.72 30 15 30C23.28 30 30 23.28 30 15C30 6.72 23.28 0 15 0ZM12 21V9L21 15L12 21Z"
              fill="white"
            />
          </svg>
          <span class="text-pure-white font-medium text-base tracking-wider">Play</span>
        </div>
      </div>

      <!-- Bookmark Button (absolutely positioned on top) -->
      <div class="absolute top-4 right-4 z-20">
        <BookmarkButton :is-bookmarked="props.item.isBookmarked" @click="handleBookmarkClick" />
      </div>

      <!-- Linear Gradient Overlay & Absolute Text for Trending Cards -->
      <div
        v-if="isTrendingCard"
        class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 md:p-6 flex flex-col justify-end z-10 pointer-events-none"
      >
        <div class="flex items-center gap-2 text-pure-white/75 text-xs md:text-sm font-light">
          <span>{{ props.item.year }}</span>
          <span class="w-1 h-1 bg-pure-white/50 rounded-full" />
          <div class="flex items-center gap-1.5">
            <!-- Film Icon -->
            <svg
              v-if="props.item.category === 'Movie'"
              width="12"
              height="12"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M16.9556 0H3.04444C1.36304 0 0 1.36304 0 3.04444V16.9556C0 18.637 1.36304 20 3.04444 20H16.9556C17.763 20 18.5374 19.6792 19.1083 19.1083C19.6792 18.5374 20 17.763 20 16.9556V3.04444C20 2.23701 19.6792 1.46264 19.1083 0.891697C18.5374 0.320753 17.763 0 16.9556 0ZM4 9H2V7H4V9ZM4 11H2V13H4V11ZM18 9H16V7H18V9ZM18 11H16V13H18V11ZM18 2.74V4H16V2H17.26C17.4563 2 17.6445 2.07796 17.7833 2.21674C17.922 2.35552 18 2.54374 18 2.74ZM4 2H2.74C2.54374 2 2.35552 2.07796 2.21674 2.21674C2.07796 2.35552 2 2.54374 2 2.74V4H4V2ZM2 17.26V16H4V18H2.74C2.54374 18 2.35552 17.922 2.21674 17.7833C2.07796 17.6445 2 17.4563 2 17.26ZM17.26 18C17.6687 18 18 17.6687 18 17.26V16H16V18H17.26Z"
              />
            </svg>
            <!-- TV Icon -->
            <svg v-else width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.08 4.48109H20V20H0V4.48109H4.92L2.22 1.20272L3.78 0.029098L7 3.90883L10.22 0L11.78 1.20272L9.08 4.48109ZM2 6.42095V18.0601H12V6.42095H2ZM17 14.1804H15V12.2405H17V14.1804ZM15 10.3007H17V8.36082H15V10.3007Z"
              />
            </svg>
            <span>{{ props.item.category }}</span>
          </div>
          <span class="w-1 h-1 bg-pure-white/50 rounded-full" />
          <span>{{ props.item.rating }}</span>
        </div>
        <h3 class="text-pure-white font-medium text-base md:text-2xl mt-1 select-none">
          {{ props.item.title }}
        </h3>
      </div>
    </div>

    <!-- Metadata Section for Non-Trending Grid Cards -->
    <div v-if="!isTrendingCard" class="flex flex-col mt-0.5">
      <div
        class="flex items-center gap-1.5 md:gap-2 text-pure-white/50 text-xs md:text-sm font-light"
      >
        <span>{{ props.item.year }}</span>
        <span class="w-1 h-1 bg-pure-white/30 rounded-full" />
        <div class="flex items-center gap-1">
          <!-- Film Icon -->
          <svg
            v-if="props.item.category === 'Movie'"
            width="12"
            height="12"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M16.9556 0H3.04444C1.36304 0 0 1.36304 0 3.04444V16.9556C0 18.637 1.36304 20 3.04444 20H16.9556C17.763 20 18.5374 19.6792 19.1083 19.1083C19.6792 18.5374 20 17.763 20 16.9556V3.04444C20 2.23701 19.6792 1.46264 19.1083 0.891697C18.5374 0.320753 17.763 0 16.9556 0ZM4 9H2V7H4V9ZM4 11H2V13H4V11ZM18 9H16V7H18V9ZM18 11H16V13H18V11ZM18 2.74V4H16V2H17.26C17.4563 2 17.6445 2.07796 17.7833 2.21674C17.922 2.35552 18 2.54374 18 2.74ZM4 2H2.74C2.54374 2 2.35552 2.07796 2.21674 2.21674C2.07796 2.35552 2 2.54374 2 2.74V4H4V2ZM2 17.26V16H4V18H2.74C2.54374 18 2.35552 17.922 2.21674 17.7833C2.07796 17.6445 2 17.4563 2 17.26ZM17.26 18C17.6687 18 18 17.6687 18 17.26V16H16V18H17.26Z"
            />
          </svg>
          <!-- TV Icon -->
          <svg v-else width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M9.08 4.48109H20V20H0V4.48109H4.92L2.22 1.20272L3.78 0.029098L7 3.90883L10.22 0L11.78 1.20272L9.08 4.48109ZM2 6.42095V18.0601H12V6.42095H2ZM17 14.1804H15V12.2405H17V14.1804ZM15 10.3007H17V8.36082H15V10.3007Z"
            />
          </svg>
          <span>{{ props.item.category }}</span>
        </div>
        <span class="w-1 h-1 bg-pure-white/30 rounded-full" />
        <span>{{ props.item.rating }}</span>
      </div>
      <h3
        class="text-pure-white font-medium text-sm md:text-lg mt-0.5 md:mt-1 group-hover:text-red transition-colors duration-200"
      >
        {{ props.item.title }}
      </h3>
    </div>
  </div>
</template>
