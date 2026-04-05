<template>
  <v-card rounded="lg" elevation="1">
    <v-card-text class="py-4">
      <v-row dense align="center">
        <v-col cols="12" md="4">
          <v-text-field
            v-model="localSearch"
            label="Search todo"
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            density="comfortable"
            hide-details
            clearable
          />
        </v-col>

        <v-col cols="12" md="2">
          <v-select
            v-model="localStatus"
            :items="statusOptions"
            label="Status"
            variant="outlined"
            density="comfortable"
            hide-details
            clearable
          />
        </v-col>

        <v-col cols="12" md="2">
          <v-select
            v-model="localPriority"
            :items="priorityOptions"
            label="Priority"
            variant="outlined"
            density="comfortable"
            hide-details
            clearable
          />
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="localPortfolioId"
            label="Portfolio ID"
            variant="outlined"
            density="comfortable"
            hide-details
            clearable
          />
        </v-col>

        <v-col cols="12" md="2">
          <div class="d-flex ga-2">
            <v-btn color="primary" class="flex-grow-1" @click="emit('search')">
              Search
            </v-btn>
            <v-btn variant="outlined" class="flex-grow-1" @click="reset">
              Reset
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  search: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    default: null
  },
  priority: {
    type: String,
    default: null
  },
  portfolioId: {
    type: [String, Number],
    default: null
  }
})

const emit = defineEmits([
  'update:search',
  'update:status',
  'update:priority',
  'update:portfolioId',
  'search',
  'reset'
])

const localSearch = ref(props.search)
const localStatus = ref(props.status)
const localPriority = ref(props.priority)
const localPortfolioId = ref(props.portfolioId)

const statusOptions = ['TODO', 'IN_PROGRESS', 'DONE', 'CANCELLED']
const priorityOptions = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']

watch(localSearch, (value) => emit('update:search', value))
watch(localStatus, (value) => emit('update:status', value))
watch(localPriority, (value) => emit('update:priority', value))
watch(localPortfolioId, (value) => emit('update:portfolioId', value))

watch(
  () => props.search,
  (value) => {
    localSearch.value = value
  }
)

watch(
  () => props.status,
  (value) => {
    localStatus.value = value
  }
)

watch(
  () => props.priority,
  (value) => {
    localPriority.value = value
  }
)

watch(
  () => props.portfolioId,
  (value) => {
    localPortfolioId.value = value
  }
)

function reset() {
  localSearch.value = ''
  localStatus.value = null
  localPriority.value = null
  localPortfolioId.value = null
  emit('reset')
}
</script>