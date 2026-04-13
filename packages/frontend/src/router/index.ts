import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/pages/Home.vue'
import About from '@/components/pages/About.vue'
import Services from '@/components/pages/Services.vue'
import Contacts from '@/components/pages/Contacts.vue'
import Admin from '@/components/pages/Admin.vue'
import Login from '@/components/pages/Login.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/services',
    name: 'Services',
    component: Services
  },
  {
    path: '/contacts',
    name: 'Contacts',
    component: Contacts
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  }
]

import { store } from '../stores'

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const appStore = store()
  
  if (to.path === '/admin' && (!appStore.user || appStore.user.role !== 'admin')) {
    next('/login')
    return
  }
  
  next()
})

export default router
