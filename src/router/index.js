import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Dashboard from "../views/Dashboard.vue";
import { isAuthenticated } from "../utils/auth";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/login",
    },
    {
      path: "/login",
      component: Login,
    },
    {
      path: "/register",
      component: Register,
    },
    {
      path: "/dashboard",
      component: Dashboard,
      meta: {
        requiresAuth: true,
      },
    },
  ],
});

router.beforeEach((to) => {
  const authenticated = isAuthenticated();

  // Protect dashboard
  if (to.meta.requiresAuth && !authenticated) {
    return "/login";
  }

  // Prevent logged-in users from opening login/register
  if ((to.path === "/login" || to.path === "/register") && authenticated) {
    return "/dashboard";
  }

  // Allow navigation
  return true;
});

export default router;