<script setup lang="ts">
  import { useAuthModal } from '~/composables/useAuthModal'
  import { navigateTo } from '#imports'

  const { isOpen, closeAuthModal } = useAuthModal()

  const handleAction = (path: string) => {
    closeAuthModal()
    navigateTo(path)
  }
</script>

<template>
  <Transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      @click.self="closeAuthModal"
    >
      <div
        class="w-full max-w-md bg-cardBg border border-appBorder rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-2xl relative select-none"
        @click.stop
      >
        <!-- Close button top-right -->
        <button
          class="absolute top-4 right-4 text-textSecondary hover:text-textPrimary transition-colors duration-200"
          type="button"
          @click="closeAuthModal"
        >
          <svg
            class="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Icon warning -->
        <div class="flex flex-col items-center text-center gap-4">
          <div
            class="w-16 h-16 rounded-full bg-brand/10 flex items-center justify-center text-brand"
          >
            <svg
              class="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          <h3 class="text-textPrimary text-xl md:text-2xl font-light tracking-wide">
            Authentication Required
          </h3>

          <p class="text-textSecondary text-sm md:text-base font-light leading-relaxed">
            You need to be logged in to bookmark movies or TV series. Sign in to your account or
            create a new one to save your favorites.
          </p>
        </div>

        <!-- Buttons group -->
        <div class="flex flex-col sm:flex-row gap-3 mt-2">
          <button
            class="flex-1 py-3 bg-brand hover:bg-brandHover text-textPrimary text-sm font-medium rounded-lg transition-all duration-200"
            type="button"
            @click="handleAction('/login')"
          >
            Log In
          </button>
          <button
            class="flex-1 py-3 bg-semi-dark-blue hover:bg-greyish-blue/20 text-textPrimary text-sm font-medium border border-appBorder rounded-lg transition-all duration-200"
            type="button"
            @click="handleAction('/register')"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.25s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
</style>
