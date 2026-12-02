<script setup lang="ts">
import { ref, watch } from 'vue'
import { customersServices } from '../../services/customersServices'
import type { Customer, CustomerUpdateInput } from '../../types/Customer'

const props = defineProps<{
  CustomerID: string
}>()

const emit = defineEmits<{
  saved: []
}>()

const form = ref<CustomerUpdateInput>({
  FirstName: '',
  LastName: '',
  DisplayName: '',
  Email: ''
})
const error = ref('')
const saving = ref(false)

async function loadCustomer(id: string) {
  error.value = ''

  try {
    const customer: Customer = await customersServices.getByID(id)
    form.value = {
      FirstName: customer.FirstName,
      LastName: customer.LastName,
      DisplayName: customer.DisplayName,
      Email: customer.Email
    }
  } catch (err) {
    error.value = 'Failed to load this customer.'
    console.error(err)
  }
}

async function saveCustomer() {
  error.value = ''
  saving.value = true

  try {
    await customersServices.update(props.CustomerID, form.value)
    emit('saved')
  } catch (err) {
    error.value = 'Updating customer failed.'
    console.error(err)
  } finally {
    saving.value = false
  }
}

watch(() => props.CustomerID, loadCustomer, { immediate: true })
</script>

<template>
  <section>
    <h2>Edit customer</h2>
    <form @submit.prevent="saveCustomer">
      <div>
        <label for="customerFirstName">First name</label><br />
        <input id="customerFirstName" v-model="form.FirstName" required />
      </div>

      <div>
        <label for="customerLastName">Last name</label><br />
        <input id="customerLastName" v-model="form.LastName" required />
      </div>

      <div>
        <label for="customerDisplayName">Display name</label><br />
        <input id="customerDisplayName" v-model="form.DisplayName" required />
      </div>

      <div>
        <label for="customerEmail">Email</label><br />
        <input id="customerEmail" v-model="form.Email" type="email" required />
      </div>

      <p v-if="error">{{ error }}</p>
      <button type="submit" :disabled="saving">
        {{ saving ? 'Saving...' : 'Save changes' }}
      </button>
    </form>
  </section>
</template>
