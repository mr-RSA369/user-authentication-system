<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8 sm:px-6 lg:px-8">
    <div class="w-full max-w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <!-- Left side - Brand/Illustration -->
      <div class="hidden lg:flex flex-col items-start space-y-6">
        <div class="flex items-center space-x-3">
          <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
            <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
          </div>
          <span class="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AppName</span>
        </div>
        <h2 class="text-4xl font-bold text-gray-900 leading-tight">
          Welcome to<br>
          <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Modern Platform</span>
        </h2>
        <p class="text-lg text-gray-600 max-w-md">
          Your professional space for managing tasks, projects, and team collaboration.
        </p>
        <div class="flex space-x-4">
          <div class="flex items-center space-x-2">
            <div class="w-2 h-2 bg-green-400 rounded-full"></div>
            <span class="text-sm text-gray-600">24/7 Support</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span class="text-sm text-gray-600">Secure</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span class="text-sm text-gray-600">Fast</span>
          </div>
        </div>
      </div>

      <!-- Right side - Auth Card Slot -->
      <div class="w-full flex justify-center">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>

</script>