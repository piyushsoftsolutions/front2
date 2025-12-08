import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Truck } from '../types/truckTypes';
import type { AutocompleteOption } from '../../../app/types';

export const trucksApi = createApi({
  reducerPath: 'trucksApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Trucks'],
  endpoints: (builder) => ({
    getTrucks: builder.query<Truck[], void>({
      query: () => '/trucks',
      transformResponse: transformListResponse,
      providesTags: ['Trucks'],
    }),

    getTruckById: builder.query<Truck, string>({
      query: (id) => `/trucks/${id}`,
      transformResponse: transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Trucks', id }],
    }),

    getTrucksOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/trucks?status=active',
      transformResponse: (response: any) => {
        const trucks = response.data || [];
        return trucks.map((t: Truck) => ({
          value: t.id,
          label: `${t.vehicleNumber} - ${t.name || 'Truck'}`,
          description: `${t.code} - ${t.driverName || 'N/A'}`,
          ...t,
        }));
      },
      providesTags: ['Trucks'],
    }),

    createTruck: builder.mutation<Truck, Partial<Truck>>({
      query: (newTruck) => ({
        url: '/trucks',
        method: 'POST',
        body: newTruck,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['Trucks'],
    }),

    updateTruck: builder.mutation<Truck, { id: string; data: Partial<Truck> }>({
      query: ({ id, data }) => ({
        url: `/trucks/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Trucks', id }, 'Trucks'],
    }),

    deleteTruck: builder.mutation<void, string>({
      query: (id) => ({
        url: `/trucks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Trucks'],
    }),
  }),
});

export const {
  useGetTrucksQuery,
  useGetTruckByIdQuery,
  useGetTrucksOptionsQuery,
  useCreateTruckMutation,
  useUpdateTruckMutation,
  useDeleteTruckMutation,
} = trucksApi;
