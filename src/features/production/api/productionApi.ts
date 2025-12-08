import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Production, ProductionFormData, ProductionFilters, ProductionStats, BOMComponent } from '../types/productionTypes';
import { mockProductions } from '../../../services/mockData';

export const productionApi = createApi({
  reducerPath: 'productionApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Production'],
  endpoints: (builder) => ({
    getProductions: builder.query<Production[], ProductionFilters | void>({
      queryFn: async (filters) => {
        // Return mock data
        let filteredData = [...mockProductions];

        if (filters?.search) {
          const searchLower = filters.search.toLowerCase();
          filteredData = filteredData.filter(
            (p) =>
              p.productionNo.toLowerCase().includes(searchLower) ||
              p.batchNo.toLowerCase().includes(searchLower) ||
              p.supervisorName.toLowerCase().includes(searchLower)
          );
        }

        if (filters?.status && filters.status !== 'all') {
          filteredData = filteredData.filter((p) => p.status === filters.status);
        }

        if (filters?.shiftName) {
          filteredData = filteredData.filter((p) => p.shiftName === filters.shiftName);
        }

        return { data: filteredData };
      },
      providesTags: ['Production'],
    }),

    getProductionById: builder.query<Production, string>({
      queryFn: async (id) => {
        const production = mockProductions.find((p) => p.id === id);
        if (!production) {
          return { error: { status: 404, data: 'Production not found' } };
        }
        return { data: production };
      },
      providesTags: ['Production'],
    }),

    getProductionStats: builder.query<ProductionStats, ProductionFilters | void>({
      queryFn: async () => {
        const stats: ProductionStats = {
          totalProductions: mockProductions.length,
          completedProductions: mockProductions.filter((p) => p.status === 'completed').length,
          draftProductions: mockProductions.filter((p) => p.status === 'draft').length,
          totalProductionValue: mockProductions.reduce((sum, p) => sum + p.totalFinishedValue, 0),
          totalRawMaterialCost: mockProductions.reduce((sum, p) => sum + p.totalRawMaterialValue, 0),
          averageProductionCost: mockProductions.length > 0 
            ? mockProductions.reduce((sum, p) => sum + p.productionCost, 0) / mockProductions.length
            : 0,
        };
        return { data: stats };
      },
      providesTags: ['Production'],
    }),

    getProductBOM: builder.query<BOMComponent[], string>({
      queryFn: async (productId) => {
        // Return empty array for now - can be extended with BOM data
        return { data: [] };
      },
    }),

    createProduction: builder.mutation<Production, ProductionFormData>({
      queryFn: async (data) => {
        const newProduction: Production = {
          id: `PROD-${Date.now()}`,
          ...data,
          totalFinishedValue: data.finishedProducts.reduce((sum, item) => sum + item.amount, 0),
          totalRawMaterialValue: data.rawMaterialsConsumed.reduce((sum, item) => sum + item.amount, 0),
          totalAdditionalValue: data.additionalItems?.reduce((sum, item) => sum + item.amount, 0) || 0,
          productionCost: 
            data.rawMaterialsConsumed.reduce((sum, item) => sum + item.amount, 0) +
            (data.additionalItems?.reduce((sum, item) => sum + item.amount, 0) || 0),
          createdBy: 'USR-001',
          createdAt: new Date().toISOString(),
        };
        mockProductions.push(newProduction);
        return { data: newProduction };
      },
      invalidatesTags: ['Production'],
    }),

    updateProduction: builder.mutation<Production, { id: string; data: Partial<ProductionFormData> }>({
      queryFn: async ({ id, data }) => {
        const index = mockProductions.findIndex((p) => p.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Production not found' } };
        }
        const updated = { ...mockProductions[index], ...data };
        mockProductions[index] = updated;
        return { data: updated };
      },
      invalidatesTags: ['Production'],
    }),

    deleteProduction: builder.mutation<void, string>({
      queryFn: async (id) => {
        const index = mockProductions.findIndex((p) => p.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Production not found' } };
        }
        mockProductions.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ['Production'],
    }),

    getNextProductionNumber: builder.query<string, void>({
      queryFn: async () => {
        const lastNumber = mockProductions.length + 1;
        return { data: `PROD/2024/${String(lastNumber).padStart(3, '0')}` };
      },
    }),
  }),
});

export const {
  useGetProductionsQuery,
  useGetProductionByIdQuery,
  useGetProductionStatsQuery,
  useGetProductBOMQuery,
  useCreateProductionMutation,
  useUpdateProductionMutation,
  useDeleteProductionMutation,
  useGetNextProductionNumberQuery,
} = productionApi;
