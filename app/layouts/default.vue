<script setup lang="ts">
  import { useAuth } from '#imports'
  const { user, fetchUser, logout } = useAuth()

  onMounted(() => {
    fetchUser()
  })
</script>

<template>
  <div
    class="min-h-screen bg-darkBlue text-pureWhite flex flex-col lg:flex-row p-0 md:p-6 lg:p-8 gap-0 md:gap-6 lg:gap-9"
  >
    <!-- Navigation Sidebar / Topbar -->
    <header
      class="bg-semiDarkBlue md:rounded-2xl p-6 lg:py-8 lg:px-7 flex flex-row lg:flex-col justify-between items-center w-full lg:w-24 lg:min-h-[calc(100vh-64px)] shrink-0 self-start z-30"
    >
      <!-- Logo -->
      <NuxtLink to="/" class="hover:opacity-85 transition-opacity duration-150">
        <svg
          class="w-8 h-6.5 text-red"
          viewBox="0 0 32 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M25.6 0L28.8 6.4H24L20.8 0H17.6L20.8 6.4H16L12.8 0H9.6L12.8 6.4H8L4.8 0H3.2C1.432 0 0.016 1.432 0.016 3.2L0 22.4C0 24.168 1.432 25.6 3.2 25.6H28.8C30.568 25.6 32 24.168 32 22.4V0H25.6Z"
            fill="currentColor"
          />
        </svg>
      </NuxtLink>

      <!-- Navigation Links -->
      <div class="lg:my-auto">
        <NavBar />
      </div>

      <!-- User Profile / Auth Action -->
      <div class="flex items-center gap-4 lg:flex-col lg:gap-6">
        <div v-if="user" class="group relative">
          <!-- Profile Avatar button -->
          <button
            class="w-7 h-7 md:w-10 md:h-10 rounded-full border border-pureWhite overflow-hidden flex items-center justify-center bg-cardBg hover:border-red transition-colors duration-200"
          >
            <svg
              class="w-4 h-4 md:w-5 md:h-5 text-pureWhite group-hover:text-red transition-colors duration-200"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
          <!-- Hover dropdown menu for logout -->
          <div
            class="absolute right-0 lg:left-1/2 lg:-translate-x-1/2 lg:right-auto mt-2 lg:mt-4 w-32 bg-semiDarkBlue border border-appBorder rounded-lg p-1 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
          >
            <button
              class="w-full text-center px-4 py-2.5 text-sm font-light text-pureWhite hover:text-red hover:bg-darkBlue rounded transition-all duration-150"
              @click="logout"
            >
              Logout
            </button>
          </div>
        </div>
        <NuxtLink
          v-else
          to="/login"
          class="text-xs md:text-sm font-medium text-greyishBlue hover:text-pureWhite hover:underline transition-colors duration-200"
        >
          Login
        </NuxtLink>
      </div>
    </header>

    <!-- Main Content Area -->
    <main class="flex-1 flex flex-col min-w-0 p-4 md:p-0 md:mt-2 lg:mt-0">
      <slot />
    </main>

    <!-- Global Auth warning modal for guest users -->
    <AuthModal />
  </div>
</template>
