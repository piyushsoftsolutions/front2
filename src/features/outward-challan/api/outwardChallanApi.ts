import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { OutwardChallan } from "../types/outwardChallanTypes";

// Mock data
const mockOutwardChallans: OutwardChallan[] = [
  {
    id: "1",
    challanNumber: "OC-001",
    challanDate: "2024-01-15",
    salesOrderId: "SO-001",
    customerId: "1",
    customerName: "Acme Corp",
    items: [
      { id: "1", productId: "P001", productName: "Product A", quantity: 10 },
      { id: "2", productId: "P002", productName: "Product B", quantity: 5 },
    ],
    status: "dispatched",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    challanNumber: "OC-002",
    challanDate: "2024-01-16",
    salesOrderId: "SO-002",
    customerId: "2",
    customerName: "TechStart Inc",
    items: [
      { id: "3", productId: "P003", productName: "Product C", quantity: 15 },
    ],
    status: "delivered",
    createdAt: "2024-01-16T11:00:00Z",
    updatedAt: "2024-01-16T14:00:00Z",
  },
  {
    id: "3",
    challanNumber: "OC-003",
    challanDate: "2024-01-17",
    salesOrderId: "SO-003",
    customerId: "3",
    customerName: "Global Traders",
    items: [
      { id: "4", productId: "P001", productName: "Product A", quantity: 20 },
      { id: "5", productId: "P004", productName: "Product D", quantity: 8 },
    ],
    status: "pending",
    createdAt: "2024-01-17T09:00:00Z",
    updatedAt: "2024-01-17T09:00:00Z",
  },
];

let outwardChallansData = [...mockOutwardChallans];

export const outwardChallanApi = createApi({
  reducerPath: "outwardChallanApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["OutwardChallan"],
  endpoints: (builder) => ({
    getOutwardChallans: builder.query<OutwardChallan[], void>({
      queryFn: async () => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300));
        return { data: outwardChallansData };
      },
      providesTags: ["OutwardChallan"],
    }),

    getOutwardChallanById: builder.query<OutwardChallan, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        const challan = outwardChallansData.find((c) => c.id === id);
        if (!challan) {
          return { error: { status: 404, data: "Outward Challan not found" } };
        }
        return { data: challan };
      },
      providesTags: (_result, _error, id) => [{ type: "OutwardChallan", id }],
    }),

    createOutwardChallan: builder.mutation<OutwardChallan, Partial<OutwardChallan>>({
      queryFn: async (newChallan) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const challan: OutwardChallan = {
          id: String(outwardChallansData.length + 1),
          challanNumber: newChallan.challanNumber || `OC-${String(outwardChallansData.length + 1).padStart(3, "0")}`,
          challanDate: newChallan.challanDate || new Date().toISOString(),
          salesOrderId: newChallan.salesOrderId || "",
          customerId: newChallan.customerId || "",
          customerName: newChallan.customerName,
          items: newChallan.items || [],
          status: newChallan.status || "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        outwardChallansData.push(challan);
        return { data: challan };
      },
      invalidatesTags: ["OutwardChallan"],
    }),

    updateOutwardChallan: builder.mutation<OutwardChallan, { id: string } & Partial<OutwardChallan>>({
      queryFn: async ({ id, ...updates }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const index = outwardChallansData.findIndex((c) => c.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Outward Challan not found" } };
        }
        const updatedChallan = {
          ...outwardChallansData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        outwardChallansData[index] = updatedChallan;
        return { data: updatedChallan };
      },
      invalidatesTags: (_result, _error, { id }) => [
        "OutwardChallan",
        { type: "OutwardChallan", id },
      ],
    }),

    deleteOutwardChallan: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const index = outwardChallansData.findIndex((c) => c.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Outward Challan not found" } };
        }
        outwardChallansData.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ["OutwardChallan"],
    }),
  }),
});

export const {
  useGetOutwardChallansQuery,
  useGetOutwardChallanByIdQuery,
  useCreateOutwardChallanMutation,
  useUpdateOutwardChallanMutation,
  useDeleteOutwardChallanMutation,
} = outwardChallanApi;
