import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery } from '../../../services/apiUtils';
import { USE_MOCK_DATA } from '../../../config/api';
import { mockCustomersApi } from './customersMockData';
import type { Customer, AutocompleteOption } from '../../../app/types';

// Safe transform for list responses with comprehensive error handling
const safeTransformList = (response: any, context: string = 'Customers'): any[] => {
  try {
    // Handle null or undefined
    if (response === null || response === undefined) {
      console.warn(`⚠️ [${context} API]: Received null/undefined response`);
      return [];
    }

    // Handle direct array response
    if (Array.isArray(response)) {
      return response.filter(item => item !== null && item !== undefined);
    }

    // Handle wrapped data (success: true, data: [...])
    if (response?.success === true && Array.isArray(response.data)) {
      return response.data.filter(item => item !== null && item !== undefined);
    }

    // Handle data wrapper without success flag
    if (response?.data && Array.isArray(response.data)) {
      return response.data.filter(item => item !== null && item !== undefined);
    }

    // Handle single item wrapped in data (convert to array)
    if (response?.data && typeof response.data === 'object') {
      return [response.data];
    }

    // Log unexpected format
    console.warn(`⚠️ [${context} API]: Unexpected response format:`, {
      type: typeof response,
      isArray: Array.isArray(response),
      hasData: 'data' in (response || {}),
      keys: response ? Object.keys(response) : [],
    });

    return [];
  } catch (error) {
    console.error(`❌ [${context} Transform Error]:`, error);
    return [];
  }
};

// Safe transform for single item responses
const safeTransformItem = (response: any, context: string = 'Customer'): any => {
  try {
    // Handle null or undefined
    if (response === null || response === undefined) {
      console.warn(`⚠️ [${context} API]: Received null/undefined response`);
      return null;
    }

    // Handle wrapped data (success: true, data: {...})
    if (response?.success === true && response.data) {
      return response.data;
    }

    // Handle data wrapper without success flag
    if (response?.data && typeof response.data === 'object') {
      return response.data;
    }

    // Handle direct object response
    if (typeof response === 'object' && !Array.isArray(response)) {
      return response;
    }

    // Log unexpected format
    console.warn(`⚠️ [${context} API]: Unexpected response format:`, {
      type: typeof response,
      isArray: Array.isArray(response),
    });

    return response;
  } catch (error) {
    console.error(`❌ [${context} Transform Error]:`, error);
    return null;
  }
};

export const customersApi = createApi({
  reducerPath: 'customersApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Customers'],
  endpoints: (builder) => ({
    getCustomers: builder.query<Customer[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            try {
              const data = await mockCustomersApi.getCustomers();
              return { data };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/customers',
      transformResponse: USE_MOCK_DATA ? undefined : (response: any) => safeTransformList(response, 'Customers'),
      providesTags: ['Customers'],
    }),

    getCustomerById: builder.query<Customer, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            try {
              const data = await mockCustomersApi.getCustomerById(id);
              return { data };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => `/customers/${id}`,
      transformResponse: USE_MOCK_DATA ? undefined : (response: any) => safeTransformItem(response, 'Customer'),
      providesTags: (result, error, id) => [{ type: 'Customers', id }],
    }),

    getCustomersOptions: builder.query<AutocompleteOption[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            try {
              const customers = await mockCustomersApi.getCustomers();
              const activeCustomers = customers.filter((c: Customer) => c.isActive);
              const options = activeCustomers.map((c: Customer) => ({
                value: c.id,
                label: c.displayName || c.name,
                description: `${c.code} - ${c.city}, ${c.state}`,
                group: c.category || 'Uncategorized',
                ...c
              }));
              return { data: options };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/customers',
      transformResponse: USE_MOCK_DATA
        ? undefined
        : (response: any) => {
            try {
              const customers = safeTransformList(response, 'Customers');
              
              // Ensure customers is an array
              if (!Array.isArray(customers)) {
                console.warn('⚠️ [Customers Options]: Transform did not return array');
                return [];
              }
              
              // Filter active customers with null safety
              const activeCustomers = customers.filter((c: any) => {
                return c && typeof c === 'object' && c.isActive === true;
              });

              // Map to autocomplete options with comprehensive null safety
              return activeCustomers.map((c: Customer) => ({
                value: c?.id || '',
                label: c?.displayName || c?.name || 'Unknown Customer',
                description: `${c?.code || 'N/A'} - ${c?.city || ''}, ${c?.state || ''}`.trim(),
                group: c?.category || 'Uncategorized',
                ...c
              })).filter(option => option.value); // Remove any options without value
            } catch (error) {
              console.error('❌ [Customers Options Transform Error]:', error);
              return [];
            }
          },
      providesTags: ['Customers'],
    }),

    createCustomer: builder.mutation<Customer, Partial<Customer>>({
      queryFn: USE_MOCK_DATA
        ? async (newCustomer) => {
            try {
              const data = await mockCustomersApi.createCustomer(newCustomer);
              return { data };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (newCustomer) => ({
        url: '/customers',
        method: 'POST',
        body: newCustomer,
      }),
      transformResponse: USE_MOCK_DATA ? undefined : (response: any) => safeTransformItem(response, 'Customer'),
      invalidatesTags: ['Customers'],
    }),

    updateCustomer: builder.mutation<Customer, { id: string; data: Partial<Customer> }>({
      queryFn: USE_MOCK_DATA
        ? async ({ id, data }) => {
            try {
              const result = await mockCustomersApi.updateCustomer(id, data);
              return { data: result };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : ({ id, data }) => ({
        url: `/customers/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: USE_MOCK_DATA ? undefined : (response: any) => safeTransformItem(response, 'Customer'),
      invalidatesTags: (result, error, { id }) => [{ type: 'Customers', id }, 'Customers'],
    }),

    deleteCustomer: builder.mutation<void, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            try {
              await mockCustomersApi.deleteCustomer(id);
              return { data: undefined };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => ({
        url: `/customers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Customers'],
    }),
  }),
});

export const {
  useGetCustomersQuery,
  useGetCustomerByIdQuery,
  useGetCustomersOptionsQuery,
  useCreateCustomerMutation,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation,
} = customersApi;