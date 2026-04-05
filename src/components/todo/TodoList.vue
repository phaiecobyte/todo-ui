<template>
  <v-card rounded="xl">
    <v-card-title class="d-flex justify-space-between align-center">
      <span class="text-h6">Todo List</span>
    </v-card-title>

    <v-data-table-server
      :headers="headers"
      :items="items"
      :items-length="totalItems"
      :loading="loading"
      :items-per-page="size"
      :page="page"
      class="elevation-0"
      @update:page="(value) => emit('update:page', value)"
    >
      <template #item.status="{ item }">
        <v-chip :color="getStatusColor(item.status)" size="small" variant="flat">
          {{ item.status }}
        </v-chip>
      </template>

      <template #item.priority="{ item }">
        <v-chip :color="getPriorityColor(item.priority)" size="small" variant="tonal">
          {{ item.priority }}
        </v-chip>
      </template>

      <template #item.dueDate="{ item }">
        {{ formatDate(item.dueDate) }}
      </template>

      <template #item.actions="{ item }">
        <div class="d-flex ga-2">
          <v-menu>
            <template #activator="{ props }">
              <v-btn icon="mdi-sync" size="small" variant="text" v-bind="props" />
            </template>
            <v-list>
              <v-list-item @click="emit('change-status', item, 'TODO')">
                <v-list-item-title>TODO</v-list-item-title>
              </v-list-item>
              <v-list-item @click="emit('change-status', item, 'IN_PROGRESS')">
                <v-list-item-title>IN PROGRESS</v-list-item-title>
              </v-list-item>
              <v-list-item @click="emit('change-status', item, 'DONE')">
                <v-list-item-title>DONE</v-list-item-title>
              </v-list-item>
              <v-list-item @click="emit('change-status', item, 'CANCELLED')">
                <v-list-item-title>CANCELLED</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>

          <v-btn
            icon="mdi-pencil"
            size="small"
            variant="text"
            color="primary"
            @click="emit('edit', item)"
          />

          <v-btn
            icon="mdi-delete"
            size="small"
            variant="text"
            color="error"
            @click="emit('delete', item)"
          />
        </div>
      </template>
    </v-data-table-server>
  </v-card>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => []
  },
  loading: Boolean,
  page: Number,
  size: Number,
  totalItems: Number
})

const emit = defineEmits(['edit', 'delete', 'change-status', 'update:page'])

const headers = [
  { title: 'Title', key: 'title' },
  { title: 'Description', key: 'description' },
  { title: 'Status', key: 'status' },
  { title: 'Priority', key: 'priority' },
  { title: 'Due Date', key: 'dueDate' },
  { title: 'Actions', key: 'actions', sortable: false }
]

function getStatusColor(status) {
  switch (status) {
    case 'TODO':
      return 'grey'
    case 'IN_PROGRESS':
      return 'warning'
    case 'DONE':
      return 'success'
    case 'CANCELLED':
      return 'error'
    default:
      return 'default'
  }
}

function getPriorityColor(priority) {
  switch (priority) {
    case 'LOW':
      return 'info'
    case 'MEDIUM':
      return 'primary'
    case 'HIGH':
      return 'warning'
    case 'URGENT':
      return 'error'
    default:
      return 'default'
  }
}

function formatDate(value) {
  if (!value) return '-'
  return new Date(value).toLocaleString()
}
</script>