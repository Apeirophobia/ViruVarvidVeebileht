<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ordersServices } from '../../services/ordersServices.ts'
import type { OrderSummary } from '../../types/OrderSummary'

const orders = ref<OrderSummary[]>([])
const loading = ref(false)
const error = ref("")
const emit = defineEmits<{
    select: [OrderID: string]
}>()

async function loadOrders(){
    loading.value = true
    error.value = ""
    try {
        orders.value = await ordersServices.getAll()
    } catch (err) {
        error.value = "Failed to load orders."
        console.log(err)
    } finally {
        loading.value = false
    }
}

onMounted(loadOrders)
</script>

<template>
    <section>
        <h2>Orders</h2>
        <button @click="loadOrders">Refresh</button>
        <p v-if="loading">Loading Orders...</p>
        <p v-else-if="error">{{ error }}</p>
        <p v-else-if="orders.length === 0">No orders have been found</p>
        <ul v-else>
            <li v-for="order in orders" :key="order.OrderID">
                <button :id="'details-' + order.OrderID" @click="emit('select', order.OrderID)">{{ order.Description }}</button>
                ({{ order.Status }})
            </li>
        </ul>
    </section>
</template>