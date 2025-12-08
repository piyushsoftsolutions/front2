import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import type { Account, AccountGroup } from '../types/accountTypes';
import type { AutocompleteOption } from '../../../app/types';

export const accountsApi = createApi({
	reducerPath: "accountsApi",
	baseQuery: createAuthBaseQuery(),
	tagTypes: ["Accounts", "AccountGroups"],
	endpoints: (builder) => ({
		getAccounts: builder.query<Account[], void>({
			query: () => "/accounts",
			transformResponse: transformListResponse,
			providesTags: ["Accounts"],
		}),

		getAccountById: builder.query<Account, string>({
			query: (id) => `/accounts/${id}`,
			transformResponse: transformItemResponse,
			providesTags: (result, error, id) => [{ type: "Accounts", id }],
		}),

		getAccountsOptions: builder.query<AutocompleteOption[], void>({
			query: () => "/accounts?status=active",
			transformResponse: (response: any) => {
				const accounts = response.data || [];
				return accounts.map((acc: Account) => ({
					value: acc.id,
					label: acc.name,
					description: acc.code,
					group: acc.group,
					...acc,
				}));
			},
			providesTags: ["Accounts"],
		}),

		getAccountGroups: builder.query<AccountGroup[], void>({
			query: () => "/accountGroup",
			transformResponse: transformListResponse,
			providesTags: ["AccountGroups"],
		}),

		// 🆕 NEW ENDPOINT FOR NEXT CODE
		getNextAccountCode: builder.query<number, string>({
			query: (main_bk) => `/common/next-code?main_bk=${main_bk}`,
			transformResponse: (response: any) => {
				return response.data?.nextCode || 1;
			},
		}),

		createAccount: builder.mutation<Account, Partial<Account>>({
			query: (newAccount) => ({
				url: "/accounts",
				method: "POST",
				body: newAccount,
			}),
			transformResponse: transformItemResponse,
			invalidatesTags: ["Accounts"],
		}),

		updateAccount: builder.mutation<
			Account,
			{ id: string; data: Partial<Account> }
		>({
			query: ({ id, data }) => ({
				url: `/accounts/${id}`,
				method: "PUT",
				body: data,
			}),
			transformResponse: transformItemResponse,
			invalidatesTags: (result, error, { id }) => [
				{ type: "Accounts", id },
				"Accounts",
			],
		}),

		deleteAccount: builder.mutation<void, string>({
			query: (id) => ({
				url: `/accounts/${id}`,
				method: "DELETE",
			}),
			invalidatesTags: ["Accounts"],
		}),
	}),
});

export const {
	useGetAccountsQuery,
	useGetAccountByIdQuery,
	useGetAccountsOptionsQuery,
	useGetAccountGroupsQuery,
	useCreateAccountMutation,
	useUpdateAccountMutation,
	useDeleteAccountMutation,
	useGetNextAccountCodeQuery,
} = accountsApi;
