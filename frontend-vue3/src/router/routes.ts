import type { RouteRecordRaw } from 'vue-router'
import Signin from '../pages/Signin.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'signin',
    component: Signin
  }
]

export default routes
