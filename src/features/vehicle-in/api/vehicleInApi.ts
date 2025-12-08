import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { VehicleIn } from "../types/vehicleInTypes";

// Mock data
const mockVehicleIns: VehicleIn[] = [
  {
    id: "1",
    entryNumber: "VIN-001",
    entryDate: "2024-01-20",
    entryTime: "09:30",
    vehicleNumber: "GJ-01-AB-1234",
    driverName: "Ramesh Kumar",
    driverPhone: "+91 98765 43210",
    transportCompany: "ABC Transport",
    purpose: "material_delivery",
    expectedMaterial: "Raw materials - Steel rods",
    supplierName: "ABC Suppliers Ltd",
    poNumber: "PO-001",
    gatePassNumber: "GP-2024-001",
    securityRemarks: "All documents verified",
    status: "completed",
    createdAt: "2024-01-20T09:30:00Z",
    updatedAt: "2024-01-20T15:00:00Z",
  },
  {
    id: "2",
    entryNumber: "VIN-002",
    entryDate: "2024-01-21",
    entryTime: "10:15",
    vehicleNumber: "MH-02-CD-5678",
    driverName: "Suresh Patel",
    driverPhone: "+91 97654 32109",
    transportCompany: "XYZ Logistics",
    purpose: "material_return",
    expectedMaterial: "Defective items return",
    supplierName: "XYZ Trading Co",
    gatePassNumber: "GP-2024-002",
    securityRemarks: "",
    status: "in_premises",
    createdAt: "2024-01-21T10:15:00Z",
    updatedAt: "2024-01-21T10:15:00Z",
  },
  {
    id: "3",
    entryNumber: "VIN-003",
    entryDate: "2024-01-22",
    entryTime: "14:00",
    vehicleNumber: "RJ-03-EF-9012",
    driverName: "Vijay Singh",
    driverPhone: "+91 96543 21098",
    transportCompany: "Global Transport",
    purpose: "sample",
    expectedMaterial: "Product samples for testing",
    gatePassNumber: "GP-2024-003",
    securityRemarks: "Sample delivery",
    status: "pending",
    createdAt: "2024-01-22T14:00:00Z",
    updatedAt: "2024-01-22T14:00:00Z",
  },
];

let vehicleInsData = [...mockVehicleIns];

export const vehicleInApi = createApi({
  reducerPath: "vehicleInApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["VehicleIn"],
  endpoints: (builder) => ({
    getVehicleIns: builder.query<VehicleIn[], void>({
      queryFn: async () => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return { data: vehicleInsData };
      },
      providesTags: ["VehicleIn"],
    }),

    getVehicleInById: builder.query<VehicleIn, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        const vehicleIn = vehicleInsData.find((v) => v.id === id);
        if (!vehicleIn) {
          return { error: { status: 404, data: "Vehicle In entry not found" } };
        }
        return { data: vehicleIn };
      },
      providesTags: (_result, _error, id) => [{ type: "VehicleIn", id }],
    }),

    createVehicleIn: builder.mutation<VehicleIn, Partial<VehicleIn>>({
      queryFn: async (newVehicleIn) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const vehicleIn: VehicleIn = {
          id: String(vehicleInsData.length + 1),
          entryNumber: newVehicleIn.entryNumber || `VIN-${String(vehicleInsData.length + 1).padStart(3, "0")}`,
          entryDate: newVehicleIn.entryDate || new Date().toISOString().split("T")[0],
          entryTime: newVehicleIn.entryTime || new Date().toTimeString().slice(0, 5),
          vehicleNumber: newVehicleIn.vehicleNumber || "",
          driverName: newVehicleIn.driverName || "",
          driverPhone: newVehicleIn.driverPhone,
          transportCompany: newVehicleIn.transportCompany,
          purpose: newVehicleIn.purpose || "material_delivery",
          expectedMaterial: newVehicleIn.expectedMaterial,
          supplierName: newVehicleIn.supplierName,
          poNumber: newVehicleIn.poNumber,
          gatePassNumber: newVehicleIn.gatePassNumber,
          securityRemarks: newVehicleIn.securityRemarks,
          status: newVehicleIn.status || "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        vehicleInsData.push(vehicleIn);
        return { data: vehicleIn };
      },
      invalidatesTags: ["VehicleIn"],
    }),

    updateVehicleIn: builder.mutation<VehicleIn, { id: string } & Partial<VehicleIn>>({
      queryFn: async ({ id, ...updates }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const index = vehicleInsData.findIndex((v) => v.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Vehicle In entry not found" } };
        }
        const updatedVehicleIn = {
          ...vehicleInsData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        vehicleInsData[index] = updatedVehicleIn;
        return { data: updatedVehicleIn };
      },
      invalidatesTags: (_result, _error, { id }) => [
        "VehicleIn",
        { type: "VehicleIn", id },
      ],
    }),

    deleteVehicleIn: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const index = vehicleInsData.findIndex((v) => v.id === id);
        if (index === -1) {
          return { error: { status: 404, data: "Vehicle In entry not found" } };
        }
        vehicleInsData.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ["VehicleIn"],
    }),
  }),
});

export const {
  useGetVehicleInsQuery,
  useGetVehicleInByIdQuery,
  useCreateVehicleInMutation,
  useUpdateVehicleInMutation,
  useDeleteVehicleInMutation,
} = vehicleInApi;

// Alias for consistency
export const useGetVehicleEntriesQuery = useGetVehicleInsQuery;
