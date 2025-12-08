import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Salesperson } from '../types/salespersonTypes';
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
    console.warn('⚠️ [Salespersons API]: Expected array, got:', typeof response);
    return [];
  } catch (error) {
    console.error('❌ [Salespersons Transform Error]:', error);
    return [];
  }
};

const safeTransformItemResponse = (response: any) => {
  try {
    return response?.data || response || null;
  } catch (error) {
    console.error('❌ [Salespersons Transform Error]:', error);
    return null;
  }
};

export const salespersonsApi = createApi({
  reducerPath: 'salespersonsApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Salespersons'],
  endpoints: (builder) => ({
    getSalespersons: builder.query<Salesperson[], void>({
      query: () => '/salespersons',
      transformResponse: safeTransformListResponse,
      providesTags: ['Salespersons'],
    }),

    getSalespersonById: builder.query<Salesperson, string>({
      query: (id) => `/salespersons/${id}`,
      transformResponse: safeTransformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Salespersons', id }],
    }),

    getSalespersonsOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/salespersons?status=active',
      transformResponse: (response: any) => {
        try {
          const salespersons = safeTransformListResponse(response);
          
          // Ensure salespersons is an array
          if (!Array.isArray(salespersons)) {
            return [];
          }
          
          return salespersons.map((s: Salesperson) => ({
            value: s?.id || '',
            label: s?.name || 'Unknown',
            description: `${s?.code || ''} - ${s?.designation || 'Salesperson'}`,
            ...s,
          }));
        } catch (error) {
          console.error('❌ [Salespersons Options Transform Error]:', error);
          return [];
        }
      },
      providesTags: ['Salespersons'],
    }),

    createSalesperson: builder.mutation<Salesperson, Partial<Salesperson>>({
      query: (newSalesperson) => ({
        url: '/salespersons',
        method: 'POST',
        body: newSalesperson,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['Salespersons'],
    }),

    updateSalesperson: builder.mutation<Salesperson, { id: string; data: Partial<Salesperson> }>({
      query: ({ id, data }) => ({
        url: `/salespersons/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Salespersons', id }, 'Salespersons'],
    }),

    deleteSalesperson: builder.mutation<void, string>({
      query: (id) => ({
        url: `/salespersons/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Salespersons'],
    }),
  }),
});

export const {
  useGetSalespersonsQuery,
  useGetSalespersonByIdQuery,
  useGetSalespersonsOptionsQuery,
  useCreateSalespersonMutation,
  useUpdateSalespersonMutation,
  useDeleteSalespersonMutation,
} = salespersonsApi;