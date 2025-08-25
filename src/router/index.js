import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NotFound from '@/views/NotFound.vue'
import StoreLayout from '@/layouts/StoreLayout.vue'
import TopsView from '@/views/TopsView.vue'
import BottomsView from '@/views/BottomsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/store',
      name: 'store',
      component: () => import('../layouts/StoreLayout.vue'),
      children: [
        { path: 'tops', component: () => import('../views/TopsView.vue') },
        { path: 'bottoms', component: () => import('../views/BottomsView.vue') },
        { path: 'accessories', component: () => import('../views/AccessoriesView.vue') }
      ],
      beforeEnter: (to, from, next) => {
        {
          if (to.path === '/store') {
            next('/store/tops')
            return
          }
          next()
        }
      }
    },
    {
      path: "/:pathMatch(.*)*",
      component: () => import('../views/NotFound.vue')
    }
  ],
})

export default router
