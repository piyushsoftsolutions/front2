import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import { USE_MOCK_DATA } from '../../../config/api';
import { mockTDSApi } from './tdsMockData';
import type { TDS } from '../types/tdsTypes';
import type { AutocompleteOption } from '../../../app/types';

export const tdsApi = createApi({
  reducerPath: 'tdsApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['TDS'],
  endpoints: (builder) => ({
    getTDS: builder.query<TDS[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            try {
              const data = await mockTDSApi.getTDS();
              return { data };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/tds',
      transformResponse: USE_MOCK_DATA ? undefined : transformListResponse,
      providesTags: ['TDS'],
    }),

    getTDSById: builder.query<TDS, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            try {
              const data = await mockTDSApi.getTDSById(id);
              return { data };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => `/tds/${id}`,
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'TDS', id }],
    }),

    getTDSOptions: builder.query<AutocompleteOption[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            try {
              const tdsList = await mockTDSApi.getTDS();
              const activeTDS = tdsList.filter((t: TDS) => t.isActive);
              const options = activeTDS.map((t: TDS) => ({
                value: t.id,
                label: `Section ${t.section} (${t.rate}%)`,
                description: t.description,
                ...t,
              }));
              return { data: options };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/tds?status=active',
      transformResponse: USE_MOCK_DATA
        ? undefined
        : (response: any) => {
            try {
              // Handle different response formats
              const tds = Array.isArray(response) 
                ? response 
                : (response?.data || []);
              
              // Ensure tds is an array
              if (!Array.isArray(tds)) {
                console.warn('⚠️ [TDS API]: Expected array, got:', typeof tds);
                return [];
              }
              
              return tds.map((t: TDS) => ({
                value: t?.id || '',
                label: `Section ${t?.section || 'N/A'} (${t?.rate || 0}%)`,
                description: t?.description || '',
                ...t,
              }));
            } catch (error) {
              console.error('❌ [TDS Transform Error]:', error);
              return [];
            }
          },
      providesTags: ['TDS'],
    }),

    createTDS: builder.mutation<TDS, Partial<TDS>>({
      queryFn: USE_MOCK_DATA
        ? async (newTDS) => {
            try {
              const data = await mockTDSApi.createTDS(newTDS);
              return { data };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (newTDS) => ({
        url: '/tds',
        method: 'POST',
        body: newTDS,
      }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: ['TDS'],
    }),

    updateTDS: builder.mutation<TDS, { id: string; data: Partial<TDS> }>({
      queryFn: USE_MOCK_DATA
        ? async ({ id, data }) => {
            try {
              const result = await mockTDSApi.updateTDS(id, data);
              return { data: result };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : ({ id, data }) => ({
        url: `/tds/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'TDS', id }, 'TDS'],
    }),

    deleteTDS: builder.mutation<void, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            try {
              await mockTDSApi.deleteTDS(id);
              return { data: undefined };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => ({
        url: `/tds/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['TDS'],
    }),
  }),
});

export const {
  useGetTDSQuery,
  useGetTDSByIdQuery,
  useGetTDSOptionsQuery,
  useCreateTDSMutation,
  useUpdateTDSMutation,
  useDeleteTDSMutation,
} = tdsApi;