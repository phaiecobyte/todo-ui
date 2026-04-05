import { defineStore } from 'pinia'
import todoApi from '@/api/todoApi'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    items: [],
    loading: false
  }),

  actions: {
    async fetchTodos() {
      this.loading = true
      try {
        const res = await todoApi.getTodos()
        const data = res.data?.data
        this.items = data?.content || data || []
      } finally {
        this.loading = false
      }
    },

    async createTodo(payload) {
      await todoApi.createTodo(payload)
      await this.fetchTodos()
    },

    async updateTodo(id, payload) {
      await todoApi.updateTodo(id, payload)
      await this.fetchTodos()
    },

    async deleteTodo(id) {
      await todoApi.deleteTodo(id)
      await this.fetchTodos()
    },

    async changeStatus(id, status) {
      await todoApi.changeStatus(id, { status })
      await this.fetchTodos()
    }
  }
})