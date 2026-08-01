import { useState } from '#imports'

export const useAuthModal = () => {
  const isOpen = useState<boolean>('auth-modal-open', () => false)

  const openAuthModal = () => {
    isOpen.value = true
  }

  const closeAuthModal = () => {
    isOpen.value = false
  }

  return {
    isOpen,
    openAuthModal,
    closeAuthModal,
  }
}
