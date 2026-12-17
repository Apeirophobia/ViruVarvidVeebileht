import type { Order, OrderInput, OrderSummary } from '../types/OrderSummary'

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, options)

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
    }
    if (response.status === 201 || response.status === 204) {
        return undefined as T
    }
    return response.json() as Promise<T>
}

export const ordersServices = {
    getAll(): Promise<OrderSummary[]> {
        return request<OrderSummary[]>('/orders')
    },
    getByID(id: string): Promise<Order> {
        return request<Order>(`/orders/${encodeURIComponent(id)}`)
    },
    create(order: OrderInput): Promise<void> {
        return request<void>('/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        })
    },
    update(id: string, order: OrderInput): Promise<void> {
        return request<void>(`/orders/${encodeURIComponent(id)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        })
    },
    delete(id: string): Promise<void> {
        return request<void>(`/orders/${encodeURIComponent(id)}`, {
            method: 'DELETE'
        })
    }
}