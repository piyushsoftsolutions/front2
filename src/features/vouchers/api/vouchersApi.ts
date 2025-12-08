import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBase } from '../../../services/apiBase';

export const vouchersApi = createApi({
  reducerPath: 'vouchersApi',
  baseQuery: apiBase.baseQuery,
  tagTypes: ['Vouchers'],
  endpoints: (builder) => ({
    getVouchers: builder.query<any[], void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: [] };
      },
      providesTags: ['Vouchers'],
    }),
  }),
});

export const { useGetVouchersQuery } = vouchersApi;
