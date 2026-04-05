<template>
  <v-container fluid class="pa-6 bg-grey-lighten-4">
    <div class="todo-page mx-auto">
      <v-row class="mb-4" align="center" justify="space-between">
        <v-col cols="12" md="6">
          <div class="text-h3 font-weight-bold">Todo Management</div>
          <div class="text-subtitle-1 text-medium-emphasis mt-1">
            Organize tasks, monitor progress, and stay focused
          </div>
        </v-col>

        <v-col cols="12" md="auto" class="d-flex flex-wrap ga-2 justify-start justify-md-end">
          <v-btn
            :variant="viewMode === 'table' ? 'flat' : 'outlined'"
            color="primary"
            prepend-icon="mdi-table"
            @click="viewMode = 'table'"
          >
            Table
          </v-btn>

          <v-btn
            :variant="viewMode === 'kanban' ? 'flat' : 'outlined'"
            color="primary"
            prepend-icon="mdi-view-kanban"
            @click="viewMode = 'kanban'"
          >
            Kanban
          </v-btn>

          <v-btn color="primary" prepend-icon="mdi-plus" @click="openCreateDialog">
            New Todo
          </v-btn>
        </v-col>
      </v-row>

      <todo-stats :items="todoStore.items" class="mb-4" />

      <todo-toolbar
        v-model:search="filters.search"
        v-model:status="filters.status"
        v-model:priority="filters.priority"
        v-model:portfolioId="filters.portfolioId"
        class="mb-4"
        @search="handleSearch"
        @reset="handleReset"
      />

      <todo-table-view
        v-if="viewMode === 'table'"
        :items="filteredItems"
        :loading="todoStore.loading"
        @edit="openEditDialog"
        @delete="openDeleteDialog"
        @change-status="handleChangeStatus"
      />

      <todo-kanban-view
        v-else
        :items="filteredItems"
        @edit="openEditDialog"
        @delete="openDeleteDialog"
        @change-status="handleChangeStatus"
      />

      <todo-form-dialog
        v-model="formDialog"
        :edited-item="editedItem"
        :is-edit="isEdit"
        @submit="handleSubmit"
      />

      <todo-delete-dialog
        v-model="deleteDialog"
        :item="selectedItem"
        @confirm="handleDelete"
      />

      <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="2500">
        {{ snackbar.message }}
      </v-snackbar>
    </div>
  </v-container>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import TodoStats from '@/components/todo/TodoStats.vue'
import TodoToolbar from '@/components/todo/TodoToolbar.vue'
import TodoTableView from '@/components/todo/TodoTableView.vue'
import TodoKanbanView from '@/components/todo/TodoKanbanView.vue'
import TodoFormDialog from '@/components/todo/TodoFormDialog.vue'
import TodoDeleteDialog from '@/components/todo/TodoDeleteDialog.vue'

const todoStore = useTodoStore()

const viewMode = ref('table')
const formDialog = ref(false)
const deleteDialog = ref(false)
const isEdit = ref(false)

const editedItem = ref(null)
const selectedItem = ref(null)

const filters = reactive({
  search: '',
  status: null,
  priority: null,
  portfolioId: null
})

const snackbar = reactive({
  show: false,
  message: '',
  color: 'success'
})

onMounted(async () => {
  await todoStore.fetchTodos()
})

const filteredItems = computed(() => {
  return todoStore.items.filter((item) => {
    const title = item.title?.toLowerCase() || ''
    const description = item.description?.toLowerCase() || ''
    const keyword = filters.search?.toLowerCase() || ''

    const matchSearch =
      !keyword || title.includes(keyword) || description.includes(keyword)

    const matchStatus = !filters.status || item.status === filters.status
    const matchPriority = !filters.priority || item.priority === filters.priority
    const matchPortfolioId =
      !filters.portfolioId || String(item.portfolioId) === String(filters.portfolioId)

    return matchSearch && matchStatus && matchPriority && matchPortfolioId
  })
})

function openCreateDialog() {
  isEdit.value = false
  editedItem.value = null
  formDialog.value = true
}

function openEditDialog(item) {
  isEdit.value = true
  editedItem.value = { ...item }
  formDialog.value = true
}

function openDeleteDialog(item) {
  selectedItem.value = item
  deleteDialog.value = true
}

async function handleSubmit(payload) {
  try {
    if (isEdit.value && editedItem.value?.id) {
      await todoStore.updateTodo(editedItem.value.id, payload)
      showMessage('Todo updated successfully')
    } else {
      await todoStore.createTodo(payload)
      showMessage('Todo created successfully')
    }
    formDialog.value = false
  } catch (error) {
    showMessage('Operation failed', 'error')
  }
}

async function handleDelete() {
  try {
    if (!selectedItem.value?.id) return
    await todoStore.deleteTodo(selectedItem.value.id)
    deleteDialog.value = false
    showMessage('Todo deleted successfully')
  } catch (error) {
    showMessage('Delete failed', 'error')
  }
}

async function handleChangeStatus(item, status) {
  try {
    await todoStore.changeStatus(item.id, status)
    showMessage(`Status changed to ${status}`)
  } catch (error) {
    showMessage('Status update failed', 'error')
  }
}

function handleSearch() {
  // current filtering is client-side via computed filteredItems
}

function handleReset() {
  filters.search = ''
  filters.status = null
  filters.priority = null
  filters.portfolioId = null
}

function showMessage(message, color = 'success') {
  snackbar.message = message
  snackbar.color = color
  snackbar.show = true
}
</script>

<style scoped>
.todo-page {
  max-width: 1400px;
}
</style>