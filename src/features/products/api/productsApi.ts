import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery } from '../../../services/apiUtils';
import { USE_MOCK_DATA } from '../../../config/api';
import { mockProductsApi } from './productsMockData';
import type { Product, AutocompleteOption } from '../../../app/types';

// Safe transform for list responses with comprehensive error handling
const safeTransformList = (response: any, context: string = 'Products'): any[] => {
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
const safeTransformItem = (response: any, context: string = 'Product'): any => {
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

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Products'],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            try {
              const data = await mockProductsApi.getProducts();
              return { data };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/products',
      transformResponse: USE_MOCK_DATA ? undefined : (response: any) => safeTransformList(response, 'Products'),
      providesTags: ['Products'],
    }),

    getProductById: builder.query<Product, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            try {
              const data = await mockProductsApi.getProductById(id);
              return { data };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => `/products/${id}`,
      transformResponse: USE_MOCK_DATA ? undefined : (response: any) => safeTransformItem(response, 'Product'),
      providesTags: (result, error, id) => [{ type: 'Products', id }],
    }),

    getProductsOptions: builder.query<AutocompleteOption[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            try {
              const products = await mockProductsApi.getProducts();
              const activeProducts = products.filter((p: Product) => p.isActive);
              const options = activeProducts.map((p: Product) => ({
                value: p.id,
                label: p.displayName || p.name,
                description: `${p.code} - ${p.category} - Stock: ${p.stockQuantity || p.openingStock || 0} ${p.unit}`,
                group: p.category || 'Uncategorized',
                productData: p  // Include complete product data for line items
              }));
              return { data: options };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/products',
      transformResponse: USE_MOCK_DATA
        ? undefined
        : (response: any) => {
            try {
              const products = safeTransformList(response, 'Products');
              
              // Ensure products is an array
              if (!Array.isArray(products)) {
                console.warn('⚠️ [Products Options]: Transform did not return array');
                return [];
              }
              
              // Filter active products with null safety
              const activeProducts = products.filter((p: any) => {
                return p && typeof p === 'object' && p.isActive === true;
              });

              // Map to autocomplete options with comprehensive null safety
              return activeProducts.map((p: Product) => ({
                value: p?.id || '',
                label: p?.displayName || p?.name || 'Unknown Product',
                description: `${p?.code || 'N/A'} - ${p?.category || 'Uncategorized'} - Stock: ${p?.stockQuantity || 0} ${p?.unit || ''}`.trim(),
                group: p?.category || 'Uncategorized',
                productData: p  // Include complete product data for line items
              })).filter(option => option.value); // Remove any options without value
            } catch (error) {
              console.error('❌ [Products Options Transform Error]:', error);
              return [];
            }
          },
      providesTags: ['Products'],
    }),

    createProduct: builder.mutation<Product, Partial<Product>>({
      queryFn: USE_MOCK_DATA
        ? async (newProduct) => {
            try {
              const data = await mockProductsApi.createProduct(newProduct);
              return { data };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (newProduct) => ({
        url: '/products',
        method: 'POST',
        body: newProduct,
      }),
      transformResponse: USE_MOCK_DATA ? undefined : (response: any) => safeTransformItem(response, 'Product'),
      invalidatesTags: ['Products'],
    }),

    updateProduct: builder.mutation<Product, { id: string; data: Partial<Product> }>({
      queryFn: USE_MOCK_DATA
        ? async ({ id, data }) => {
            try {
              const result = await mockProductsApi.updateProduct(id, data);
              return { data: result };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : ({ id, data }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: USE_MOCK_DATA ? undefined : (response: any) => safeTransformItem(response, 'Product'),
      invalidatesTags: (result, error, { id }) => [{ type: 'Products', id }, 'Products'],
    }),

    deleteProduct: builder.mutation<void, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            try {
              await mockProductsApi.deleteProduct(id);
              return { data: undefined };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Products'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetProductsOptionsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;