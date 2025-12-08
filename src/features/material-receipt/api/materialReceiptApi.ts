import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { MaterialReceipt } from "../types/materialReceiptTypes";

// Mock data
const mockMaterialReceipts: MaterialReceipt[] = [
  {
    id: "1",
    mrnNumber: "MRN-001",
    receiptDate: "2024-01-20",
    poNumber: "PO-001",
    supplierId: "1",
    supplierName: "ABC Suppliers Ltd",
    invoiceNumber: "INV-2024-001",
    invoiceDate: "2024-01-18",
    vehicleNumber: "GJ-01-AB-1234",
    driverName: "Ramesh Kumar",
    warehouseLocation: "main",
    receivedBy: "John Doe",
    status: "approved",
    createdAt: "2024-01-20T10:00:00Z",
    updatedAt: "2024-01-20T14:30:00Z",
  },
  {
    id: "2",
    mrnNumber: "MRN-002",
    receiptDate: "2024-01-21",
    poNumber: "PO-002",
    supplierId: "2",
    supplierName: "XYZ Trading Co",
    invoiceNumber: "INV-2024-002",
    invoiceDate: "2024-01-19",
    vehicleNumber: "MH-02-CD-5678",
    driverName: "Suresh Patel",
    warehouseLocation: "warehouse_a",
    receivedBy: "Jane Smith",
    status: "pending_qc",
    createdAt: "2024-01-21T09:00:00Z",
    updatedAt: "2024-01-21T09:00:00Z",
  },
  {
    id: "3",
    mrnNumber: "MRN-003",
    receiptDate: "2024-01-22",
    poNumber: "PO-003",
    supplierId: "3",
    supplierName: "Global Imports Inc",
    invoiceNumber: "INV-2024-003",
    invoiceDate: "2024-01-20",
    vehicleNumber: "RJ-03-EF-9012",
    warehouseLocation: "warehouse_b",
    receivedBy: "Bob Johnson",
    status: "draft",
    createdAt: "2024-01-22T11:00:00Z",
    updatedAt: "2024-01-22T11:00:00Z",
  },
];

let materialReceiptsData = [...mockMaterialReceipts];

export const materialReceiptApi = createApi({
  reducerPath: "materialReceiptApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["MaterialReceipt"],
  endpoints: (builder) => ({
    getMaterialReceipts: builder.query<MaterialReceipt[], void>({
      queryFn: async () => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return { data: materialReceiptsData };
      },
      providesTags: ["MaterialReceipt"],
    }),

    getMaterialReceiptById: builder.query<MaterialReceipt, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        const materialReceipt = materialReceiptsData.find((m) => m.id === id);
        if (!materialReceipt) {
          return { error: { status: 404, data: "Material Receipt not found" } };
        }
        return { data: materialReceipt };
      },
      providesTags: (_result, _error, id) => [{ type: "MaterialReceipt", id }],
    }),

    createMaterialReceipt: builder.mutation<MaterialReceipt, Partial<MaterialReceipt>>({
      queryFn: async (newReceipt) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const materialReceipt: MaterialReceipt = {
          id: String(materialReceiptsData.length + 1),
          mrnNumber: newReceipt.mrnNumber || `MRN-${String(materialReceiptsData.length + 1).padStart(3, "0")}`,
          receiptDate: newReceipt.receiptDate || new Date().toISOString().split("T")[0],
          poNumber: newReceipt.poNumber || "",
          supplierId: newReceipt.supplierId || "",
          supplierName: newReceipt.supplierName,
          invoiceNumber: newReceipt.invoiceNumber || "",
          invoiceDate: newReceipt.invoiceDate || new Date().toISOString().split("T")[0],
          vehicleNumber: newReceipt.vehicleNumber,
          driverName: newReceipt.driverName,
          warehouseLocation: newReceipt.warehouseLocation || "",
          receivedBy: newReceipt.receivedBy || "",
          status: newReceipt.status || "draft",
          remarks: newReceipt.remarks,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        materialReceiptsData.push(materialReceipt);
        return { data: materialReceipt };
      },
      invalidatesTags: ["MaterialReceipt"],
    }),

    updateMaterialReceipt: builder.mutation<MaterialReceipt, { id: string } & Partial<MaterialReceipt>>({
      queryFn: async ({ id, ...updates }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const index = materialReceiptsData.findIndex((m) => m.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Material Receipt not found" } };
        }
        const updatedReceipt = {
          ...materialReceiptsData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        materialReceiptsData[index] = updatedReceipt;
        return { data: updatedReceipt };
      },
      invalidatesTags: (_result, _error, { id }) => [
        "MaterialReceipt",
        { type: "MaterialReceipt", id },
      ],
    }),

    deleteMaterialReceipt: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const index = materialReceiptsData.findIndex((m) => m.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Material Receipt not found" } };
        }
        materialReceiptsData.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ["MaterialReceipt"],
    }),
  }),
});

export const {
  useGetMaterialReceiptsQuery,
  useGetMaterialReceiptByIdQuery,
  useCreateMaterialReceiptMutation,
  useUpdateMaterialReceiptMutation,
  useDeleteMaterialReceiptMutation,
} = materialReceiptApi;
