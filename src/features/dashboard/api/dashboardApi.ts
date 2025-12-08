import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { DashboardMetrics } from '../types/dashboardTypes';

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Dashboard'],
  endpoints: (builder) => ({
    getDashboardMetrics: builder.query<DashboardMetrics, void>({
      queryFn: async () => ({
        data: {
          totalRevenue: 0,
          totalExpenses: 0,
          netProfit: 0,
          totalInvoices: 0,
          pendingInvoices: 0,
          totalCustomers: 0,
          totalProducts: 0,
          lowStockProducts: 0,
        },
      }),
      providesTags: ['Dashboard'],
    }),
  }),
});

export const { useGetDashboardMetricsQuery } = dashboardApi;
