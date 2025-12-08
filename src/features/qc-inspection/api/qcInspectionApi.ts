import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { QCInspection } from "../types/qcInspectionTypes";

// Mock data
const mockQCInspections: QCInspection[] = [
  {
    id: "1",
    inspectionNumber: "QC-001",
    inspectionDate: "2024-01-20",
    mrnNumber: "MRN-001",
    supplierId: "1",
    supplierName: "ABC Suppliers Ltd",
    productId: "P001",
    productName: "Product A",
    batchNumber: "BATCH-2024-001",
    quantityInspected: 100,
    quantityApproved: 95,
    quantityRejected: 5,
    inspectedBy: "John Inspector",
    status: "approved",
    remarks: "Good quality, minor defects in 5 units",
    createdAt: "2024-01-20T11:00:00Z",
    updatedAt: "2024-01-20T15:00:00Z",
  },
  {
    id: "2",
    inspectionNumber: "QC-002",
    inspectionDate: "2024-01-21",
    mrnNumber: "MRN-002",
    supplierId: "2",
    supplierName: "XYZ Trading Co",
    productId: "P002",
    productName: "Product B",
    batchNumber: "BATCH-2024-002",
    quantityInspected: 50,
    quantityApproved: 50,
    quantityRejected: 0,
    inspectedBy: "Jane QC",
    status: "approved",
    remarks: "Perfect quality, no defects",
    createdAt: "2024-01-21T10:00:00Z",
    updatedAt: "2024-01-21T14:00:00Z",
  },
  {
    id: "3",
    inspectionNumber: "QC-003",
    inspectionDate: "2024-01-22",
    mrnNumber: "MRN-003",
    supplierId: "3",
    supplierName: "Global Imports Inc",
    productId: "P003",
    productName: "Product C",
    batchNumber: "BATCH-2024-003",
    quantityInspected: 80,
    quantityApproved: 0,
    quantityRejected: 80,
    inspectedBy: "Bob Quality",
    status: "rejected",
    remarks: "Major quality issues - entire batch rejected",
    createdAt: "2024-01-22T09:00:00Z",
    updatedAt: "2024-01-22T16:00:00Z",
  },
];

let qcInspectionsData = [...mockQCInspections];

export const qcInspectionApi = createApi({
  reducerPath: "qcInspectionApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["QCInspection"],
  endpoints: (builder) => ({
    getQCInspections: builder.query<QCInspection[], void>({
      queryFn: async () => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return { data: qcInspectionsData };
      },
      providesTags: ["QCInspection"],
    }),

    getQCInspectionById: builder.query<QCInspection, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        const qcInspection = qcInspectionsData.find((q) => q.id === id);
        if (!qcInspection) {
          return { error: { status: 404, data: "QC Inspection not found" } };
        }
        return { data: qcInspection };
      },
      providesTags: (_result, _error, id) => [{ type: "QCInspection", id }],
    }),

    createQCInspection: builder.mutation<QCInspection, Partial<QCInspection>>({
      queryFn: async (newInspection) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const qcInspection: QCInspection = {
          id: String(qcInspectionsData.length + 1),
          inspectionNumber: newInspection.inspectionNumber || `QC-${String(qcInspectionsData.length + 1).padStart(3, "0")}`,
          inspectionDate: newInspection.inspectionDate || new Date().toISOString().split("T")[0],
          mrnNumber: newInspection.mrnNumber || "",
          supplierId: newInspection.supplierId || "",
          supplierName: newInspection.supplierName,
          productId: newInspection.productId || "",
          productName: newInspection.productName,
          batchNumber: newInspection.batchNumber || "",
          quantityInspected: newInspection.quantityInspected || 0,
          quantityApproved: newInspection.quantityApproved || 0,
          quantityRejected: newInspection.quantityRejected || 0,
          inspectedBy: newInspection.inspectedBy || "",
          status: newInspection.status || "pending",
          remarks: newInspection.remarks,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        qcInspectionsData.push(qcInspection);
        return { data: qcInspection };
      },
      invalidatesTags: ["QCInspection"],
    }),

    updateQCInspection: builder.mutation<QCInspection, { id: string } & Partial<QCInspection>>({
      queryFn: async ({ id, ...updates }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const index = qcInspectionsData.findIndex((q) => q.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "QC Inspection not found" } };
        }
        const updatedInspection = {
          ...qcInspectionsData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        qcInspectionsData[index] = updatedInspection;
        return { data: updatedInspection };
      },
      invalidatesTags: (_result, _error, { id }) => [
        "QCInspection",
        { type: "QCInspection", id },
      ],
    }),

    deleteQCInspection: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const index = qcInspectionsData.findIndex((q) => q.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "QC Inspection not found" } };
        }
        qcInspectionsData.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ["QCInspection"],
    }),
  }),
});

export const {
  useGetQCInspectionsQuery,
  useGetQCInspectionByIdQuery,
  useCreateQCInspectionMutation,
  useUpdateQCInspectionMutation,
  useDeleteQCInspectionMutation,
} = qcInspectionApi;
