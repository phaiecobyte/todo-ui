<template>
  <v-row>
    <v-col cols="12" sm="6" md="3">
      <v-card rounded="lg" elevation="1" class="pa-4 stat-card">
        <div class="d-flex align-center justify-space-between">
          <div>
            <div class="text-caption text-medium-emphasis">Total Todos</div>
            <div class="text-h4 font-weight-bold mt-2">{{ total }}</div>
          </div>
          <v-avatar size="44" color="primary" variant="tonal">
            <v-icon>mdi-format-list-checks</v-icon>
          </v-avatar>
        </div>
      </v-card>
    </v-col>

    <v-col cols="12" sm="6" md="3">
      <v-card rounded="lg" elevation="1" class="pa-4 stat-card" color="success" variant="tonal">
        <div class="d-flex align-center justify-space-between">
          <div>
            <div class="text-caption">Done</div>
            <div class="text-h4 font-weight-bold mt-2">{{ done }}</div>
          </div>
          <v-avatar size="44" color="success">
            <v-icon>mdi-check-circle-outline</v-icon>
          </v-avatar>
        </div>
      </v-card>
    </v-col>

    <v-col cols="12" sm="6" md="3">
      <v-card rounded="lg" elevation="1" class="pa-4 stat-card" color="warning" variant="tonal">
        <div class="d-flex align-center justify-space-between">
          <div>
            <div class="text-caption">In Progress</div>
            <div class="text-h4 font-weight-bold mt-2">{{ inProgress }}</div>
          </div>
          <v-avatar size="44" color="warning">
            <v-icon>mdi-progress-clock</v-icon>
          </v-avatar>
        </div>
      </v-card>
    </v-col>

    <v-col cols="12" sm="6" md="3">
      <v-card rounded="lg" elevation="1" class="pa-4 stat-card" color="error" variant="tonal">
        <div class="d-flex align-center justify-space-between">
          <div>
            <div class="text-caption">Cancelled</div>
            <div class="text-h4 font-weight-bold mt-2">{{ cancelled }}</div>
          </div>
          <v-avatar size="44" color="error">
            <v-icon>mdi-close-circle-outline</v-icon>
          </v-avatar>
        </div>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

const total = computed(() => props.items.length)
const done = computed(() => props.items.filter((i) => i.status === 'DONE').length)
const inProgress = computed(() => props.items.filter((i) => i.status === 'IN_PROGRESS').length)
const cancelled = computed(() => props.items.filter((i) => i.status === 'CANCELLED').length)
</script>

<style scoped>
.stat-card {
  min-height: 112px;
}
</style>