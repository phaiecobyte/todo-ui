<template>
  <v-card rounded="xl" elevation="2">
    <v-card-title class="d-flex justify-space-between align-center">
      <span class="text-h6">Todo List</span>
      <v-chip color="primary" variant="tonal">{{ items.length }} items</v-chip>
    </v-card-title>

    <v-data-table
      :headers="headers"
      :items="items"
      :loading="loading"
      hover
      density="comfortable"
    >
      <template #item.title="{ item }">
        <div class="font-weight-medium">{{ item.title }}</div>
        <div class="text-caption text-medium-emphasis text-truncate" style="max-width: 260px;">
          {{ item.description || '-' }}
        </div>
      </template>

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

      <template #item.progressPercent="{ item }">
        <div class="d-flex align-center ga-2" style="min-width: 140px;">
          <v-progress-linear
            :model-value="item.progressPercent || 0"
            height="8"
            rounded
            color="primary"
          />
          <span class="text-caption">{{ item.progressPercent || 0 }}%</span>
        </div>
      </template>

      <template #item.dueDate="{ item }">
        {{ formatDate(item.dueDate) }}
      </template>

      <template #item.actions="{ item }">
        <div class="d-flex ga-1">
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

          <v-btn icon="mdi-pencil-outline" size="small" variant="text" color="primary" @click="emit('edit', item)" />
          <v-btn icon="mdi-delete-outline" size="small" variant="text" color="error" @click="emit('delete', item)" />
        </div>
      </template>

      <template #no-data>
        <div class="text-center py-10">
          <v-icon size="56" class="mb-2">mdi-clipboard-text-outline</v-icon>
          <div class="text-h6">No todos found</div>
          <div class="text-body-2 text-medium-emphasis">Try creating a new task or adjusting filters.</div>
        </div>
      </template>
    </v-data-table>
  </v-card>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => []
  },
  loading: Boolean
})

const emit = defineEmits(['edit', 'delete', 'change-status'])

const headers = [
  { title: 'Title', key: 'title' },
  { title: 'Status', key: 'status' },
  { title: 'Priority', key: 'priority' },
  { title: 'Progress', key: 'progressPercent' },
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