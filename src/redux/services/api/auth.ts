import { loginSuccess, logout } from '@/redux/slices/authSlice';
import axiosBaseQuery from '@/redux/util/baseQuery';
import { createApi } from '@reduxjs/toolkit/query/react';
import { LoginRequest, LoginResponse, ProfileResponse } from '../../types/auth';


export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: axiosBaseQuery({ baseUrl: '/auth' }),
  tagTypes: ['Auth'],
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: (builder) => ({
    getProfile: builder.query<ProfileResponse, void>({
      query: () => ({
        url: '/profile',
        method: 'GET',
      }),
      providesTags: ['Auth'],
    }),

    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: '/login',
        method: 'POST',
        data: body,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data, meta } = await queryFulfilled
          const token =
            data.token ||
            (meta?.headers?.authorization || meta?.headers?.Authorization || '')
              .replace(/^Bearer\s+/i, '')
          if (token) dispatch(loginSuccess(token))
        } catch {}
      },
      invalidatesTags: ['Auth'],
    }),

    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/logout',
        method: 'POST',
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled
          dispatch(logout())
        } catch {}
      },
      invalidatesTags: ['Auth'],
    }),

    updateProfile: builder.mutation<void, { id: string; data: ProfileResponse }>({
      query: ({ id, data }) => ({
        url: `/profile-update/${id}`,
        method: 'PUT',
        data,
      }),
      invalidatesTags: ['Auth'],
    }),
  }),
});

export const { useGetProfileQuery, useLoginMutation, useLogoutMutation, useUpdateProfileMutation } = authApi;