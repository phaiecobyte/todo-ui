import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:9999/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
})

export default {
  getTodos(params) {
    return api.get('/todo/list', { params })
  },

  getTodoById(id) {
    return api.get(`/todo/getById?id=${id}`)
  },

  createTodo(payload) {
    return api.post('/todo/create', payload)
  },

  updateTodo(id, payload) {
    return api.put(`/todo/update?id=${id}`, payload)
  },

  changeStatus(id, payload) {
    return api.patch(`/todo/updateStatus?id=${id}&status=${payload.status}`, payload)
  },

  deleteTodo(id) {
    return api.delete(`/todo/delete?id=${id}`)
  }
}