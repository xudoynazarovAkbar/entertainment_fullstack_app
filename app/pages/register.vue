<script setup lang="ts">
  import { ref } from 'vue'
  import { useAuth } from '~/composables/useAuth'
  import { definePageMeta, navigateTo } from '#imports'
  import { toast } from 'vue3-toastify'

  definePageMeta({
    layout: false,
  })

  const { register, user } = useAuth()

  // If already logged in, redirect home
  if (user.value) {
    navigateTo('/')
  }

  const name = ref('')
  const email = ref('')
  const password = ref('')
  const repeatPassword = ref('')
  const errorMsg = ref('')
  const formLoading = ref(false)

  const handleRegister = async () => {
    errorMsg.value = ''

    if (!email.value || !password.value || !repeatPassword.value) {
      errorMsg.value = 'All fields are required'
      toast.error('All fields are required')
      return
    }

    if (password.value !== repeatPassword.value) {
      errorMsg.value = 'Passwords do not match'
      toast.error('Passwords do not match')
      return
    }

    formLoading.value = true
    const res = await register(email.value, password.value, name.value)
    formLoading.value = false

    if (res.success) {
      toast.success('Successfully registered account! Redirecting...')
      setTimeout(() => {
        navigateTo('/')
      }, 1000)
    } else {
      errorMsg.value = res.error || 'Failed to register account'
      toast.error(errorMsg.value)
    }
  }
</script>

<template>
  <div class="min-h-screen bg-darkBlue flex flex-col items-center justify-center p-6">
    <!-- Film Logo -->
    <div class="mb-14">
      <svg
        class="w-8 h-6.5 text-red animate-pulse"
        viewBox="0 0 32 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M25.6 0L28.8 6.4H24L20.8 0H17.6L20.8 6.4H16L12.8 0H9.6L12.8 6.4H8L4.8 0H3.2C1.432 0 0.016 1.432 0.016 3.2L0 22.4C0 24.168 1.432 25.6 3.2 25.6H28.8C30.568 25.6 32 24.168 32 22.4V0H25.6Z"
          fill="currentColor"
        />
      </svg>
    </div>

    <!-- Register Box -->
    <div class="w-full max-w-[400px] bg-semiDarkBlue rounded-2xl p-6 md:p-8 flex flex-col gap-6">
      <h1 class="text-pureWhite font-light text-3xl">Sign Up</h1>

      <form class="flex flex-col gap-6" @submit.prevent="handleRegister">
        <!-- Name Input (Optional) -->
        <div class="relative">
          <input
            v-model="name"
            type="text"
            placeholder="Your Name (Optional)"
            class="w-full bg-transparent border-b border-greyishBlue/30 focus:border-pureWhite py-3 px-4 text-pureWhite font-light text-base outline-none transition-colors duration-200 placeholder:text-pureWhite/50"
          />
        </div>

        <!-- Email Input -->
        <div class="relative">
          <input
            v-model="email"
            type="email"
            placeholder="Email address"
            class="w-full bg-transparent border-b border-greyishBlue/30 focus:border-pureWhite py-3 px-4 text-pureWhite font-light text-base outline-none transition-colors duration-200 placeholder:text-pureWhite/50"
            required
          />
        </div>

        <!-- Password Input -->
        <div class="relative">
          <input
            v-model="password"
            type="password"
            placeholder="Password"
            class="w-full bg-transparent border-b border-greyishBlue/30 focus:border-pureWhite py-3 px-4 text-pureWhite font-light text-base outline-none transition-colors duration-200 placeholder:text-pureWhite/50"
            required
          />
        </div>

        <!-- Repeat Password Input -->
        <div class="relative">
          <input
            v-model="repeatPassword"
            type="password"
            placeholder="Repeat Password"
            class="w-full bg-transparent border-b border-greyishBlue/30 focus:border-pureWhite py-3 px-4 text-pureWhite font-light text-base outline-none transition-colors duration-200 placeholder:text-pureWhite/50"
            required
          />
        </div>

        <!-- Error Message -->
        <p v-if="errorMsg" class="text-red text-xs font-light tracking-wide -mt-2">
          {{ errorMsg }}
        </p>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="formLoading"
          class="w-full bg-red hover:bg-pureWhite hover:text-darkBlue transition-all duration-200 text-pureWhite font-light py-3.5 rounded-lg text-center text-base focus:scale-[0.98] disabled:opacity-50"
        >
          {{ formLoading ? 'Creating account...' : 'Create an account' }}
        </button>
      </form>

      <!-- Toggle Flow Link -->
      <p class="text-center text-pureWhite font-light text-sm">
        Already have an account?
        <NuxtLink to="/login" class="text-red pl-2 hover:underline"> Login </NuxtLink>
      </p>

      <!-- Return as Guest option -->
      <div class="border-t border-greyishBlue/10 pt-4 mt-2 text-center">
        <NuxtLink
          to="/"
          class="text-greyishBlue hover:text-pureWhite font-light text-sm tracking-wide transition-colors duration-200"
        >
          ← Continue as Guest
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
