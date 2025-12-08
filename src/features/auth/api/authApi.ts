import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery } from '../../../services/apiUtils';
import type { User } from '../../../app/types';

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  user: User;
  access_token: string;
}

interface SessionResponse {
  user: User;
  access_token: string;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Auth'],
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: ({ email, password }) => ({
        url: '/api/auth/login',
        method: 'POST',
        body: { email, password },
      }),
      transformResponse: (response: any) => {
        const data = response.data || response;
        // Store token in localStorage
        if (data.access_token) {
          localStorage.setItem('erpToken', data.access_token);
          localStorage.setItem('erpSession', JSON.stringify(data));
        }
        return data;
      },
      invalidatesTags: ['Auth'],
    }),

    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/api/auth/logout',
        method: 'POST',
      }),
      async onQueryStarted(arg, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } finally {
          // Clear local storage regardless of server response
          localStorage.removeItem('erpToken');
          localStorage.removeItem('erpSession');
        }
      },
      invalidatesTags: ['Auth'],
    }),

    getSession: builder.query<SessionResponse, void>({
      query: () => '/api/auth/session',
      transformResponse: (response: any) => {
        const data = response.data || response;
        // Update session in localStorage
        if (data.access_token) {
          localStorage.setItem('erpToken', data.access_token);
          localStorage.setItem('erpSession', JSON.stringify(data));
        }
        return data;
      },
      providesTags: ['Auth'],
    }),

    getMe: builder.query<User, void>({
      queryFn: async () => {
        // Check session storage for persisted user
        const session = localStorage.getItem('erpSession');
        if (session) {
          try {
            const { user } = JSON.parse(session);
            return { data: user };
          } catch (error) {
            return {
              error: {
                status: 401,
                data: { message: 'Invalid session' }
              }
            };
          }
        }
        return {
          error: {
            status: 401,
            data: { message: 'Not authenticated' }
          }
        };
      },
      providesTags: ['Auth'],
    }),
  }),
});

export const { 
  useLoginMutation, 
  useLogoutMutation,
  useGetSessionQuery,
  useGetMeQuery,
} = authApi;