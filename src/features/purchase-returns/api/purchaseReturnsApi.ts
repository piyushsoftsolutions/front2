import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { PurchaseReturn } from "../types/purchaseReturnTypes";

// Mock data
const mockPurchaseReturns: PurchaseReturn[] = [
  {
    id: "1",
    returnNumber: "PR-001",
    returnDate: "2024-01-18",
    purchaseOrderId: "PO-001",
    supplierId: "1",
    supplierName: "ABC Suppliers Ltd",
    items: [
      { id: "1", productId: "P001", productName: "Product A", quantity: 10, rate: 100, amount: 1000 },
    ],
    reason: "Defective items received",
    status: "approved",
    createdAt: "2024-01-18T10:00:00Z",
    updatedAt: "2024-01-18T10:00:00Z",
  },
  {
    id: "2",
    returnNumber: "PR-002",
    returnDate: "2024-01-19",
    purchaseOrderId: "PO-002",
    supplierId: "2",
    supplierName: "XYZ Trading Co",
    items: [
      { id: "2", productId: "P003", productName: "Product C", quantity: 5, rate: 80, amount: 400 },
    ],
    reason: "Wrong specifications",
    status: "pending",
    createdAt: "2024-01-19T11:00:00Z",
    updatedAt: "2024-01-19T11:00:00Z",
  },
  {
    id: "3",
    returnNumber: "PR-003",
    returnDate: "2024-01-20",
    purchaseOrderId: "PO-003",
    supplierId: "3",
    supplierName: "Global Imports Inc",
    items: [
      { id: "3", productId: "P004", productName: "Product D", quantity: 8, rate: 200, amount: 1600 },
    ],
    reason: "Damaged during transit",
    status: "processed",
    createdAt: "2024-01-20T09:00:00Z",
    updatedAt: "2024-01-20T14:00:00Z",
  },
];

let purchaseReturnsData = [...mockPurchaseReturns];

export const purchaseReturnsApi = createApi({
  reducerPath: "purchaseReturnsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["PurchaseReturn"],
  endpoints: (builder) => ({
    getPurchaseReturns: builder.query<PurchaseReturn[], void>({
      queryFn: async () => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return { data: purchaseReturnsData };
      },
      providesTags: ["PurchaseReturn"],
    }),

    getPurchaseReturnById: builder.query<PurchaseReturn, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        const purchaseReturn = purchaseReturnsData.find((r) => r.id === id);
        if (!purchaseReturn) {
          return { error: { status: 404, data: "Purchase Return not found" } };
        }
        return { data: purchaseReturn };
      },
      providesTags: (_result, _error, id) => [{ type: "PurchaseReturn", id }],
    }),

    createPurchaseReturn: builder.mutation<PurchaseReturn, Partial<PurchaseReturn>>({
      queryFn: async (newReturn) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const purchaseReturn: PurchaseReturn = {
          id: String(purchaseReturnsData.length + 1),
          returnNumber: newReturn.returnNumber || `PR-${String(purchaseReturnsData.length + 1).padStart(3, "0")}`,
          returnDate: newReturn.returnDate || new Date().toISOString(),
          purchaseOrderId: newReturn.purchaseOrderId || "",
          supplierId: newReturn.supplierId || "",
          supplierName: newReturn.supplierName,
          items: newReturn.items || [],
          reason: newReturn.reason || "",
          status: newReturn.status || "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        purchaseReturnsData.push(purchaseReturn);
        return { data: purchaseReturn };
      },
      invalidatesTags: ["PurchaseReturn"],
    }),

    updatePurchaseReturn: builder.mutation<PurchaseReturn, { id: string } & Partial<PurchaseReturn>>({
      queryFn: async ({ id, ...updates }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const index = purchaseReturnsData.findIndex((r) => r.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Purchase Return not found" } };
        }
        const updatedReturn = {
          ...purchaseReturnsData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        purchaseReturnsData[index] = updatedReturn;
        return { data: updatedReturn };
      },
      invalidatesTags: (_result, _error, { id }) => [
        "PurchaseReturn",
        { type: "PurchaseReturn", id },
      ],
    }),

    deletePurchaseReturn: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const index = purchaseReturnsData.findIndex((r) => r.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Purchase Return not found" } };
        }
        purchaseReturnsData.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ["PurchaseReturn"],
    }),
  }),
});

export const {
  useGetPurchaseReturnsQuery,
  useGetPurchaseReturnByIdQuery,
  useCreatePurchaseReturnMutation,
  useUpdatePurchaseReturnMutation,
  useDeletePurchaseReturnMutation,
} = purchaseReturnsApi;
