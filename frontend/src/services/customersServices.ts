import type { Customer, CustomerCreateInput, CustomerUpdateInput } from '../types/Customer'

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, options)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  if (response.status === 201 || response.status === 204 || response.status === 205) {
    return undefined as T
  }
  return response.json() as Promise<T>
}

export const customersServices = {
  getAll(): Promise<Customer[]> {
    return request<Customer[]>('/customers')
  },
  getByID(id: string): Promise<Customer> {
    return request<Customer>(`/customers/${encodeURIComponent(id)}`)
  },
  create(customer: CustomerCreateInput): Promise<void> {
    return request<void>('/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer)
    })
  },
  update(id: string, customer: CustomerUpdateInput): Promise<void> {
    return request<void>(`/customers/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer)
    })
  },
  delete(id: string): Promise<void> {
    return request<void>(`/customers/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    })
  }
}
