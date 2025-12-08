import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery, transformListResponse, transformItemResponse } from '../../../services/apiUtils';
import { USE_MOCK_DATA } from '../../../config/api';
import { mockCompaniesApi } from './companiesMockData';
import type { Company, AutocompleteOption } from '../../../app/types';

export const companiesApi = createApi({
  reducerPath: 'companiesApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Companies'],
  endpoints: (builder) => ({
    getCompanies: builder.query<Company[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            const data = await mockCompaniesApi.getAll();
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/companies',
      transformResponse: USE_MOCK_DATA ? undefined : transformListResponse,
      providesTags: ['Companies'],
    }),

    getCompanyById: builder.query<Company, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            const data = await mockCompaniesApi.getById(id);
            if (!data) {
              return { error: { status: 404, data: 'Company not found' } };
            }
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : (id) => `/companies/${id}`,
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      providesTags: (result, error, id) => [{ type: 'Companies', id }],
    }),

    getCompaniesOptions: builder.query<AutocompleteOption[], void>({
      queryFn: USE_MOCK_DATA
        ? async () => {
            const companies = await mockCompaniesApi.getActive();
            const options = companies.map((c: Company) => ({
              value: c.id,
              label: c.displayName,
              description: `${c.code} - ${c.city}, ${c.state}`,
              group: c.type,
              ...c
            }));
            return { data: options };
          }
        : undefined,
      query: USE_MOCK_DATA ? undefined : () => '/companies?status=active',
      transformResponse: USE_MOCK_DATA
        ? undefined
        : (response: any) => {
            const companies = response.data || [];
            return companies.map((c: Company) => ({
              value: c.id,
              label: c.displayName,
              description: `${c.code} - ${c.city}, ${c.state}`,
              group: c.type,
              ...c
            }));
          },
      providesTags: ['Companies'],
    }),

    createCompany: builder.mutation<Company, Partial<Company>>({
      queryFn: USE_MOCK_DATA
        ? async (newCompany) => {
            const data = await mockCompaniesApi.create(newCompany);
            return { data };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : (newCompany) => ({
            url: '/companies',
            method: 'POST',
            body: newCompany,
          }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: ['Companies'],
    }),

    updateCompany: builder.mutation<Company, { id: string; data: Partial<Company> }>({
      queryFn: USE_MOCK_DATA
        ? async ({ id, data }) => {
            const result = await mockCompaniesApi.update(id, data);
            return { data: result };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : ({ id, data }) => ({
            url: `/companies/${id}`,
            method: 'PUT',
            body: data,
          }),
      transformResponse: USE_MOCK_DATA ? undefined : transformItemResponse,
      invalidatesTags: (result, error, { id }) => [{ type: 'Companies', id }, 'Companies'],
    }),

    deleteCompany: builder.mutation<void, string>({
      queryFn: USE_MOCK_DATA
        ? async (id) => {
            await mockCompaniesApi.delete(id);
            return { data: undefined };
          }
        : undefined,
      query: USE_MOCK_DATA
        ? undefined
        : (id) => ({
            url: `/companies/${id}`,
            method: 'DELETE',
          }),
      invalidatesTags: ['Companies'],
    }),
  }),
});

export const {
  useGetCompaniesQuery,
  useGetCompanyByIdQuery,
  useGetCompaniesOptionsQuery,
  useCreateCompanyMutation,
  useUpdateCompanyMutation,
  useDeleteCompanyMutation,
} = companiesApi;