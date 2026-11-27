import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue')
    },
    {
      path: '/image-trail',
      name: 'image-trail',
      component: () => import('@/views/ImageTrailView.vue')
    },
    {
      path: '/grid-trail',
      name: 'grid-trail',
      component: () => import('@/views/GridTrailView.vue')
    },
    {
      path: '/documentation',
      name: 'documentation',
      component: () => import('@/views/DocumentationView.vue')
    },
    {
      path: '/creatif',
      name: 'creatif',
      component: () => import('@/views/CreatifView.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
