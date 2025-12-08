import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Transport } from '../types/transportTypes';
import type { AutocompleteOption } from '../../../app/types';

export const transportApi = createApi({
  reducerPath: 'transportApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Transport'],
  endpoints: (builder) => ({
    getTransport: builder.query<Transport[], void>({
      query: () => '/transport',
      transformResponse: transformListResponse,
      providesTags: ['Transport'],
    }),

    getTransportById: builder.query<Transport, string>({
      query: (id) => `/transport/${id}`,
      transformResponse: transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Transport', id }],
    }),

    getTransportOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/transport?status=active',
      transformResponse: (response: any) => {
        const transport = response.data || [];
        return transport.map((t: Transport) => ({
          value: t.id,
          label: t.name,
          description: `${t.code} - ${t.city || 'N/A'}`,
          ...t,
        }));
      },
      providesTags: ['Transport'],
    }),

    createTransport: builder.mutation<Transport, Partial<Transport>>({
      query: (newTransport) => ({
        url: '/transport',
        method: 'POST',
        body: newTransport,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['Transport'],
    }),

    updateTransport: builder.mutation<Transport, { id: string; data: Partial<Transport> }>({
      query: ({ id, data }) => ({
        url: `/transport/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Transport', id }, 'Transport'],
    }),

    deleteTransport: builder.mutation<void, string>({
      query: (id) => ({
        url: `/transport/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Transport'],
    }),
  }),
});

export const {
  useGetTransportQuery,
  useGetTransportByIdQuery,
  useGetTransportOptionsQuery,
  useCreateTransportMutation,
  useUpdateTransportMutation,
  useDeleteTransportMutation,
} = transportApi;
