import { createRouter, createWebHistory } from 'vue-router'
import TodoView from '@/views/todo/TodoView.vue'

const routes = [
  { path: '/', redirect: '/todo' },
  { path: '/todo', name: 'todo', component: TodoView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router