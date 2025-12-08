import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import { USE_MOCK_DATA } from '../../../config/api';
import { mockUsersApi } from './usersMockData';
import type { User } from '../../../app/types';
import type { AutocompleteOption } from '../../../app/types';

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            try {
              const data = await mockUsersApi.getUsers();
              return { data };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/users',
      transformResponse: USE_MOCK_DATA ? undefined : transformListResponse,
      providesTags: ['Users'],
    }),

    getUserById: builder.query<User, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            try {
              const data = await mockUsersApi.getUserById(id);
              return { data };
            } catch (error: any) {
              return { error: { status: 404, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => `/users/${id}`,
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Users', id }],
    }),

    getUsersOptions: builder.query<AutocompleteOption[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            try {
              const users = await mockUsersApi.getUsers();
              const activeUsers = users.filter((u: User) => u.isActive);
              const options = activeUsers.map((u: User) => ({
                value: u.id,
                label: u.name,
                description: `${u.username} - ${u.role}`,
                ...u,
              }));
              return { data: options };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/users?status=active',
      transformResponse: USE_MOCK_DATA
        ? undefined
        : (response: any) => {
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
      queryFn: USE_MOCK_DATA
        ? async (newUser) => {
            try {
              const data = await mockUsersApi.createUser(newUser);
              return { data };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : (newUser) => ({
            url: '/users',
            method: 'POST',
            body: newUser,
          }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: ['Users'],
    }),

    updateUser: builder.mutation<User, { id: string; data: Partial<User> }>({
      queryFn: USE_MOCK_DATA
        ? async ({ id, data }) => {
            try {
              const result = await mockUsersApi.updateUser(id, data);
              return { data: result };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : ({ id, data }) => ({
            url: `/users/${id}`,
            method: 'PUT',
            body: data,
          }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }, 'Users'],
    }),

    deleteUser: builder.mutation<void, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            try {
              await mockUsersApi.deleteUser(id);
              return { data: undefined };
            } catch (error: any) {
              return { error: { status: 500, data: error.message } };
            }
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : (id) => ({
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