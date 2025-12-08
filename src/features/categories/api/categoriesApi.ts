import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Category } from '../types/categoryTypes';
import type { AutocompleteOption } from '../../../app/types';

export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Categories'],
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => '/categories',
      transformResponse: transformListResponse,
      providesTags: ['Categories'],
    }),

    getCategoryById: builder.query<Category, string>({
      query: (id) => `/categories/${id}`,
      transformResponse: transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Categories', id }],
    }),

    getCategoriesOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/categories?status=active',
      transformResponse: (response: any) => {
        const categories = response.data || [];
        return categories.map((c: Category) => ({
          value: c.id,
          label: c.name,
          description: c.code,
          ...c,
        }));
      },
      providesTags: ['Categories'],
    }),

    createCategory: builder.mutation<Category, Partial<Category>>({
      query: (newCategory) => ({
        url: '/categories',
        method: 'POST',
        body: newCategory,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['Categories'],
    }),

    updateCategory: builder.mutation<Category, { id: string; data: Partial<Category> }>({
      query: ({ id, data }) => ({
        url: `/categories/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Categories', id }, 'Categories'],
    }),

    deleteCategory: builder.mutation<void, string>({
      query: (id) => ({
        url: `/categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Categories'],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryByIdQuery,
  useGetCategoriesOptionsQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApi;
