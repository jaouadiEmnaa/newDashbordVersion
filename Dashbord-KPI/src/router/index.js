import { createRouter, createWebHistory } from 'vue-router'
import Dashbord from '@/views/dashbord/dashbord.vue'
//import Settings from '@/views/settings/settings.vue'
import configure from '@/views/configure/configure.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component:Dashbord
  },
  /*{
    path: '/settings',
    name: 'settings',
    component: Settings
  },*/
  {
    path: '/configure',
    name: 'configure',
    component: configure
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
