<script setup lang="ts">
  import { ref, watch } from 'vue'

  const props = defineProps<{
    modelValue: string
    placeholder?: string
  }>()

  const emit = defineEmits<{
    (e: 'update:modelValue', val: string): void
  }>()

  const searchVal = ref(props.modelValue)

  watch(
    () => props.modelValue,
    (newVal) => {
      searchVal.value = newVal
    },
  )

  const handleInput = () => {
    emit('update:modelValue', searchVal.value)
  }
</script>

<template>
  <div class="flex items-center gap-4 py-4 md:py-6 w-full">
    <!-- Search Icon -->
    <svg
      class="w-6 h-6 shrink-0 text-pureWhite"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M19.08 17.2L23.6133 21.72C23.8657 21.9704 24.0077 22.3111 24.0077 22.6667C24.0077 23.0222 23.8657 23.363 23.6133 23.6133C23.363 23.8657 23.0222 24.0077 22.6667 24.0077C22.3111 24.0077 21.9704 23.8657 21.72 23.6133L17.2 19.08C15.3366 20.5426 13.0355 21.3363 10.6667 21.3333C4.77563 21.3333 0 16.5577 0 10.6667C0 4.77563 4.77563 0 10.6667 0C16.5577 0 21.3333 4.77563 21.3333 10.6667C21.3363 13.0355 20.5426 15.3366 19.08 17.2ZM10.6667 2.66667C6.24839 2.66667 2.66667 6.24839 2.66667 10.6667C2.66667 15.0849 6.24839 18.6667 10.6667 18.6667C15.0849 18.6667 18.6667 15.0849 18.6667 10.6667C18.6667 6.24839 15.0849 2.66667 10.6667 2.66667Z"
        fill="currentColor"
      />
    </svg>

    <!-- Search Input -->
    <input
      v-model="searchVal"
      type="text"
      :placeholder="props.placeholder || 'Search for movies or TV series'"
      class="flex-1 bg-transparent border-none outline-none text-pureWhite font-light text-base md:text-2xl placeholder:text-pureWhite/50 focus:border-b focus:border-greyishBlue/50 pb-1"
      @input="handleInput"
    />
  </div>
</template>
