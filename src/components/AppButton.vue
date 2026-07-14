<template>
  <button
    type="submit"
    :disabled="loading || disabled"
    class="w-full py-3.5 px-4 rounded-xl font-semibold text-white transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden"
    :class="[
      variant === 'primary' 
        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/25' 
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
      (loading || disabled) ? 'opacity-70 cursor-not-allowed hover:scale-100' : ''
    ]"
  >
    <!-- Shimmer effect -->
    <div 
      v-if="!loading && !disabled"
      class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
    ></div>
    
    <span class="relative flex items-center justify-center space-x-2">
      <svg 
        v-if="loading" 
        class="animate-spin h-5 w-5 text-white" 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24"
      >
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>
        <slot v-if="!loading" />
        <span v-else>{{ loadingText || 'Processing...' }}</span>
      </span>
    </span>
  </button>
</template>

<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  variant: {
    type: String,
    default: 'primary'
  },
  loadingText: {
    type: String,
    default: 'Processing...'
  }
});
</script>