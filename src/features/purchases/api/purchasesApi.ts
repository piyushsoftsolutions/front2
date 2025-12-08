import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBase } from '../../../services/apiBase';

export const purchasesApi = createApi({
  reducerPath: 'purchasesApi',
  baseQuery: apiBase.baseQuery,
  tagTypes: ['Purchases'],
  endpoints: (builder) => ({
    getPurchases: builder.query<any[], void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: [] };
      },
      providesTags: ['Purchases'],
    }),
    createPurchase: builder.mutation<any, any>({
      queryFn: async (purchase) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: { id: Date.now().toString(), ...purchase } };
      },
      invalidatesTags: ['Purchases'],
    }),
    updatePurchase: builder.mutation<any, any>({
      queryFn: async ({ id, ...purchase }) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: { id, ...purchase } };
      },
      invalidatesTags: ['Purchases'],
    }),
    deletePurchase: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: undefined };
      },
      invalidatesTags: ['Purchases'],
    }),
    getPurchaseById: builder.query<any, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        // Mock data - replace with actual API call
        return { 
          data: { 
            id, 
            purchaseNumber: `PUR-${id}`,
            purchaseDate: new Date().toISOString().split('T')[0],
            status: 'Draft',
            lineItems: [],
          } 
        };
      },
      providesTags: (result, error, id) => [{ type: 'Purchases', id }],
    }),
  }),
});

export const {
  useGetPurchasesQuery,
  useGetPurchaseByIdQuery,
  useCreatePurchaseMutation,
  useUpdatePurchaseMutation,
  useDeletePurchaseMutation,
} = purchasesApi;
