<script setup lang="ts">
import { ref } from 'vue'
import CustomerCreateForm from '../components/customers/CustomerCreateForm.vue'
import CustomersDetails from '../components/customers/CustomersDetails.vue'
import CustomersList from '../components/customers/CustomersList.vue'

const selectedCustomerId = ref<string | null>(null)
const creatingCustomer = ref(false)
const listVersion = ref(0)

function selectCustomer(id: string) {
  selectedCustomerId.value = id
  creatingCustomer.value = false
}

function customerCreated() {
  creatingCustomer.value = false
  selectedCustomerId.value = null
  listVersion.value++
}
</script>

<template>
  <main>
    <h1>Customers</h1>
    <button id="createCustomer" type="button" @click="creatingCustomer = true">
      Create customer
    </button>
    <CustomersList :key="listVersion" @select="selectCustomer" />

    <section v-if="creatingCustomer">
      <button id="cancelCreate" type="button" @click="creatingCustomer = false">Cancel</button>
      <CustomerCreateForm @saved="customerCreated" />
    </section>
    <CustomersDetails v-else-if="selectedCustomerId" :CustomerID="selectedCustomerId" />
  </main>
</template>
