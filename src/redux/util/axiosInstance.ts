/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios'
import queryString from 'query-string'

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  paramsSerializer: (params) =>
    queryString.stringify(params, {
      arrayFormat: 'none'
    })
})

/**
 * REQUEST INTERCEPTOR
 */
axiosInstance.interceptors.request.use(
  (config: any) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token')

      // 🔐 Chỉ gắn token khi request yêu cầu auth
      if (config.requiresAuth) {
        if (!token) {
          return Promise.reject({
            code: 'AUTH_NOT_READY',
            message: 'Token not ready'
          })
        }
        config.headers.Authorization = `Bearer ${token}`
      }
    }

    if (!(config.data instanceof FormData)) {
      config.headers['Content-Type'] ??= 'application/json'
    }

    return config
  },
  (error) => Promise.reject(error)
)

/**
 * RESPONSE INTERCEPTOR
 */
axiosInstance.interceptors.response.use(
  (response) => {
    if (typeof window !== 'undefined') {
      const auth =
        response.headers?.authorization ||
        response.headers?.Authorization

      if (auth) {
        const token = auth.replace(/^Bearer\s+/i, '')
        localStorage.setItem('token', token)
      }
    }
    return response
  },
  (error) => {
    // ❗ Bỏ qua lỗi token chưa sẵn sàng
    if (error?.code === 'AUTH_NOT_READY') {
      return Promise.reject(error)
    }

    if (typeof window !== 'undefined') {
      if (error.response?.status === 401) {
        const hadToken = localStorage.getItem('token')

        // 🔥 CHỈ redirect nếu trước đó đã từng login
        if (hadToken) {
          localStorage.removeItem('token')
          if (window.location.pathname !== '/login') {
            window.location.href = '/login'
          }
        }
      }

      if (error.response?.status === 403) {
        localStorage.removeItem('token')
        window.location.href = '/'
      }
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
