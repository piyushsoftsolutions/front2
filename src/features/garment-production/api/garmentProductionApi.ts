import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  CuttingPlan,
  MarkerPlanning,
  LayPlanning,
  FabricIssue,
  GarmentProductionEntry,
  ProductionOperation,
  FabricType,
} from '../types/garmentTypes';

const STORAGE_KEYS = {
  CUTTING_PLANS: 'garment_cutting_plans',
  MARKER_PLANNING: 'garment_marker_planning',
  LAY_PLANNING: 'garment_lay_planning',
  FABRIC_ISSUES: 'garment_fabric_issues',
  PRODUCTIONS: 'garment_productions',
  PRODUCTION_OPERATIONS: 'garment_production_operations',
  FABRICS: 'garment_fabrics',
};

export const garmentProductionApi = createApi({
  reducerPath: 'garmentProductionApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: [
    'CuttingPlan',
    'MarkerPlanning',
    'LayPlanning',
    'FabricIssue',
    'GarmentProduction',
    'ProductionOperation',
    'FabricType',
  ],
  endpoints: (builder) => ({
    // Cutting Plans
    getCuttingPlans: builder.query<CuttingPlan[], void>({
      queryFn: async () => {
        const data = localStorage.getItem(STORAGE_KEYS.CUTTING_PLANS);
        return { data: data ? JSON.parse(data) : [] };
      },
      providesTags: ['CuttingPlan'],
    }),
    getCuttingPlan: builder.query<CuttingPlan, string>({
      queryFn: async (id) => {
        const data = localStorage.getItem(STORAGE_KEYS.CUTTING_PLANS);
        const plans = data ? JSON.parse(data) : [];
        const plan = plans.find((p: CuttingPlan) => p.id === id);
        return { data: plan };
      },
      providesTags: ['CuttingPlan'],
    }),
    createCuttingPlan: builder.mutation<CuttingPlan, Partial<CuttingPlan>>({
      queryFn: async (newPlan) => {
        const data = localStorage.getItem(STORAGE_KEYS.CUTTING_PLANS);
        const plans = data ? JSON.parse(data) : [];
        const plan = {
          ...newPlan,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        plans.push(plan);
        localStorage.setItem(STORAGE_KEYS.CUTTING_PLANS, JSON.stringify(plans));
        return { data: plan };
      },
      invalidatesTags: ['CuttingPlan'],
    }),
    updateCuttingPlan: builder.mutation<CuttingPlan, CuttingPlan>({
      queryFn: async (updatedPlan) => {
        const data = localStorage.getItem(STORAGE_KEYS.CUTTING_PLANS);
        const plans = data ? JSON.parse(data) : [];
        const index = plans.findIndex((p: CuttingPlan) => p.id === updatedPlan.id);
        if (index !== -1) {
          plans[index] = updatedPlan;
          localStorage.setItem(STORAGE_KEYS.CUTTING_PLANS, JSON.stringify(plans));
        }
        return { data: updatedPlan };
      },
      invalidatesTags: ['CuttingPlan'],
    }),
    deleteCuttingPlan: builder.mutation<void, string>({
      queryFn: async (id) => {
        const data = localStorage.getItem(STORAGE_KEYS.CUTTING_PLANS);
        const plans = data ? JSON.parse(data) : [];
        const filtered = plans.filter((p: CuttingPlan) => p.id !== id);
        localStorage.setItem(STORAGE_KEYS.CUTTING_PLANS, JSON.stringify(filtered));
        return { data: undefined };
      },
      invalidatesTags: ['CuttingPlan'],
    }),

    // Marker Planning
    getMarkerPlannings: builder.query<MarkerPlanning[], void>({
      queryFn: async () => {
        const data = localStorage.getItem(STORAGE_KEYS.MARKER_PLANNING);
        return { data: data ? JSON.parse(data) : [] };
      },
      providesTags: ['MarkerPlanning'],
    }),
    createMarkerPlanning: builder.mutation<MarkerPlanning, Partial<MarkerPlanning>>({
      queryFn: async (newMarker) => {
        const data = localStorage.getItem(STORAGE_KEYS.MARKER_PLANNING);
        const markers = data ? JSON.parse(data) : [];
        const marker = {
          ...newMarker,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        markers.push(marker);
        localStorage.setItem(STORAGE_KEYS.MARKER_PLANNING, JSON.stringify(markers));
        return { data: marker };
      },
      invalidatesTags: ['MarkerPlanning'],
    }),
    updateMarkerPlanning: builder.mutation<MarkerPlanning, MarkerPlanning>({
      queryFn: async (updatedMarker) => {
        const data = localStorage.getItem(STORAGE_KEYS.MARKER_PLANNING);
        const markers = data ? JSON.parse(data) : [];
        const index = markers.findIndex((m: MarkerPlanning) => m.id === updatedMarker.id);
        if (index !== -1) {
          markers[index] = updatedMarker;
          localStorage.setItem(STORAGE_KEYS.MARKER_PLANNING, JSON.stringify(markers));
        }
        return { data: updatedMarker };
      },
      invalidatesTags: ['MarkerPlanning'],
    }),

    // Lay Planning
    getLayPlannings: builder.query<LayPlanning[], void>({
      queryFn: async () => {
        const data = localStorage.getItem(STORAGE_KEYS.LAY_PLANNING);
        return { data: data ? JSON.parse(data) : [] };
      },
      providesTags: ['LayPlanning'],
    }),
    createLayPlanning: builder.mutation<LayPlanning, Partial<LayPlanning>>({
      queryFn: async (newLay) => {
        const data = localStorage.getItem(STORAGE_KEYS.LAY_PLANNING);
        const lays = data ? JSON.parse(data) : [];
        const lay = {
          ...newLay,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        lays.push(lay);
        localStorage.setItem(STORAGE_KEYS.LAY_PLANNING, JSON.stringify(lays));
        return { data: lay };
      },
      invalidatesTags: ['LayPlanning'],
    }),
    updateLayPlanning: builder.mutation<LayPlanning, LayPlanning>({
      queryFn: async (updatedLay) => {
        const data = localStorage.getItem(STORAGE_KEYS.LAY_PLANNING);
        const lays = data ? JSON.parse(data) : [];
        const index = lays.findIndex((l: LayPlanning) => l.id === updatedLay.id);
        if (index !== -1) {
          lays[index] = updatedLay;
          localStorage.setItem(STORAGE_KEYS.LAY_PLANNING, JSON.stringify(lays));
        }
        return { data: updatedLay };
      },
      invalidatesTags: ['LayPlanning'],
    }),

    // Fabric Issue
    getFabricIssues: builder.query<FabricIssue[], void>({
      queryFn: async () => {
        const data = localStorage.getItem(STORAGE_KEYS.FABRIC_ISSUES);
        return { data: data ? JSON.parse(data) : [] };
      },
      providesTags: ['FabricIssue'],
    }),
    createFabricIssue: builder.mutation<FabricIssue, Partial<FabricIssue>>({
      queryFn: async (newIssue) => {
        const data = localStorage.getItem(STORAGE_KEYS.FABRIC_ISSUES);
        const issues = data ? JSON.parse(data) : [];
        const issue = {
          ...newIssue,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        issues.push(issue);
        localStorage.setItem(STORAGE_KEYS.FABRIC_ISSUES, JSON.stringify(issues));
        return { data: issue };
      },
      invalidatesTags: ['FabricIssue'],
    }),
    updateFabricIssue: builder.mutation<FabricIssue, FabricIssue>({
      queryFn: async (updatedIssue) => {
        const data = localStorage.getItem(STORAGE_KEYS.FABRIC_ISSUES);
        const issues = data ? JSON.parse(data) : [];
        const index = issues.findIndex((i: FabricIssue) => i.id === updatedIssue.id);
        if (index !== -1) {
          issues[index] = updatedIssue;
          localStorage.setItem(STORAGE_KEYS.FABRIC_ISSUES, JSON.stringify(issues));
        }
        return { data: updatedIssue };
      },
      invalidatesTags: ['FabricIssue'],
    }),

    // Garment Production
    getGarmentProductions: builder.query<GarmentProductionEntry[], void>({
      queryFn: async () => {
        const data = localStorage.getItem(STORAGE_KEYS.PRODUCTIONS);
        return { data: data ? JSON.parse(data) : [] };
      },
      providesTags: ['GarmentProduction'],
    }),
    createGarmentProduction: builder.mutation<GarmentProductionEntry, Partial<GarmentProductionEntry>>({
      queryFn: async (newProduction) => {
        const data = localStorage.getItem(STORAGE_KEYS.PRODUCTIONS);
        const productions = data ? JSON.parse(data) : [];
        const production = {
          ...newProduction,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        productions.push(production);
        localStorage.setItem(STORAGE_KEYS.PRODUCTIONS, JSON.stringify(productions));
        return { data: production };
      },
      invalidatesTags: ['GarmentProduction'],
    }),
    updateGarmentProduction: builder.mutation<GarmentProductionEntry, GarmentProductionEntry>({
      queryFn: async (updatedProduction) => {
        const data = localStorage.getItem(STORAGE_KEYS.PRODUCTIONS);
        const productions = data ? JSON.parse(data) : [];
        const index = productions.findIndex((p: GarmentProductionEntry) => p.id === updatedProduction.id);
        if (index !== -1) {
          productions[index] = updatedProduction;
          localStorage.setItem(STORAGE_KEYS.PRODUCTIONS, JSON.stringify(productions));
        }
        return { data: updatedProduction };
      },
      invalidatesTags: ['GarmentProduction'],
    }),
    deleteGarmentProduction: builder.mutation<void, string>({
      queryFn: async (id) => {
        const data = localStorage.getItem(STORAGE_KEYS.PRODUCTIONS);
        const productions = data ? JSON.parse(data) : [];
        const filtered = productions.filter((p: GarmentProductionEntry) => p.id !== id);
        localStorage.setItem(STORAGE_KEYS.PRODUCTIONS, JSON.stringify(filtered));
        return { data: undefined };
      },
      invalidatesTags: ['GarmentProduction'],
    }),

    // Production Operations
    getProductionOperations: builder.query<ProductionOperation[], void>({
      queryFn: async () => {
        const data = localStorage.getItem(STORAGE_KEYS.PRODUCTION_OPERATIONS);
        return { data: data ? JSON.parse(data) : [] };
      },
      providesTags: ['ProductionOperation'],
    }),
    createProductionOperation: builder.mutation<ProductionOperation, Partial<ProductionOperation>>({
      queryFn: async (newOperation) => {
        const data = localStorage.getItem(STORAGE_KEYS.PRODUCTION_OPERATIONS);
        const operations = data ? JSON.parse(data) : [];
        const operation = {
          ...newOperation,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        operations.push(operation);
        localStorage.setItem(STORAGE_KEYS.PRODUCTION_OPERATIONS, JSON.stringify(operations));
        return { data: operation };
      },
      invalidatesTags: ['ProductionOperation'],
    }),
    updateProductionOperation: builder.mutation<ProductionOperation, ProductionOperation>({
      queryFn: async (updatedOperation) => {
        const data = localStorage.getItem(STORAGE_KEYS.PRODUCTION_OPERATIONS);
        const operations = data ? JSON.parse(data) : [];
        const index = operations.findIndex((o: ProductionOperation) => o.id === updatedOperation.id);
        if (index !== -1) {
          operations[index] = updatedOperation;
          localStorage.setItem(STORAGE_KEYS.PRODUCTION_OPERATIONS, JSON.stringify(operations));
        }
        return { data: updatedOperation };
      },
      invalidatesTags: ['ProductionOperation'],
    }),
    deleteProductionOperation: builder.mutation<void, string>({
      queryFn: async (id) => {
        const data = localStorage.getItem(STORAGE_KEYS.PRODUCTION_OPERATIONS);
        const operations = data ? JSON.parse(data) : [];
        const filtered = operations.filter((o: ProductionOperation) => o.id !== id);
        localStorage.setItem(STORAGE_KEYS.PRODUCTION_OPERATIONS, JSON.stringify(filtered));
        return { data: undefined };
      },
      invalidatesTags: ['ProductionOperation'],
    }),

    // Fabric Types
    getFabricTypes: builder.query<FabricType[], void>({
      queryFn: async () => {
        const data = localStorage.getItem(STORAGE_KEYS.FABRICS);
        return { data: data ? JSON.parse(data) : [] };
      },
      providesTags: ['FabricType'],
    }),
    createFabricType: builder.mutation<FabricType, Partial<FabricType>>({
      queryFn: async (newFabric) => {
        const data = localStorage.getItem(STORAGE_KEYS.FABRICS);
        const fabrics = data ? JSON.parse(data) : [];
        const fabric = {
          ...newFabric,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        fabrics.push(fabric);
        localStorage.setItem(STORAGE_KEYS.FABRICS, JSON.stringify(fabrics));
        return { data: fabric };
      },
      invalidatesTags: ['FabricType'],
    }),
    updateFabricType: builder.mutation<FabricType, FabricType>({
      queryFn: async (updatedFabric) => {
        const data = localStorage.getItem(STORAGE_KEYS.FABRICS);
        const fabrics = data ? JSON.parse(data) : [];
        const index = fabrics.findIndex((f: FabricType) => f.id === updatedFabric.id);
        if (index !== -1) {
          fabrics[index] = updatedFabric;
          localStorage.setItem(STORAGE_KEYS.FABRICS, JSON.stringify(fabrics));
        }
        return { data: updatedFabric };
      },
      invalidatesTags: ['FabricType'],
    }),
    deleteFabricType: builder.mutation<void, string>({
      queryFn: async (id) => {
        const data = localStorage.getItem(STORAGE_KEYS.FABRICS);
        const fabrics = data ? JSON.parse(data) : [];
        const filtered = fabrics.filter((f: FabricType) => f.id !== id);
        localStorage.setItem(STORAGE_KEYS.FABRICS, JSON.stringify(filtered));
        return { data: undefined };
      },
      invalidatesTags: ['FabricType'],
    }),
  }),
});

export const {
  useGetCuttingPlansQuery,
  useGetCuttingPlanQuery,
  useCreateCuttingPlanMutation,
  useUpdateCuttingPlanMutation,
  useDeleteCuttingPlanMutation,
  useGetMarkerPlanningsQuery,
  useCreateMarkerPlanningMutation,
  useUpdateMarkerPlanningMutation,
  useGetLayPlanningsQuery,
  useCreateLayPlanningMutation,
  useUpdateLayPlanningMutation,
  useGetFabricIssuesQuery,
  useCreateFabricIssueMutation,
  useUpdateFabricIssueMutation,
  useGetGarmentProductionsQuery,
  useCreateGarmentProductionMutation,
  useUpdateGarmentProductionMutation,
  useDeleteGarmentProductionMutation,
  useGetProductionOperationsQuery,
  useCreateProductionOperationMutation,
  useUpdateProductionOperationMutation,
  useDeleteProductionOperationMutation,
  useGetFabricTypesQuery,
  useCreateFabricTypeMutation,
  useUpdateFabricTypeMutation,
  useDeleteFabricTypeMutation,
} = garmentProductionApi;