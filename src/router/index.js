import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../views/Layout/index.vue'

const routes = [
  {
    path: '/',
    name: 'Root',
    component: Layout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/Home.vue'),
        meta: {
          title: '首頁',
          // icon: 'home'
        }
      },
      {
        path: 'about',
        name: 'About',
        component: () => import('@/views/About.vue'),
        meta: {
          title: '關於我',
          // icon: 'about'
        }
      },
      {
        path: 'projects',
        name: 'projects',
        component: () => import('@/views/Projects'),
        meta: {
          title: '專案列表',
          // icon: 'about'
        }
      },
      {
        path: 'projects/detail/:id',
        name: 'projectDetail',
        component: () => import('@/views/Projects/Detail'),
        meta: {
          title: '專案詳情',
        }
      },
      {
        path: 'experience',
        name: 'experience',
        component: () => import('@/views/Experience'),
        meta: {
          title: '工作經歷',
          // icon: 'about'
        }
      },
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_BASE),
  routes,
})

export default router