<template>
  <v-dialog :model-value="modelValue" max-width="760" @update:model-value="emit('update:modelValue', $event)">
    <v-card rounded="xl">
      <v-card-title class="text-h6">
        {{ isEdit ? 'Edit Todo' : 'Create Todo' }}
      </v-card-title>

      <v-card-text>
        <v-form ref="formRef">
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="form.title"
                label="Title"
                variant="outlined"
                :rules="[rules.required]"
              />
            </v-col>

            <v-col cols="12">
              <v-textarea
                v-model="form.description"
                label="Description"
                variant="outlined"
                rows="3"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-select
                v-model="form.priority"
                :items="priorityOptions"
                label="Priority"
                variant="outlined"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-select
                v-model="form.status"
                :items="statusOptions"
                label="Status"
                variant="outlined"
                :disabled="!isEdit"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.dueDate"
                label="Start Date"
                type="datetime-local"
                variant="outlined"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.dueDate"
                label="Due Date"
                type="datetime-local"
                variant="outlined"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="form.progressPercent"
                label="Progress Percent"
                type="number"
                variant="outlined"
                min="0"
                max="100"
              />
            </v-col>

            <v-col cols="12" md="6" class="d-flex align-center">
              <v-switch
                v-model="form.pinned"
                label="Pinned"
                color="primary"
                hide-details
              />
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-6 pb-4">
        <v-spacer />
        <v-btn variant="text" @click="closeDialog">Cancel</v-btn>
        <v-btn color="primary" @click="submitForm">
          {{ isEdit ? 'Update' : 'Create' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  editedItem: Object,
  isEdit: Boolean
})

const emit = defineEmits(['update:modelValue', 'submit'])

const formRef = ref()

const priorityOptions = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']
const statusOptions = ['TODO', 'IN_PROGRESS', 'DONE', 'CANCELLED']

const defaultForm = () => ({
  title: '',
  description: '',
  priority: 'MEDIUM',
  status: 'TODO',
  dueDate: '',
  progressPercent: 0,
  pinned: false,
  portfolioId: ''
})

const form = reactive(defaultForm())

const rules = {
  required: (v) => !!v || 'This field is required'
}

watch(
  () => props.modelValue,
  (opened) => {
    if (!opened) return

    if (props.isEdit && props.editedItem) {
      Object.assign(form, {
        title: props.editedItem.title || '',
        description: props.editedItem.description || '',
        priority: props.editedItem.priority || 'MEDIUM',
        status: props.editedItem.status || 'TODO',
        dueDate: toInputDateTime(props.editedItem.dueDate),
        progressPercent: props.editedItem.progressPercent ?? 0,
        pinned: props.editedItem.pinned ?? false,
        portfolioId: props.editedItem.portfolioId || ''
      })
    } else {
      Object.assign(form, defaultForm())
    }
  }
)

function toInputDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

async function submitForm() {
  const result = await formRef.value?.validate()
  if (!result?.valid) return

  const payload = {
    title: form.title,
    description: form.description,
    priority: form.priority,
    dueDate: form.dueDate || null,
    progressPercent: form.progressPercent,
    pinned: form.pinned,
    status: form.status
  }

  if (props.isEdit) {
    payload.status = form.status
  }

  emit('submit', payload)
}

function closeDialog() {
  emit('update:modelValue', false)
}
</script>