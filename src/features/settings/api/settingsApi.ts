import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBase } from '../../../services/apiBase';
import { AppSettings, NumberingSeries } from '../types/settingsTypes';

// Mock data for settings
const mockSettings: AppSettings = {
  companyName: 'SmartKhata Solutions Pvt Ltd',
  financialYearStart: '2024-04-01',
  currency: 'INR',
  dateFormat: 'DD/MM/YYYY',
  timeZone: 'Asia/Kolkata',
  taxEnabled: true,
  gstEnabled: true,
  tdsEnabled: true,
};

// Mock data for company settings
let mockCompanySettings = {
  companyName: 'SmartKhata Solutions Pvt Ltd',
  tradeName: 'SmartKhata',
  registrationNumber: 'REG123456',
  email: 'info@smartkhata.com',
  phone: '+91 11 2345 6789',
  mobile: '+91 98765 43210',
  website: 'www.smartkhata.com',
  address: '123 Business Street, Suite 100',
  address2: 'Near Central Park',
  city: 'New Delhi',
  state: 'Delhi',
  zipCode: '110001',
  country: 'India',
  gstin: '07ABCDE1234F1Z5',
  pan: 'ABCDE1234F',
  tan: 'DELE12345F',
  cin: 'U74999DL2020PTC123456',
  bankName: 'HDFC Bank Limited',
  accountNumber: '50200012345678',
  ifscCode: 'HDFC0001234',
  branch: 'Connaught Place, New Delhi',
  accountType: 'Current Account',
  micrCode: '110240123',
  isoNumber: 'ISO 9001:2015',
  msmeNumber: 'MSME-DL-01-0123456',
  udyamNumber: 'UDYAM-DL-01-0123456',
  financialYearStart: '2024-04-01',
  financialYearEnd: '2025-03-31',
};

// Mock data for numbering series
let mockNumberingSeries: NumberingSeries[] = [
  {
    id: 'NS-001',
    voucherType: 'Sales Invoice',
    prefix: 'INV',
    startNumber: 1,
    currentNumber: 156,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-002',
    voucherType: 'Purchase Invoice',
    prefix: 'PI',
    startNumber: 1,
    currentNumber: 89,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-003',
    voucherType: 'Payment Voucher',
    prefix: 'PAY',
    startNumber: 1,
    currentNumber: 234,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-004',
    voucherType: 'Receipt Voucher',
    prefix: 'REC',
    startNumber: 1,
    currentNumber: 198,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-005',
    voucherType: 'Sales Order',
    prefix: 'SO',
    startNumber: 1,
    currentNumber: 67,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-006',
    voucherType: 'Purchase Order',
    prefix: 'PO',
    startNumber: 1,
    currentNumber: 45,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-007',
    voucherType: 'Debit Note',
    prefix: 'DN',
    startNumber: 1,
    currentNumber: 23,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-008',
    voucherType: 'Credit Note',
    prefix: 'CN',
    startNumber: 1,
    currentNumber: 18,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-009',
    voucherType: 'Journal Voucher',
    prefix: 'JV',
    startNumber: 1,
    currentNumber: 112,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-010',
    voucherType: 'Contra Voucher',
    prefix: 'CNT',
    startNumber: 1,
    currentNumber: 34,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-011',
    voucherType: 'Sales Return',
    prefix: 'SR',
    startNumber: 1,
    currentNumber: 12,
    suffix: '',
    resetPeriod: 'yearly',
  },
  {
    id: 'NS-012',
    voucherType: 'Purchase Return',
    prefix: 'PR',
    startNumber: 1,
    currentNumber: 8,
    suffix: '',
    resetPeriod: 'yearly',
  },
];

export const settingsApi = createApi({
  reducerPath: 'settingsApi',
  baseQuery: apiBase.baseQuery,
  tagTypes: ['Settings', 'NumberingSeries', 'CompanySettings'],
  endpoints: (builder) => ({
    // ==================== GENERAL SETTINGS ====================
    
    getSettings: builder.query<AppSettings, void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: { ...mockSettings } };
      },
      providesTags: ['Settings'],
    }),

    updateSettings: builder.mutation<AppSettings, Partial<AppSettings>>({
      queryFn: async (updates) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        Object.assign(mockSettings, updates);
        return { data: { ...mockSettings } };
      },
      invalidatesTags: ['Settings'],
    }),

    // ==================== COMPANY SETTINGS ====================
    
    getCompanySettings: builder.query<any, void>({
      queryFn: async () => {
        try {
          // Try to fetch from backend
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/settings/company`, {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('erpToken') || ''}`,
            },
          });

          if (response.ok) {
            const data = await response.json();
            // Also save to localStorage for offline access
            localStorage.setItem('companySettings', JSON.stringify(data));
            return { data };
          }
        } catch (error) {
          console.log('Backend not available, using localStorage');
        }

        // Fallback to localStorage
        const saved = localStorage.getItem('companySettings');
        if (saved) {
          try {
            return { data: JSON.parse(saved) };
          } catch (error) {
            console.error('Error parsing company settings:', error);
          }
        }
        
        // Return mock data as last resort
        return { data: { ...mockCompanySettings } };
      },
      providesTags: ['CompanySettings'],
    }),

    updateCompanySettings: builder.mutation<any, Partial<any>>({
      queryFn: async (updates) => {
        const updatedSettings = { ...mockCompanySettings, ...updates };
        
        try {
          // Save to backend
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/settings/company`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('erpToken') || ''}`,
            },
            body: JSON.stringify(updatedSettings),
          });

          if (!response.ok) {
            throw new Error('Failed to save to backend');
          }

          const data = await response.json();
          
          // Also save to localStorage
          localStorage.setItem('companySettings', JSON.stringify(data));
          Object.assign(mockCompanySettings, data);
          
          return { data };
        } catch (error: any) {
          console.error('Backend save failed:', error);
          
          // Fallback: Save to localStorage only
          localStorage.setItem('companySettings', JSON.stringify(updatedSettings));
          Object.assign(mockCompanySettings, updatedSettings);
          
          return { 
            data: updatedSettings,
            meta: { 
              warning: 'Saved to local storage only. Backend connection failed.' 
            }
          };
        }
      },
      invalidatesTags: ['CompanySettings'],
    }),

    // ==================== NUMBERING SERIES ====================
    
    getNumberingSeries: builder.query<NumberingSeries[], void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: [...mockNumberingSeries] };
      },
      providesTags: ['NumberingSeries'],
    }),

    getNumberingSeriesById: builder.query<NumberingSeries, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        const series = mockNumberingSeries.find(s => s.id === id);
        if (!series) {
          return {
            error: {
              status: 404,
              data: { message: 'Numbering series not found' }
            }
          };
        }
        return { data: series };
      },
      providesTags: (result, error, id) => [{ type: 'NumberingSeries', id }],
    }),

    getNumberingSeriesByVoucherType: builder.query<NumberingSeries | null, string>({
      queryFn: async (voucherType) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        const series = mockNumberingSeries.find(s => s.voucherType === voucherType);
        return { data: series || null };
      },
      providesTags: ['NumberingSeries'],
    }),

    createNumberingSeries: builder.mutation<NumberingSeries, Omit<NumberingSeries, 'id'>>({
      queryFn: async (newSeries) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Check if voucher type already exists
        const exists = mockNumberingSeries.some(s => s.voucherType === newSeries.voucherType);
        if (exists) {
          return {
            error: {
              status: 400,
              data: { message: 'Numbering series for this voucher type already exists' }
            }
          };
        }

        const series: NumberingSeries = {
          id: `NS-${String(mockNumberingSeries.length + 1).padStart(3, '0')}`,
          ...newSeries,
        };
        mockNumberingSeries.push(series);
        return { data: series };
      },
      invalidatesTags: ['NumberingSeries'],
    }),

    updateNumberingSeries: builder.mutation<NumberingSeries, { id: string; data: Partial<NumberingSeries> }>({
      queryFn: async ({ id, data }) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const index = mockNumberingSeries.findIndex(s => s.id === id);
        if (index === -1) {
          return {
            error: {
              status: 404,
              data: { message: 'Numbering series not found' }
            }
          };
        }
        mockNumberingSeries[index] = { ...mockNumberingSeries[index], ...data };
        return { data: mockNumberingSeries[index] };
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'NumberingSeries', id }, 'NumberingSeries'],
    }),

    deleteNumberingSeries: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const index = mockNumberingSeries.findIndex(s => s.id === id);
        if (index === -1) {
          return {
            error: {
              status: 404,
              data: { message: 'Numbering series not found' }
            }
          };
        }
        mockNumberingSeries.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ['NumberingSeries'],
    }),

    resetNumberingSeries: builder.mutation<NumberingSeries, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const index = mockNumberingSeries.findIndex(s => s.id === id);
        if (index === -1) {
          return {
            error: {
              status: 404,
              data: { message: 'Numbering series not found' }
            }
          };
        }
        mockNumberingSeries[index].currentNumber = mockNumberingSeries[index].startNumber;
        return { data: mockNumberingSeries[index] };
      },
      invalidatesTags: (result, error, id) => [{ type: 'NumberingSeries', id }, 'NumberingSeries'],
    }),

    // Get next number for a voucher type
    getNextNumber: builder.query<string, string>({
      queryFn: async (voucherType) => {
        await new Promise(resolve => setTimeout(resolve, 100));
        const series = mockNumberingSeries.find(s => s.voucherType === voucherType);
        if (!series) {
          return {
            error: {
              status: 404,
              data: { message: `No numbering series found for ${voucherType}` }
            }
          };
        }

        const year = new Date().getFullYear();
        const nextNum = String(series.currentNumber).padStart(4, '0');
        const nextNumber = `${series.prefix}/${year}/${nextNum}${series.suffix || ''}`;
        
        return { data: nextNumber };
      },
      providesTags: ['NumberingSeries'],
    }),

    // Increment number (called after creating a voucher)
    incrementNumber: builder.mutation<NumberingSeries, string>({
      queryFn: async (voucherType) => {
        await new Promise(resolve => setTimeout(resolve, 100));
        const index = mockNumberingSeries.findIndex(s => s.voucherType === voucherType);
        if (index === -1) {
          return {
            error: {
              status: 404,
              data: { message: `No numbering series found for ${voucherType}` }
            }
          };
        }
        mockNumberingSeries[index].currentNumber += 1;
        return { data: mockNumberingSeries[index] };
      },
      invalidatesTags: ['NumberingSeries'],
    }),
  }),
});

export const {
  // Settings
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  
  // Company Settings
  useGetCompanySettingsQuery,
  useUpdateCompanySettingsMutation,
  
  // Numbering Series
  useGetNumberingSeriesQuery,
  useGetNumberingSeriesByIdQuery,
  useGetNumberingSeriesByVoucherTypeQuery,
  useCreateNumberingSeriesMutation,
  useUpdateNumberingSeriesMutation,
  useDeleteNumberingSeriesMutation,
  useResetNumberingSeriesMutation,
  useGetNextNumberQuery,
  useIncrementNumberMutation,
} = settingsApi;