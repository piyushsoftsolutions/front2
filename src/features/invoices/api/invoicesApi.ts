import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBase } from '../../../services/apiBase';
import type { Invoice } from '../../../app/types';

const mockInvoices: any[] = [
  {
    id: "INV-001",
    invoiceNumber: "INV/2024/0001",
    date: "2024-01-15",
    issueDate: "2024-01-15",
    dueDate: "2024-02-15",
    customerId: "CUST-001",
    customer: "Patel Industries Pvt Ltd",
    customerName: "Patel Industries Pvt Ltd",
    customerGSTIN: "24AAACP1234A1Z5",
    type: "tax",
    amount: 147500,
    totalAmount: 125000,
    taxAmount: 22500,
    netAmount: 147500,
    status: "paid",
    items: [],
    companyId: "COMP-001",
    divisionId: "DIV-001",
    createdBy: "USR-001",
    createdDate: "2024-01-15T10:30:00Z",
  },
  {
    id: "INV-002",
    invoiceNumber: "INV/2024/0002",
    date: "2024-01-18",
    issueDate: "2024-01-18",
    dueDate: "2024-02-02",
    customerId: "CUST-002",
    customer: "Shah Traders",
    customerName: "Shah Traders",
    customerGSTIN: "27AAACP5678B1Z5",
    type: "tax",
    amount: 100300,
    totalAmount: 85000,
    taxAmount: 15300,
    netAmount: 100300,
    status: "pending",
    items: [],
    companyId: "COMP-001",
    divisionId: "DIV-001",
    createdBy: "USR-001",
    createdDate: "2024-01-18T14:20:00Z",
  },
  {
    id: "INV-003",
    invoiceNumber: "INV/2024/0003",
    date: "2024-01-20",
    issueDate: "2024-01-20",
    dueDate: "2024-02-20",
    customerId: "CUST-001",
    customer: "Patel Industries Pvt Ltd",
    customerName: "Patel Industries Pvt Ltd",
    customerGSTIN: "24AAACP1234A1Z5",
    type: "export",
    amount: 236000,
    totalAmount: 200000,
    taxAmount: 36000,
    netAmount: 236000,
    status: "sent",
    items: [],
    companyId: "COMP-001",
    divisionId: "DIV-001",
    createdBy: "USR-001",
    createdDate: "2024-01-20T09:15:00Z",
  },
  {
    id: "INV-004",
    invoiceNumber: "INV/2024/0004",
    date: "2024-01-22",
    issueDate: "2024-01-22",
    dueDate: "2024-02-22",
    customerId: "CUST-003",
    customer: "Kumar Enterprises",
    customerName: "Kumar Enterprises",
    customerGSTIN: "24AAACP9999C1Z5",
    type: "tax",
    amount: 53100,
    totalAmount: 45000,
    taxAmount: 8100,
    netAmount: 53100,
    status: "draft",
    items: [],
    companyId: "COMP-001",
    divisionId: "DIV-002",
    createdBy: "USR-002",
    createdDate: "2024-01-22T11:45:00Z",
  },
  {
    id: "INV-005",
    invoiceNumber: "INV/2024/0005",
    date: "2024-01-25",
    issueDate: "2024-01-25",
    dueDate: "2024-02-10",
    customerId: "CUST-002",
    customer: "Shah Traders",
    customerName: "Shah Traders",
    customerGSTIN: "27AAACP5678B1Z5",
    type: "billOfSupply",
    amount: 75000,
    totalAmount: 75000,
    taxAmount: 0,
    netAmount: 75000,
    status: "sent",
    items: [],
    companyId: "COMP-001",
    divisionId: "DIV-001",
    createdBy: "USR-001",
    createdDate: "2024-01-25T15:30:00Z",
  },
];

export const invoicesApi = createApi({
  reducerPath: 'invoicesApi',
  baseQuery: apiBase.baseQuery,
  tagTypes: ['Invoices'],
  endpoints: (builder) => ({
    getInvoices: builder.query<Invoice[], void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: [...mockInvoices] };
      },
      providesTags: ['Invoices'],
    }),

    getInvoicesOptions: builder.query<Array<{ value: string; label: string; customerId?: string; items?: any[] }>, void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        return {
          data: mockInvoices.map(inv => ({
            value: inv.id,
            label: inv.invoiceNumber,
            customerId: inv.customerId,
            items: inv.items,
          }))
        };
      },
      providesTags: ['Invoices'],
    }),

    getInvoiceById: builder.query<Invoice, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        const invoice = mockInvoices.find(i => i.id === id);
        if (!invoice) {
          return {
            error: {
              status: 404,
              data: { message: 'Invoice not found' }
            }
          };
        }
        return { data: invoice };
      },
      providesTags: (result, error, id) => [{ type: 'Invoices', id }],
    }),

    createInvoice: builder.mutation<Invoice, Partial<Invoice>>({
      queryFn: async (newInvoice) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const invoice: Invoice = {
          id: `INV-${String(mockInvoices.length + 1).padStart(3, '0')}`,
          invoiceNumber: newInvoice.invoiceNumber || `INV/${new Date().getFullYear()}/${String(mockInvoices.length + 1).padStart(4, '0')}`,
          date: newInvoice.date || new Date().toISOString().split('T')[0],
          customerId: newInvoice.customerId || '',
          customerName: newInvoice.customerName || '',
          totalAmount: newInvoice.totalAmount || 0,
          taxAmount: newInvoice.taxAmount || 0,
          netAmount: newInvoice.netAmount || 0,
          status: newInvoice.status || 'Draft',
          dueDate: newInvoice.dueDate,
          items: newInvoice.items || [],
          companyId: newInvoice.companyId || '',
          divisionId: newInvoice.divisionId || '',
          createdBy: newInvoice.createdBy || '',
          createdDate: new Date().toISOString(),
        };
        mockInvoices.push(invoice);
        return { data: invoice };
      },
      invalidatesTags: ['Invoices'],
    }),

    updateInvoice: builder.mutation<Invoice, { id: string; data: Partial<Invoice> }>({
      queryFn: async ({ id, data }) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const index = mockInvoices.findIndex(i => i.id === id);
        if (index === -1) {
          return {
            error: {
              status: 404,
              data: { message: 'Invoice not found' }
            }
          };
        }
        mockInvoices[index] = { ...mockInvoices[index], ...data };
        return { data: mockInvoices[index] };
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Invoices', id }, 'Invoices'],
    }),

    deleteInvoice: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const index = mockInvoices.findIndex(i => i.id === id);
        if (index === -1) {
          return {
            error: {
              status: 404,
              data: { message: 'Invoice not found' }
            }
          };
        }
        mockInvoices.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ['Invoices'],
    }),
  }),
});

export const {
  useGetInvoicesQuery,
  useGetInvoicesOptionsQuery,
  useGetInvoiceByIdQuery,
  useCreateInvoiceMutation,
  useUpdateInvoiceMutation,
  useDeleteInvoiceMutation,
} = invoicesApi;
