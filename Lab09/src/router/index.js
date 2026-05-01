import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', redirect: '/page'},
    {path: '/page', component: () => import('../components/page.vue')},
  ],
})

export default router
