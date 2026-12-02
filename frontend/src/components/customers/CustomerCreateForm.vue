<script setup lang="ts">
import { ref } from 'vue'
import { customersServices } from '../../services/customersServices'
import type { CustomerCreateInput } from '../../types/Customer'

const emit = defineEmits<{
  saved: []
}>()

const form = ref<CustomerCreateInput>({
  FirstName: '',
  LastName: '',
  DisplayName: '',
  Email: '',
  Password: '',
  PasswordConfirmation: ''
})
const error = ref('')
const saving = ref(false)

async function saveCustomer() {
  error.value = ''
  if (form.value.Password !== form.value.PasswordConfirmation) {
    error.value = 'Passwords do not match.'
    return
  }

  saving.value = true
  try {
    await customersServices.create(form.value)
    emit('saved')
  } catch (err) {
    error.value = 'Creating customer failed.'
    console.error(err)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section>
    <h2>Add customer</h2>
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

      <div>
        <label for="customerPassword">Password</label><br />
        <input id="customerPassword" v-model="form.Password" type="password" required />
      </div>

      <div>
        <label for="customerPasswordConfirmation">Confirm password</label><br />
        <input
          id="customerPasswordConfirmation"
          v-model="form.PasswordConfirmation"
          type="password"
          required
        />
      </div>

      <p v-if="error">{{ error }}</p>
      <button type="submit" :disabled="saving">
        {{ saving ? 'Saving...' : 'Save customer' }}
      </button>
    </form>
  </section>
</template>
