import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBase } from '../../../services/apiBase';

export const expensesApi = createApi({
  reducerPath: 'expensesApi',
  baseQuery: apiBase.baseQuery,
  tagTypes: ['Expenses'],
  endpoints: (builder) => ({
    getExpenses: builder.query<any[], void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: [] };
      },
      providesTags: ['Expenses'],
    }),
    createExpense: builder.mutation<any, any>({
      queryFn: async (expense) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: { id: Date.now().toString(), ...expense } };
      },
      invalidatesTags: ['Expenses'],
    }),
    updateExpense: builder.mutation<any, any>({
      queryFn: async ({ id, ...expense }) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: { id, ...expense } };
      },
      invalidatesTags: ['Expenses'],
    }),
    deleteExpense: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: undefined };
      },
      invalidatesTags: ['Expenses'],
    }),
  }),
});

export const {
  useGetExpensesQuery,
  useCreateExpenseMutation,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
} = expensesApi;
