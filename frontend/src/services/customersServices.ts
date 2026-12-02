import type { Customer } from '../types/Customer'

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'

async function request<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json() as Promise<T>
}

export const customersServices = {
  getAll(): Promise<Customer[]> {
    return request<Customer[]>('/customers')
  },
  getByID(id: string): Promise<Customer> {
    return request<Customer>(`/customers/${encodeURIComponent(id)}`)
  }
}
