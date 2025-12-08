import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';

// Base API configuration using fakeBaseQuery for mock data
// This can be replaced with fetchBaseQuery when connecting to real APIs
export const apiBase = createApi({
  baseQuery: fakeBaseQuery(),
  tagTypes: [
    'Auth',
    'Companies',
    'Divisions',
    'Customers',
    'Products',
    'Invoices',
    'Purchases',
    'Expenses',
    'Vouchers',
    'Reports',
    'Users',
    'Suppliers',
    'Accounts',
    'Groups',
    'Categories',
    'Brokers',
    'Salespersons',
    'Transport',
    'Trucks',
    'TDS',
  ],
  endpoints: () => ({}),
});

// Example of how to switch to real API:
/*
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiBase = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_API_URL || 'http://localhost:3000/api',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: [...],
  endpoints: () => ({}),
});
*/
