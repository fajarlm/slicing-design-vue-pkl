import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'about',
    component: () => import('../views/LandingPage.vue')
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('../components/Hero.vue') 
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../components/Hero.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../components/Hero.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
