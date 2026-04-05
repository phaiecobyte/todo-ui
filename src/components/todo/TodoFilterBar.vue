<template>
  <v-card class="mb-4" rounded="xl">
    <v-card-text>
      <v-row>
        <v-col cols="12" md="4">
          <v-text-field
            v-model="localPortfolioId"
            label="Portfolio ID"
            variant="outlined"
            density="comfortable"
            clearable
          />
        </v-col>

        <v-col cols="12" md="4">
          <v-select
            v-model="localStatus"
            :items="statusOptions"
            label="Status"
            variant="outlined"
            density="comfortable"
            clearable
          />
        </v-col>

        <v-col cols="12" md="4" class="d-flex align-center ga-2">
          <v-btn color="primary" @click="onSearch">Search</v-btn>
          <v-btn variant="outlined" @click="onReset">Reset</v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  status: String,
  portfolioId: String
})

const emit = defineEmits([
  'update:status',
  'update:portfolioId',
  'search',
  'reset'
])

const localStatus = ref(props.status)
const localPortfolioId = ref(props.portfolioId)

const statusOptions = ['TODO', 'IN_PROGRESS', 'DONE', 'CANCELLED']

watch(localStatus, (val) => emit('update:status', val))
watch(localPortfolioId, (val) => emit('update:portfolioId', val))

function onSearch() {
  emit('search')
}

function onReset() {
  localStatus.value = null
  localPortfolioId.value = null
  emit('reset')
}
</script>