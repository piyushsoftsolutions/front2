import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Broker } from '../types/brokerTypes';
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
    console.warn('⚠️ [Brokers API]: Expected array, got:', typeof response);
    return [];
  } catch (error) {
    console.error('❌ [Brokers Transform Error]:', error);
    return [];
  }
};

const safeTransformItemResponse = (response: any) => {
  try {
    return response?.data || response || null;
  } catch (error) {
    console.error('❌ [Brokers Transform Error]:', error);
    return null;
  }
};

export const brokersApi = createApi({
  reducerPath: 'brokersApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Brokers'],
  endpoints: (builder) => ({
    getBrokers: builder.query<Broker[], void>({
      query: () => '/brokers',
      transformResponse: safeTransformListResponse,
      providesTags: ['Brokers'],
    }),

    getBrokerById: builder.query<Broker, string>({
      query: (id) => `/brokers/${id}`,
      transformResponse: safeTransformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Brokers', id }],
    }),

    getBrokersOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/brokers?status=active',
      transformResponse: (response: any) => {
        try {
          const brokers = safeTransformListResponse(response);
          
          // Ensure brokers is an array
          if (!Array.isArray(brokers)) {
            return [];
          }
          
          return brokers.map((b: Broker) => ({
            value: b?.id || '',
            label: b?.name || 'Unknown',
            description: `${b?.code || ''} - ${b?.commission || 0}%`,
            ...b,
          }));
        } catch (error) {
          console.error('❌ [Brokers Options Transform Error]:', error);
          return [];
        }
      },
      providesTags: ['Brokers'],
    }),

    createBroker: builder.mutation<Broker, Partial<Broker>>({
      query: (newBroker) => ({
        url: '/brokers',
        method: 'POST',
        body: newBroker,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['Brokers'],
    }),

    updateBroker: builder.mutation<Broker, { id: string; data: Partial<Broker> }>({
      query: ({ id, data }) => ({
        url: `/brokers/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Brokers', id }, 'Brokers'],
    }),

    deleteBroker: builder.mutation<void, string>({
      query: (id) => ({
        url: `/brokers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Brokers'],
    }),
  }),
});

export const {
  useGetBrokersQuery,
  useGetBrokerByIdQuery,
  useGetBrokersOptionsQuery,
  useCreateBrokerMutation,
  useUpdateBrokerMutation,
  useDeleteBrokerMutation,
} = brokersApi;