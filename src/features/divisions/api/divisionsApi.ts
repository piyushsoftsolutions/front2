import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import { USE_MOCK_DATA } from '../../../config/api';
import { mockDivisionsApi } from './divisionsMockData';
import type { Division, AutocompleteOption } from '../../../app/types';

export const divisionsApi = createApi({
  reducerPath: 'divisionsApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Divisions'],
  endpoints: (builder) => ({
    getDivisions: builder.query<Division[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            const data = await mockDivisionsApi.getAll();
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/divisions',
      transformResponse: USE_MOCK_DATA ? undefined : transformListResponse,
      providesTags: ['Divisions'],
    }),

    getDivisionById: builder.query<Division, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            const data = await mockDivisionsApi.getById(id);
            if (!data) {
              return { error: { status: 404, data: 'Division not found' } };
            }
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => `/divisions/${id}`,
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Divisions', id }],
    }),

    getDivisionsByCompany: builder.query<Division[], string>({
      queryFn: USE_MOCK_DATA
        ? async (companyId) => {
            const data = await mockDivisionsApi.getByCompany(companyId);
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (companyId) => `/divisions?companyId=${companyId}`,
      transformResponse: USE_MOCK_DATA ? undefined : transformListResponse,
      providesTags: ['Divisions'],
    }),

    getDivisionsOptions: builder.query<AutocompleteOption[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            const divisions = await mockDivisionsApi.getActive();
            const options = divisions.map((d: Division) => ({
              value: d.id,
              label: d.displayName || d.name,
              description: `${d.code} - ${d.city}, ${d.state}`,
              group: d.type,
              ...d
            }));
            return { data: options };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/divisions?status=active',
      transformResponse: USE_MOCK_DATA
        ? undefined
        : (response: any) => {
            const divisions = response.data || [];
            return divisions.map((d: Division) => ({
              value: d.id,
              label: d.displayName || d.name,
              description: `${d.code} - ${d.city}, ${d.state}`,
              group: d.type,
              ...d
            }));
          },
      providesTags: ['Divisions'],
    }),

    createDivision: builder.mutation<Division, Partial<Division>>({
      queryFn: USE_MOCK_DATA
        ? async (newDivision) => {
            const data = await mockDivisionsApi.create(newDivision);
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : (newDivision) => ({
            url: '/divisions',
            method: 'POST',
            body: newDivision,
          }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: ['Divisions'],
    }),

    updateDivision: builder.mutation<Division, { id: string; data: Partial<Division> }>({
      queryFn: USE_MOCK_DATA
        ? async ({ id, data }) => {
            const result = await mockDivisionsApi.update(id, data);
            return { data: result };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : ({ id, data }) => ({
            url: `/divisions/${id}`,
            method: 'PUT',
            body: data,
          }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Divisions', id }, 'Divisions'],
    }),

    deleteDivision: builder.mutation<void, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            await mockDivisionsApi.delete(id);
            return { data: undefined };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : (id) => ({
            url: `/divisions/${id}`,
            method: 'DELETE',
          }),
      invalidatesTags: ['Divisions'],
    }),
  }),
});

export const {
  useGetDivisionsQuery,
  useGetDivisionByIdQuery,
  useGetDivisionsByCompanyQuery,
  useGetDivisionsOptionsQuery,
  useCreateDivisionMutation,
  useUpdateDivisionMutation,
  useDeleteDivisionMutation,
} = divisionsApi;