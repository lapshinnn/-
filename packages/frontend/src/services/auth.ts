import { store } from '../stores'
import { login, register } from '../services/api'

export const authService = {
  async login (email: string, password: string) {
    try {
      const user = await login(email, password)
      store.user = user
      return user
    } catch (error) {
      throw error
    }
  },

  async register
