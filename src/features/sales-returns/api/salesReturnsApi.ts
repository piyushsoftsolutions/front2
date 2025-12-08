import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { SalesReturn, SalesReturnFormData } from '../types/salesReturnTypes';

export const salesReturnsApi = createApi({
  reducerPath: 'salesReturnsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['SalesReturn'],
  endpoints: (builder) => ({
    getSalesReturns: builder.query<SalesReturn[], void>({
      queryFn: async () => ({ data: [] }),
      providesTags: ['SalesReturn'],
    }),
    getSalesReturnById: builder.query<SalesReturn, string>({
      queryFn: async (id) => ({
        data: {
          id,
          returnNumber: 'SR-001',
          returnDate: new Date().toISOString().split('T')[0],
          customerId: '1',
          items: [],
          subtotal: 0,
          tax: 0,
          total: 0,
          status: 'pending',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      }),
      providesTags: (result, error, id) => [{ type: 'SalesReturn', id }],
    }),
    createSalesReturn: builder.mutation<SalesReturn, SalesReturnFormData>({
      queryFn: async (formData) => ({
        data: {
          id: Date.now().toString(),
          ...formData,
          subtotal: 0,
          tax: 0,
          total: 0,
          status: 'pending',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      }),
      invalidatesTags: ['SalesReturn'],
    }),
    updateSalesReturn: builder.mutation<SalesReturn, { id: string } & Partial<SalesReturnFormData>>({
      queryFn: async ({ id, ...formData }) => ({
        data: {
          id,
          returnNumber: formData.returnNumber || '',
          returnDate: formData.returnDate || '',
          customerId: formData.customerId || '',
          items: formData.items || [],
          subtotal: 0,
          tax: 0,
          total: 0,
          status: 'pending',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'SalesReturn', id }, 'SalesReturn'],
    }),
    deleteSalesReturn: builder.mutation<void, string>({
      queryFn: async () => ({ data: undefined }),
      invalidatesTags: ['SalesReturn'],
    }),
  }),
});

export const {
  useGetSalesReturnsQuery,
  useGetSalesReturnByIdQuery,
  useCreateSalesReturnMutation,
  useUpdateSalesReturnMutation,
  useDeleteSalesReturnMutation,
} = salesReturnsApi;
