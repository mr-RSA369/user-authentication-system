<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
    <div class="w-full max-w-md">
      <!-- Logo/Brand -->
      <div class="text-center mb-4">
        <div class="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-2xl mb-4">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
          </svg>
        </div>
        <p class="text-2xl font-bold text-gray-900">Create Account</p>
        <p class="text-gray-500 text-sm mt-1">Join our community today</p>
      </div>

      <!-- Register Form -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form @submit.prevent="register" class="space-y-4">
          <div>
            <label for="name" class="block text-sm text-left font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              v-model="form.name"
              placeholder="John Doe"
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              :class="{ 'border-red-500 focus:ring-red-500': errors.name?.[0] }"
            />
            <p v-if="errors.name?.[0]" class="text-red-500 text-left text-sm mt-1">
              {{ errors.name[0] }}
            </p>
          </div>

          <div>
            <label for="email" class="block text-sm text-left font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              v-model="form.email"
              placeholder="john@example.com"
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              :class="{ 'border-red-500 focus:ring-red-500': errors.email?.[0] }"
            />
            <p v-if="errors.email?.[0]" class="text-red-500 text-left text-sm mt-1">
              {{ errors.email[0] }}
            </p>
          </div>

          <div>
            <label for="password" class="block text-sm text-left font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              v-model="form.password"
              placeholder="••••••••"
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              :class="{ 'border-red-500 focus:ring-red-500': errors.password?.[0] }"
            />
            <p v-if="errors.password?.[0]" class="text-red-500 text-left text-sm mt-1">
              {{ errors.password[0] }}
            </p>
          </div>

          <div>
            <label for="password_confirmation" class="block text-sm text-left font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              id="password_confirmation"
              type="password"
              v-model="form.password_confirmation"
              placeholder="••••••••"
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              :class="{ 'border-red-500 focus:ring-red-500': errors.password_confirmation?.[0] }"
            />
            <p v-if="errors.password_confirmation?.[0]" class="text-red-500 text-left text-sm mt-1">
              {{ errors.password_confirmation[0] }}
            </p>
          </div>

          <p v-if="message" class="text-red-500 text-sm text-left bg-red-50 px-4 py-2 rounded-lg">
            {{ message }}
          </p>

          <button
            type="submit"
            :disabled="loading"
            class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="!loading">Create Account</span>
            <span v-else class="flex items-center justify-center">
              <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating account...
            </span>
          </button>
        </form>

        <p class="text-center mt-6 text-sm text-gray-600">
          Already have an account?
          <RouterLink to="/login" class="text-blue-600 hover:text-blue-700 font-medium hover:underline">
            Sign in
          </RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";

const router = useRouter();
const loading = ref(false);
const message = ref("");
const errors = ref({});

const form = reactive({
  name: "",
  email: "",
  password: "",
  password_confirmation: "",
});

const register = async () => {
  loading.value = true;
  errors.value = {};
  message.value = "";

  try {
    await api.post("/register", form);
    router.push("/login");
  } catch (error) {
    if (error.response?.status === 422) {
      errors.value = error.response.data.errors;
    } else {
      message.value = error.response?.data?.message || "Registration failed. Please try again.";
    }
  } finally {
    loading.value = false;
  }
};
</script>