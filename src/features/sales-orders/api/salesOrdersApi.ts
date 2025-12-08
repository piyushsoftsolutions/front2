import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { SalesOrder, SalesOrderFormData } from '../types/salesOrderTypes';
import type { AutocompleteOption } from '../../../app/types';

// Safe transform functions with error handling
const safeTransformListResponse = (response: any) => {
  try {
    // Handle different response formats
    if (Array.isArray(response)) {
      return response;
    }
    if (response?.data && Array.isArray(response.data)) {
      return response.data;
    }
    
    // Check if response is HTML (common error case)
    if (typeof response === 'string' && response.trim().startsWith('<!DOCTYPE')) {
      console.warn('⚠️ [Sales Orders API]: Received HTML instead of JSON. Backend endpoint may not be configured.');
      return []; // Return empty array, will trigger fallback in component
    }
    
    console.warn('⚠️ [Sales Orders API]: Unexpected response format:', typeof response);
    return [];
  } catch (error) {
    console.error('❌ [Sales Orders Transform Error]:', error);
    return [];
  }
};

const safeTransformItemResponse = (response: any) => {
  try {
    return response?.data || response || null;
  } catch (error) {
    console.error('❌ [Sales Orders Transform Error]:', error);
    return null;
  }
};

export const salesOrdersApi = createApi({
  reducerPath: 'salesOrdersApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['SalesOrders'],
  endpoints: (builder) => ({
    getSalesOrders: builder.query<SalesOrder[], void>({
      query: () => '/sales-orders',
      transformResponse: safeTransformListResponse,
      providesTags: ['SalesOrders'],
    }),

    getSalesOrderById: builder.query<SalesOrder, string>({
      query: (id) => `/sales-orders/${id}`,
      transformResponse: safeTransformItemResponse,
      providesTags: (result, error, id) => [{ type: 'SalesOrders', id }],
    }),

    getSalesOrdersOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/sales-orders?status=confirmed',
      transformResponse: (response: any) => {
        try {
          const salesOrders = safeTransformListResponse(response);
          
          // Ensure salesOrders is an array
          if (!Array.isArray(salesOrders)) {
            return [];
          }
          
          return salesOrders.map((so: SalesOrder) => ({
            value: so?.id || '',
            label: so?.orderNumber || 'Unknown',
            description: `${so?.customerName || ''} - ₹${(so?.total || 0).toLocaleString('en-IN')}`,
            ...so,
          }));
        } catch (error) {
          console.error('❌ [Sales Orders Options Transform Error]:', error);
          return [];
        }
      },
      providesTags: ['SalesOrders'],
    }),

    createSalesOrder: builder.mutation<SalesOrder, SalesOrderFormData>({
      query: (newSalesOrder) => ({
        url: '/sales-orders',
        method: 'POST',
        body: newSalesOrder,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['SalesOrders'],
    }),

    updateSalesOrder: builder.mutation<SalesOrder, { id: string; data: Partial<SalesOrderFormData> }>({
      query: ({ id, data }) => ({
        url: `/sales-orders/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'SalesOrders', id }, 'SalesOrders'],
    }),

    deleteSalesOrder: builder.mutation<void, string>({
      query: (id) => ({
        url: `/sales-orders/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['SalesOrders'],
    }),
  }),
});

export const {
  useGetSalesOrdersQuery,
  useGetSalesOrderByIdQuery,
  useGetSalesOrdersOptionsQuery,
  useCreateSalesOrderMutation,
  useUpdateSalesOrderMutation,
  useDeleteSalesOrderMutation,
} = salesOrdersApi;