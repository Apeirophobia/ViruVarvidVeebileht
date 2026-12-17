<script setup lang="ts">
import { ref, watch } from 'vue'
import { ordersServices } from '../../services/ordersServices'
import type { Order, OrderInput } from '../../types/OrderSummary'

const props = defineProps<{
  OrderID?: string | null
}>()

const emit = defineEmits<{
  saved: []
}>()

function emptyOrder(): OrderInput {
  return {
    Description: '',
    Status: 'new',
    Price: null
  }
}

const form = ref<OrderInput>(emptyOrder())
const error = ref('')
const saving = ref(false)

async function loadOrder() {
  error.value = ''
  if (!props.OrderID) {
    form.value = emptyOrder()
    return
  }

  try {
    const order: Order = await ordersServices.getByID(props.OrderID)
    form.value = {
      Description: order.Description ?? '',
      Status: order.Status,
      Price: order.Price === null ? null : Number(order.Price),
    }
  } catch (err) {
    error.value = 'Cannot load this order'
    console.error(err)
  }
}

async function saveOrder() {
  saving.value = true
  error.value = ''

  const order: OrderInput = {
    ...form.value,
    Price: typeof form.value.Price === 'number' ? form.value.Price : null
  }

  try {
    if (props.OrderID) {
      await ordersServices.update(props.OrderID, order)
    } else {
      await ordersServices.create(order)
    }

    emit('saved')
  } catch (err) {
    error.value = 'Saving failed'
    console.error(err)
  } finally {
    saving.value = false
  }
}

watch(() => props.OrderID, loadOrder, { immediate: true })
</script>

<template>
  <section>
    <h2>{{ OrderID ? 'Edit Order' : 'Create Order' }}</h2>

    <form @submit.prevent="saveOrder">
      <label for="description">Description</label><br />
      <textarea id="description" v-model="form.Description" required></textarea><br /><br />

      <label for="status">Status</label><br />
      <select id="status" v-model="form.Status">
        <option value="new">new</option>
        <option value="contacted">contacted</option>
        <option value="agreed">agreed</option>
        <option value="done">done</option>
        <option value="cancelled">cancelled</option>
      </select><br /><br />

      <label for="price">Price</label><br />
      <input id="price" v-model.number="form.Price" type="number" min="0" step="0.01" /><br /><br />

      <p v-if="error">{{ error }}</p>

      <button id="saveOrder" type="submit" :disabled="saving">
        {{ saving ? 'Saving Order...' : 'Save Order' }}
      </button>
    </form>
  </section>
</template>