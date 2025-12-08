import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Group } from '../types/groupTypes';
import type { AutocompleteOption } from '../../../app/types';

export const groupsApi = createApi({
	reducerPath: "groupsApi",
	baseQuery: createAuthBaseQuery(),
	tagTypes: ["Groups"],
	endpoints: (builder) => ({
		getGroups: builder.query<Group[], void>({
			query: () => "/accountGroup",
			transformResponse: transformListResponse,
			providesTags: ["Groups"],
		}),

		getGroupById: builder.query<Group, string>({
			query: (id) => `/accountGroup/${id}`,
			transformResponse: transformItemResponse,
			providesTags: (result, error, id) => [{ type: "Groups", id }],
		}),

		getGroupsOptions: builder.query<AutocompleteOption[], void>({
			query: () => "/accountGroup?status=active",
			transformResponse: (response: any) => {
				const groups = response.data || [];
				return groups.map((g: Group) => ({
					value: g.id,
					label: g.name,
					description: g.code,
					...g,
				}));
			},
			providesTags: ["Groups"],
		}),

		// 🆕 NEW ENDPOINT FOR NEXT CODE
		getNextAccountGroupCode: builder.query<number, string>({
			query: () => `/common/new-code`,
			transformResponse: (response: any) => {
				return response.data?.nextCode || 1;
			},
		}),

		createGroup: builder.mutation<Group, Partial<Group>>({
			query: (newGroup) => ({
				url: "/accountGroup",
				method: "POST",
				body: newGroup,
			}),
			transformResponse: transformItemResponse,
			invalidatesTags: ["Groups"],
		}),

		updateGroup: builder.mutation<Group, { id: string; data: Partial<Group> }>({
			query: ({ id, data }) => ({
				url: `/accountGroup/${id}`,
				method: "PUT",
				body: data,
			}),
			transformResponse: transformItemResponse,
			invalidatesTags: (result, error, { id }) => [
				{ type: "Groups", id },
				"Groups",
			],
		}),

		deleteGroup: builder.mutation<void, string>({
			query: (id) => ({
				url: `/accountGroup/${id}`,
				method: "DELETE",
			}),
			invalidatesTags: ["Groups"],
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
	useGetNextAccountGroupCodeQuery
} = groupsApi;
