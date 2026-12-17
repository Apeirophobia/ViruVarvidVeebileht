<script setup lang="ts">
import { ref, watch } from 'vue'
import { ordersServices } from '../../services/ordersServices'
import type { Order } from '../../types/OrderSummary'

const props = defineProps<{
    OrderID: string
}>()

const order = ref<Order | null>(null)
const error = ref("")
const loading = ref(false)

async function loadOrder(id: string){
    order.value = null
    loading.value = true
    error.value = ""
    try {
        order.value = await ordersServices.getByID(id)
    } catch (err) {
        error.value = 'Cannot get order.'
        console.error(err)
    } finally {
        loading.value = false
    }
}

watch( () => props.OrderID, loadOrder, { immediate: true })
</script>

<template>
    <section>
        <h2>Order Details</h2>
        <p v-if="loading">Loading order info...</p>
        <p v-else-if="error">{{ error }}</p>
        <div v-else-if="order">
            <h3 id="orderDetailsDescription">Description: {{ order.Description }}</h3>
            <p id="orderDetailsStatus">Status: {{ order.Status }}</p>
            <p id="orderDetailsPrice">Price: {{ order.Price ?? '-' }}</p>
            <p id="orderDetailsDate">Ordered at: {{ new Date(order.OrderedAt).toLocaleString() }}</p>
        </div>
    </section>
</template>