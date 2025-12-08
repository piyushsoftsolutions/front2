import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { PurchaseOrder } from "../types/purchaseOrderTypes";

// Mock data
const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: "1",
    poNumber: "PO-001",
    orderDate: "2024-01-15",
    supplierId: "1",
    supplierName: "ABC Suppliers Ltd",
    items: [
      { id: "1", productId: "P001", productName: "Product A", quantity: 50, rate: 100, amount: 5000 },
      { id: "2", productId: "P002", productName: "Product B", quantity: 30, rate: 150, amount: 4500 },
    ],
    subtotal: 9500,
    tax: 1710,
    totalAmount: 11210,
    expectedDate: "2024-01-30",
    paymentTerms: "net_30",
    status: "approved",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    poNumber: "PO-002",
    orderDate: "2024-01-16",
    supplierId: "2",
    supplierName: "XYZ Trading Co",
    items: [
      { id: "3", productId: "P003", productName: "Product C", quantity: 100, rate: 80, amount: 8000 },
    ],
    subtotal: 8000,
    tax: 1440,
    totalAmount: 9440,
    expectedDate: "2024-02-05",
    paymentTerms: "net_45",
    status: "sent",
    createdAt: "2024-01-16T11:00:00Z",
    updatedAt: "2024-01-16T11:00:00Z",
  },
  {
    id: "3",
    poNumber: "PO-003",
    orderDate: "2024-01-17",
    supplierId: "3",
    supplierName: "Global Imports Inc",
    items: [
      { id: "4", productId: "P001", productName: "Product A", quantity: 75, rate: 100, amount: 7500 },
      { id: "5", productId: "P004", productName: "Product D", quantity: 40, rate: 200, amount: 8000 },
    ],
    subtotal: 15500,
    tax: 2790,
    totalAmount: 18290,
    expectedDate: "2024-02-10",
    paymentTerms: "net_60",
    status: "pending",
    createdAt: "2024-01-17T09:00:00Z",
    updatedAt: "2024-01-17T09:00:00Z",
  },
];

let purchaseOrdersData = [...mockPurchaseOrders];

export const purchaseOrdersApi = createApi({
  reducerPath: "purchaseOrdersApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["PurchaseOrder"],
  endpoints: (builder) => ({
    getPurchaseOrders: builder.query<PurchaseOrder[], void>({
      queryFn: async () => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300));
        return { data: purchaseOrdersData };
      },
      providesTags: ["PurchaseOrder"],
    }),

    getPurchaseOrderById: builder.query<PurchaseOrder, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        const order = purchaseOrdersData.find((o) => o.id === id);
        if (!order) {
          return { error: { status: 404, data: "Purchase Order not found" } };
        }
        return { data: order };
      },
      providesTags: (_result, _error, id) => [{ type: "PurchaseOrder", id }],
    }),

    createPurchaseOrder: builder.mutation<PurchaseOrder, Partial<PurchaseOrder>>({
      queryFn: async (newOrder) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const order: PurchaseOrder = {
          id: String(purchaseOrdersData.length + 1),
          poNumber: newOrder.poNumber || `PO-${String(purchaseOrdersData.length + 1).padStart(3, "0")}`,
          orderDate: newOrder.orderDate || new Date().toISOString(),
          supplierId: newOrder.supplierId || "",
          supplierName: newOrder.supplierName,
          items: newOrder.items || [],
          subtotal: newOrder.subtotal || 0,
          tax: newOrder.tax || 0,
          totalAmount: newOrder.totalAmount || 0,
          expectedDate: newOrder.expectedDate,
          paymentTerms: newOrder.paymentTerms,
          status: newOrder.status || "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        purchaseOrdersData.push(order);
        return { data: order };
      },
      invalidatesTags: ["PurchaseOrder"],
    }),

    updatePurchaseOrder: builder.mutation<PurchaseOrder, { id: string } & Partial<PurchaseOrder>>({
      queryFn: async ({ id, ...updates }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const index = purchaseOrdersData.findIndex((o) => o.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Purchase Order not found" } };
        }
        const updatedOrder = {
          ...purchaseOrdersData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        purchaseOrdersData[index] = updatedOrder;
        return { data: updatedOrder };
      },
      invalidatesTags: (_result, _error, { id }) => [
        "PurchaseOrder",
        { type: "PurchaseOrder", id },
      ],
    }),

    deletePurchaseOrder: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const index = purchaseOrdersData.findIndex((o) => o.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Purchase Order not found" } };
        }
        purchaseOrdersData.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ["PurchaseOrder"],
    }),
  }),
});

export const {
  useGetPurchaseOrdersQuery,
  useGetPurchaseOrderByIdQuery,
  useCreatePurchaseOrderMutation,
  useUpdatePurchaseOrderMutation,
  useDeletePurchaseOrderMutation,
} = purchaseOrdersApi;
