<script setup lang="ts">
import { ref, watch } from 'vue'
import { customersServices } from '../../services/customersServices'
import type { Customer } from '../../types/Customer'

const props = defineProps<{
  CustomerID: string
}>()

const emit = defineEmits<{
  edit: []
}>()

const customer = ref<Customer | null>(null)
const error = ref('')

async function loadCustomer(id: string) {
  customer.value = null
  error.value = ''

  try {
    customer.value = await customersServices.getByID(id)
  } catch (err) {
    error.value = 'Failed to load customer details.'
    console.error(err)
  }
}

watch(() => props.CustomerID, loadCustomer, { immediate: true })
</script>

<template>
  <section>
    <h2>Customer details</h2>
    <p v-if="error">{{ error }}</p>
    <div v-else-if="customer">
      <p>First name: {{ customer.FirstName }}</p>
      <p>Last name: {{ customer.LastName }}</p>
      <p>Display name: {{ customer.DisplayName }}</p>
      <p>Email: {{ customer.Email }}</p>
      <button id="editCustomer" type="button" @click="emit('edit')">Edit</button>
    </div>
  </section>
</template>
