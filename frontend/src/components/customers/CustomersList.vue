<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { customersServices } from '../../services/customersServices'
import type { Customer } from '../../types/Customer'

const customers = ref<Customer[]>([])
const error = ref('')
const emit = defineEmits<{
  select: [id: string]
}>()

async function loadCustomers() {
  error.value = ''

  try {
    customers.value = await customersServices.getAll()
  } catch (err) {
    error.value = 'Failed to load customers.'
    console.error(err)
  }
}

onMounted(loadCustomers)
</script>

<template>
  <section>
    <h2>Customers</h2>
    <button type="button" @click="loadCustomers">Refresh</button>
    <p v-if="error">{{ error }}</p>
    <p v-else-if="customers.length === 0">No customers have been found.</p>
    <ul v-else>
      <li v-for="customer in customers" :key="customer.CustomerID">
        <button
          :id="'details-' + customer.CustomerID"
          type="button"
          @click="emit('select', customer.CustomerID)"
        >
          {{ customer.DisplayName || `${customer.FirstName} ${customer.LastName}` }}
        </button>
        ({{ customer.CustomerID }})
      </li>
    </ul>
  </section>
</template>
