/**
 * Generic Master API Factory
 * Creates RTK Query API slices for master data entities
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from './apiUtils';
import type { AutocompleteOption } from '../app/types';

interface MasterEntity {
  id: string;
  code: string;
  name: string;
  displayName?: string;
  isActive?: boolean;
  [key: string]: any;
}

interface CreateMasterApiOptions {
  reducerPath: string;
  entityName: string; // singular, lowercase (e.g., 'account', 'supplier')
  entityNamePlural: string; // plural for API endpoint (e.g., 'accounts', 'suppliers')
  tagType: string; // for cache invalidation (e.g., 'Accounts')
}

/**
 * Creates a complete RTK Query API for a master data entity
 */
export function createMasterApi<T extends MasterEntity>({
  reducerPath,
  entityName,
  entityNamePlural,
  tagType,
}: CreateMasterApiOptions) {
  
  return createApi({
    reducerPath,
    baseQuery: createAuthBaseQuery(),
    tagTypes: [tagType],
    endpoints: (builder) => ({
      // Get all items
      [`get${tagType}`]: builder.query<T[], void>({
        query: () => `/${entityNamePlural}`,
        transformResponse: transformListResponse,
        providesTags: [tagType],
      }),

      // Get item by ID
      [`get${tagType.slice(0, -1)}ById`]: builder.query<T, string>({
        query: (id) => `/${entityNamePlural}/${id}`,
        transformResponse: transformItemResponse,
        providesTags: (result, error, id) => [{ type: tagType as any, id }],
      }),

      // Get options for autocomplete
      [`get${tagType}Options`]: builder.query<AutocompleteOption[], void>({
        query: () => `/${entityNamePlural}?status=active`,
        transformResponse: (response: any) => {
          const items = response.data || [];
          return items.map((item: T) => ({
            value: item.id,
            label: item.displayName || item.name,
            description: item.code,
            ...item,
          }));
        },
        providesTags: [tagType],
      }),

      // Create item
      [`create${tagType.slice(0, -1)}`]: builder.mutation<T, Partial<T>>({
        query: (newItem) => ({
          url: `/${entityNamePlural}`,
          method: 'POST',
          body: newItem,
        }),
        transformResponse: transformItemResponse,
        invalidatesTags: [tagType],
      }),

      // Update item
      [`update${tagType.slice(0, -1)}`]: builder.mutation<T, { id: string; data: Partial<T> }>({
        query: ({ id, data }) => ({
          url: `/${entityNamePlural}/${id}`,
          method: 'PUT',
          body: data,
        }),
        transformResponse: transformItemResponse,
        invalidatesTags: (result, error, { id }) => [{ type: tagType as any, id }, tagType],
      }),

      // Delete item
      [`delete${tagType.slice(0, -1)}`]: builder.mutation<void, string>({
        query: (id) => ({
          url: `/${entityNamePlural}/${id}`,
          method: 'DELETE',
        }),
        invalidatesTags: [tagType],
      }),
    }),
  });
}
