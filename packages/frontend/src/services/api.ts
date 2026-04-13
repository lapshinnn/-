import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const getProducts = async () => {
  try {
    const response = await api.get('/api/products')
    return response.data
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export const getCategories = async () => {
  try {
    const response = await api.get('/api/categories')
    return response.data
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}

export const login = async (email: string, password: string) => {
  try {
    const response = await api.post('/api/auth/login', { email, password })
    return response.data
  } catch (error) {
    console.error('Error logging in:', error)
    throw error
  }
}

export const register = async (userData: any) => {
  try {
    const response = await api.post('/api/auth/register', userData)
    return response.data
  } catch (error) {
    console.error('Error registering:', error)
    throw error
  }
}

export const createOrder = async (orderData: any) => {
  try {
    const response = await api.post('/api/orders', orderData)
    return response.data
  } catch (error) {
    console.error('Error creating order:', error)
    throw error
  }
}

export const getOrders = async () => {
  try {
    const response = await api.get('/api/orders')
    return response.data
  } catch (error) {
    console.error('Error fetching orders:', error)
    throw error
  }
}
