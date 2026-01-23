import { CreateVoucherRequest, Voucher } from '@/redux/types/voucher';
import axiosBaseQuery from '@/redux/util/baseQuery';
import { createApi } from '@reduxjs/toolkit/query/react';


export const voucherApi = createApi({
  reducerPath: 'voucherApi',
  baseQuery: axiosBaseQuery({ baseUrl: '' }),
  tagTypes: ['Vouchers'],
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: (builder) => ({
    getVouchers: builder.query<{ data: Voucher[] }, void>({
      query: () => ({
        url: '/vouchers-info',
        method: 'GET',
      }),
      providesTags: ['Vouchers'],
    }),

    getVoucherById: builder.query<Voucher, string>({
      query: (idUser) => ({
        url: `/vouchers/user/${idUser}`,
        method: 'GET',
      }),
      providesTags: ['Vouchers'],
    }),

    createVoucher: builder.mutation<Voucher, CreateVoucherRequest>({
      query: (body) => ({
        url: '/vouchers',
        method: 'POST',
        data: body,
      }),
      invalidatesTags: ['Vouchers'],
    }),

    updateVoucherQuantity: builder.mutation<void, { id: string; body: Voucher }>({
      query: ({ id, body }) => ({
        url: `/vouchers/${id}`,
        method: 'PUT',
        data: body,
      }),
      invalidatesTags: ['Vouchers'],
    })
  }),
});

export const { useGetVouchersQuery, useGetVoucherByIdQuery, useCreateVoucherMutation, useUpdateVoucherQuantityMutation } = voucherApi;