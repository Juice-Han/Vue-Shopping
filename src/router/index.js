import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      redirect: "/store",
    },
    {
      path: "/store",
      name: "store",
      component: () => import("../layouts/StoreLayout.vue"),
      children: [
        { path: "tops", component: () => import("../views/TopsView.vue") },
        {
          path: "bottoms",
          component: () => import("../views/BottomsView.vue"),
        },
        {
          path: "accessories",
          component: () => import("../views/AccessoriesView.vue"),
        },
      ],
      beforeEnter: (to, from, next) => {
        {
          if (to.path === "/store") {
            next("/store/tops");
            return;
          }
          next();
        }
      },
    },
    {
      path: "/:pathMatch(.*)*",
      component: () => import("../views/NotFound.vue"),
    },
  ],
});

export default router;
