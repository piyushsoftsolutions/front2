import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import { USE_MOCK_DATA } from '../../../config/api';
import { mockGstApi } from './gstMockData';
import type { GST } from '../types/gstTypes';
import type { AutocompleteOption } from '../../../app/types';

export const gstApi = createApi({
  reducerPath: 'gstApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['GST'],
  endpoints: (builder) => ({
    getGST: builder.query<GST[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            const data = await mockGstApi.getAll();
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/gst',
      transformResponse: USE_MOCK_DATA ? undefined : transformListResponse,
      providesTags: ['GST'],
    }),

    getGSTById: builder.query<GST, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            const data = await mockGstApi.getById(id);
            if (!data) {
              return { error: { status: 404, error: 'GST not found' } as any };
            }
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => `/gst/${id}`,
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'GST', id }],
    }),

    getGSTOptions: builder.query<AutocompleteOption[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            const gstList = await mockGstApi.getActive();
            const data = gstList.map((g: GST) => ({
              value: g.id,
              label: `${g.name} (${g.rate}%)`,
              description: `${g.code} - CGST: ${g.cgstRate}% | SGST: ${g.sgstRate}% | IGST: ${g.igstRate}%`,
              ...g,
            }));
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/gst?status=active',
      transformResponse: USE_MOCK_DATA
        ? undefined
        : (response: any) => {
            const gstList = response.data || [];
            return gstList.map((g: GST) => ({
              value: g.id,
              label: `${g.name} (${g.rate}%)`,
              description: `${g.code} - CGST: ${g.cgstRate}% | SGST: ${g.sgstRate}% | IGST: ${g.igstRate}%`,
              ...g,
            }));
          },
      providesTags: ['GST'],
    }),

    createGST: builder.mutation<GST, Partial<GST>>({
      queryFn: USE_MOCK_DATA
        ? async (newGST) => {
            const data = await mockGstApi.create(newGST);
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : (newGST) => ({
            url: '/gst',
            method: 'POST',
            body: newGST,
          }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: ['GST'],
    }),

    updateGST: builder.mutation<GST, { id: string; data: Partial<GST> }>({
      queryFn: USE_MOCK_DATA
        ? async ({ id, data }) => {
            const result = await mockGstApi.update(id, data);
            return { data: result };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : ({ id, data }) => ({
            url: `/gst/${id}`,
            method: 'PUT',
            body: data,
          }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'GST', id }, 'GST'],
    }),

    deleteGST: builder.mutation<void, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            await mockGstApi.delete(id);
            return { data: undefined };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : (id) => ({
            url: `/gst/${id}`,
            method: 'DELETE',
          }),
      invalidatesTags: ['GST'],
    }),
  }),
});

export const {
  useGetGSTQuery,
  useGetGSTByIdQuery,
  useGetGSTOptionsQuery,
  useCreateGSTMutation,
  useUpdateGSTMutation,
  useDeleteGSTMutation,
} = gstApi;