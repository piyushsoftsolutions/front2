import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { User } from '../../../app/types';
import type { AutocompleteOption } from '../../../app/types';

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => '/users',
      transformResponse: transformListResponse,
      providesTags: ['Users'],
    }),

    getUserById: builder.query<User, string>({
      query: (id) => `/users/${id}`,
      transformResponse: transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Users', id }],
    }),

    getUsersOptions: builder.query<AutocompleteOption[], void>({
      query: () => '/users?status=active',
      transformResponse: (response: any) => {
        const users = response.data || [];
        return users.map((u: User) => ({
          value: u.id,
          label: u.name,
          description: `${u.username} - ${u.role}`,
          ...u,
        }));
      },
      providesTags: ['Users'],
    }),

    createUser: builder.mutation<User, Partial<User>>({
      query: (newUser) => ({
        url: '/users',
        method: 'POST',
        body: newUser,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: ['Users'],
    }),

    updateUser: builder.mutation<User, { id: string; data: Partial<User> }>({
      query: ({ id, data }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }, 'Users'],
    }),

    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users'],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useGetUsersOptionsQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
