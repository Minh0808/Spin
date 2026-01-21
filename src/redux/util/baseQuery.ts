/* eslint-disable @typescript-eslint/no-explicit-any */
import { RootState } from "@/redux/store"
import { BaseQueryFn } from "@reduxjs/toolkit/query"
import { AxiosError, AxiosProgressEvent, AxiosResponse } from "axios"
import axiosInstance from './axiosInstance'

type Meta = { response: AxiosResponse; headers: AxiosResponse['headers'] }

const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: '' }
  ): BaseQueryFn<
    {
      url: string
      method?: string
      data?: any
      params?: any
      responseType?: 'json' | 'blob' | 'text' | 'arraybuffer'
      onUploadProgress?: (progressEvent: AxiosProgressEvent) => void
    },
    unknown,
    unknown,
    unknown,
    Meta
  > =>
  async ({ url, method = 'GET', data, params, responseType, onUploadProgress }, api) => {
    const token = (api.getState() as RootState).auth.token
    const headers: Record<string, string> = {}
    if (token) headers.Authorization = `Bearer ${token}`

    try {
      const result = await axiosInstance({
        url: baseUrl + url,
        method,
        data,
        params,
        responseType: responseType as any,
        onUploadProgress,
        headers
      })

      return {
        data: result.data,
        meta: {
          response: result,
          headers: result.headers
        }
      }
    } catch (error) {
      const axiosError = error as AxiosError
      return { error: axiosError.response?.data ?? axiosError.message }
    }
  }

export default axiosBaseQuery