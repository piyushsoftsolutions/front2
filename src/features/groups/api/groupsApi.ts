import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Group } from '../types/groupTypes';
import type { AutocompleteOption } from '../../../app/types';

export const groupsApi = createApi({
  reducerPath: 'groupsApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Groups'],
  endpoints: (builder) => ({
    getGroups: builder.query<Group[], void>({
      query: () => '/groups',
      transformResponse: transformListResponse,
      providesTags: ['Groups'],
    }),

    getGroupById: builder.query<Group, string>({
      query: (id) => `/groups/${id}`,
      transformResponse: transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Groups', id }],
    }),

    getGroupsOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/groups?status=active',
      transformResponse: (response: any) => {
        const groups = response.data || [];
        return groups.map((g: Group) => ({
          value: g.id,
          label: g.name,
          description: g.code,
          ...g,
        }));
      },
      providesTags: ['Groups'],
    }),

    createGroup: builder.mutation<Group, Partial<Group>>({
      query: (newGroup) => ({
        url: '/groups',
        method: 'POST',
        body: newGroup,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['Groups'],
    }),

    updateGroup: builder.mutation<Group, { id: string; data: Partial<Group> }>({
      query: ({ id, data }) => ({
        url: `/groups/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Groups', id }, 'Groups'],
    }),

    deleteGroup: builder.mutation<void, string>({
      query: (id) => ({
        url: `/groups/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Groups'],
    }),
  }),
});

export const {
  useGetGroupsQuery,
  useGetGroupByIdQuery,
  useGetGroupsOptionsQuery,
  useCreateGroupMutation,
  useUpdateGroupMutation,
  useDeleteGroupMutation,
} = groupsApi;
