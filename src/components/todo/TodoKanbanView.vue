<template>
  <v-row>
    <v-col v-for="column in columns" :key="column.key" cols="12" md="3">
      <v-card rounded="xl" elevation="2" class="h-100">
        <v-card-title class="d-flex justify-space-between align-center">
          <span>{{ column.label }}</span>
          <v-chip size="small" :color="column.color" variant="tonal">
            {{ getItemsByStatus(column.key).length }}
          </v-chip>
        </v-card-title>

        <v-divider />

        <v-card-text class="bg-grey-lighten-5" style="min-height: 520px;">
          <v-card
            v-for="item in getItemsByStatus(column.key)"
            :key="item.id"
            rounded="lg"
            class="mb-3"
            elevation="1"
          >
            <v-card-text>
              <div class="d-flex justify-space-between align-start mb-2">
                <div class="font-weight-bold">{{ item.title }}</div>
                <v-menu>
                  <template #activator="{ props }">
                    <v-btn icon="mdi-dots-vertical" size="x-small" variant="text" v-bind="props" />
                  </template>
                  <v-list>
                    <v-list-item @click="emit('edit', item)">
                      <v-list-item-title>Edit</v-list-item-title>
                    </v-list-item>
                    <v-list-item @click="emit('delete', item)">
                      <v-list-item-title>Delete</v-list-item-title>
                    </v-list-item>
                    <v-divider />
                    <v-list-item @click="emit('change-status', item, 'TODO')">
                      <v-list-item-title>Move to TODO</v-list-item-title>
                    </v-list-item>
                    <v-list-item @click="emit('change-status', item, 'IN_PROGRESS')">
                      <v-list-item-title>Move to IN_PROGRESS</v-list-item-title>
                    </v-list-item>
                    <v-list-item @click="emit('change-status', item, 'DONE')">
                      <v-list-item-title>Move to DONE</v-list-item-title>
                    </v-list-item>
                    <v-list-item @click="emit('change-status', item, 'CANCELLED')">
                      <v-list-item-title>Move to CANCELLED</v-list-item-title>
                    </v-list-item>
                  </v-list>
                </v-menu>
              </div>

              <div class="text-body-2 text-medium-emphasis mb-3">
                {{ item.description || 'No description' }}
              </div>

              <div class="d-flex justify-space-between align-center mb-2">
                <v-chip size="small" :color="getPriorityColor(item.priority)" variant="tonal">
                  {{ item.priority || 'MEDIUM' }}
                </v-chip>

                <span class="text-caption text-medium-emphasis">
                  {{ formatDate(item.dueDate) }}
                </span>
              </div>

              <v-progress-linear
                :model-value="item.progressPercent || 0"
                height="8"
                rounded
                color="primary"
              />
            </v-card-text>
          </v-card>

          <div v-if="getItemsByStatus(column.key).length === 0" class="text-center py-10 text-medium-emphasis">
            No tasks
          </div>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['edit', 'delete', 'change-status'])

const columns = [
  { key: 'TODO', label: 'TODO', color: 'grey' },
  { key: 'IN_PROGRESS', label: 'IN PROGRESS', color: 'warning' },
  { key: 'DONE', label: 'DONE', color: 'success' },
  { key: 'CANCELLED', label: 'CANCELLED', color: 'error' }
]

function getItemsByStatus(status) {
  return props.items.filter((item) => item.status === status)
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
  if (!value) return 'No due date'
  return new Date(value).toLocaleDateString()
}
</script>