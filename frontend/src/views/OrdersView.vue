<script setup lang="ts">
import { ref } from 'vue'
import OrdersList from '../components/orders/OrdersList.vue'
import OrderDetails from '../components/orders/OrdersDetails.vue'
import OrderForm from '../components/orders/OrdersForm.vue'
import { ordersServices } from '../services/ordersServices.ts'

const selectedOrderId = ref<string | null>(null)
const editing = ref(false)
const listVersion = ref(0)
const detailsVersion = ref(0)
const error = ref('')

function selectOrder(OrderID: string) {
  selectedOrderId.value = OrderID
  editing.value = false
}

function createOrder() {
  selectedOrderId.value = null
  editing.value = true
}

function orderSaved() {
  editing.value = false
  listVersion.value++
  detailsVersion.value++
}

async function deleteOrder() {
  if (!selectedOrderId.value || !confirm('Delete this order?')) return

  error.value = ''

  try {
    await ordersServices.delete(selectedOrderId.value)
    selectedOrderId.value = null
    editing.value = false
    listVersion.value++
  } catch (err) {
    error.value = 'Cannot delete this order'
    console.error(err)
  }
}
</script>

<template>
  <main>
    <h1>Orders</h1>

    <button id="createOrder" @click="createOrder">Add order</button>
    <p v-if="error">{{ error }}</p>

    <OrdersList :key="listVersion" @select="selectOrder" />

    <section v-if="selectedOrderId && !editing">
      <OrderDetails
        :key="`${selectedOrderId}-${detailsVersion}`"
        :OrderID="selectedOrderId"
      />
      <button id="editOrder" @click="editing = true">Edit</button>
      <button id="deleteOrder" @click="deleteOrder">Delete</button>
      <button id="CloseOrder" @click="selectedOrderId = null">Close</button>
    </section>

    <section v-if="editing">
      <button id="cancelEdit" @click="editing = false">Cancel</button>
      <OrderForm :OrderID="selectedOrderId" @saved="orderSaved" />
    </section>
  </main>
</template>