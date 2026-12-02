<script setup lang="ts">
import { ref } from 'vue'
import CustomerCreateForm from '../components/customers/CustomerCreateForm.vue'
import CustomerEditForm from '../components/customers/CustomerEditForm.vue'
import CustomersDetails from '../components/customers/CustomersDetails.vue'
import CustomersList from '../components/customers/CustomersList.vue'
import { customersServices } from '../services/customersServices'

const selectedCustomerId = ref<string | null>(null)
const creatingCustomer = ref(false)
const editingCustomer = ref(false)
const listVersion = ref(0)
const detailsVersion = ref(0)
const error = ref('')

function selectCustomer(id: string) {
  selectedCustomerId.value = id
  creatingCustomer.value = false
  editingCustomer.value = false
}

function startCreatingCustomer() {
  creatingCustomer.value = true
  editingCustomer.value = false
}

function customerCreated() {
  creatingCustomer.value = false
  editingCustomer.value = false
  selectedCustomerId.value = null
  listVersion.value++
}

function customerUpdated() {
  editingCustomer.value = false
  listVersion.value++
  detailsVersion.value++
}

async function deleteCustomer() {
  if (!selectedCustomerId.value || !confirm('Delete this customer?')) return

  error.value = ''

  try {
    await customersServices.delete(selectedCustomerId.value)
    selectedCustomerId.value = null
    editingCustomer.value = false
    listVersion.value++
  } catch (err) {
    error.value = 'Cannot delete this customer.'
    console.error(err)
  }
}
</script>

<template>
  <main>
    <h1>Customers</h1>
    <button id="createCustomer" type="button" @click="startCreatingCustomer">
      Create customer
    </button>
    <p v-if="error">{{ error }}</p>
    <CustomersList :key="listVersion" @select="selectCustomer" />

    <section v-if="creatingCustomer">
      <button id="cancelCreate" type="button" @click="creatingCustomer = false">Cancel</button>
      <CustomerCreateForm @saved="customerCreated" />
    </section>
    <section v-else-if="selectedCustomerId && editingCustomer">
      <button id="cancelEdit" type="button" @click="editingCustomer = false">Cancel</button>
      <CustomerEditForm :CustomerID="selectedCustomerId" @saved="customerUpdated" />
    </section>
    <CustomersDetails
      v-else-if="selectedCustomerId"
      :key="`${selectedCustomerId}-${detailsVersion}`"
      :CustomerID="selectedCustomerId"
      @edit="editingCustomer = true"
    />
    <button
      v-if="selectedCustomerId && !editingCustomer"
      id="deleteCustomer"
      type="button"
      @click="deleteCustomer"
    >
      Delete
    </button>
  </main>
</template>
