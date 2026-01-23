import { CreateProductRequest, Product } from "@/redux/types/products";
import axiosBaseQuery from "@/redux/util/baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: axiosBaseQuery({ baseUrl: '' }),
  tagTypes: ['Products'],
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: (builder) => ({
    getProducts: builder.query<{ data: Product[] }, void>({
      query: () => ({
        url: '/products-list',
        method: 'GET',
      }),
      providesTags: ['Products'],
    }),

    createProduct: builder.mutation<void, CreateProductRequest>({
      query: (body) => ({
        url: '/products',
        method: 'POST',
        data: body,
      }),
      invalidatesTags: ['Products'],
    }),
  }),
});
export const { useGetProductsQuery, useCreateProductMutation } = productsApi;