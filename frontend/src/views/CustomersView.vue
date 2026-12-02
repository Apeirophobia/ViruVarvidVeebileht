<script setup lang="ts">
import { ref } from 'vue'
import CustomersDetails from '../components/customers/CustomersDetails.vue'
import CustomersList from '../components/customers/CustomersList.vue'

const selectedCustomerId = ref<string | null>(null)

function selectCustomer(id: string) {
  selectedCustomerId.value = id
}
</script>

<template>
  <main>
    <h1>Customers</h1>
    <CustomersList @select="selectCustomer" />
    <CustomersDetails v-if="selectedCustomerId" :CustomerID="selectedCustomerId" />
  </main>
</template>
