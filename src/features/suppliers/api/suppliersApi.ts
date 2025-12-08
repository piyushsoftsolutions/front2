import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Supplier } from '../types/supplierTypes';
import type { AutocompleteOption } from '../../../app/types';

export const suppliersApi = createApi({
  reducerPath: 'suppliersApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Suppliers'],
  endpoints: (builder) => ({
    getSuppliers: builder.query<Supplier[], void>({
      query: () => '/suppliers',
      transformResponse: transformListResponse,
      providesTags: ['Suppliers'],
    }),

    getSupplierById: builder.query<Supplier, string>({
      query: (id) => `/suppliers/${id}`,
      transformResponse: transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Suppliers', id }],
    }),

    getSuppliersOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/suppliers?status=active',
      transformResponse: (response: any) => {
        try {
          // Safely extract data array
          const suppliers = response?.data || [];
          
          // Validate it's an array
          if (!Array.isArray(suppliers)) {
            console.warn('Expected suppliers array, got:', typeof suppliers);
            return [];
          }
          
          // Transform with safe property access
          return suppliers.map((s: Supplier) => {
            const city = s.city || '';
            const state = s.state || '';
            const description = city && state ? `${s.code || ''} - ${city}, ${state}` : (s.code || '');
            
            return {
              value: s.id,
              label: s.displayName || s.name || 'Unknown',
              description: description.trim(),
              ...s,
            };
          });
        } catch (error) {
          console.error('Error transforming suppliers options:', error);
          return [];
        }
      },
      providesTags: ['Suppliers'],
    }),

    createSupplier: builder.mutation<Supplier, Partial<Supplier>>({
      query: (newSupplier) => ({
        url: '/suppliers',
        method: 'POST',
        body: newSupplier,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['Suppliers'],
    }),

    updateSupplier: builder.mutation<Supplier, { id: string; data: Partial<Supplier> }>({
      query: ({ id, data }) => ({
        url: `/suppliers/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Suppliers', id }, 'Suppliers'],
    }),

    deleteSupplier: builder.mutation<void, string>({
      query: (id) => ({
        url: `/suppliers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Suppliers'],
    }),
  }),
});

export const {
  useGetSuppliersQuery,
  useGetSupplierByIdQuery,
  useGetSuppliersOptionsQuery,
  useCreateSupplierMutation,
  useUpdateSupplierMutation,
  useDeleteSupplierMutation,
} = suppliersApi;