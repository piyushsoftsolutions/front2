import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { DebitNote, CreditNote } from '../types/noteTypes';

export const notesApi = createApi({
  reducerPath: 'notesApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['DebitNote', 'CreditNote'],
  endpoints: (builder) => ({
    getDebitNotes: builder.query<DebitNote[], void>({
      queryFn: async () => ({ data: [] }),
      providesTags: ['DebitNote'],
    }),
    getCreditNotes: builder.query<CreditNote[], void>({
      queryFn: async () => ({ data: [] }),
      providesTags: ['CreditNote'],
    }),
  }),
});

export const { useGetDebitNotesQuery, useGetCreditNotesQuery } = notesApi;
