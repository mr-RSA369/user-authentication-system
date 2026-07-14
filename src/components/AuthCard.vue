<template>
  <div class="w-full bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/20 transition-all duration-300 hover:shadow-3xl">
    <slot />
  </div>
</template>

<style scoped>
.shadow-3xl {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}
</style>