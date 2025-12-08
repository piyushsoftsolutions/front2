import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { 
  ReportTemplate, 
  ReportTemplateFormData, 
  ReportResult, 
  ReportExecutionParams 
} from '../types/customReportTypes';

// Mock data for templates
const mockTemplates: ReportTemplate[] = [
  {
    id: '1',
    name: 'Sales Summary by Customer',
    description: 'Total sales grouped by customer for the current month',
    category: 'Sales',
    dataSource: 'invoices',
    fields: [
      {
        id: '1',
        field: {
          name: 'customer',
          label: 'Customer',
          type: 'reference',
          dataSource: 'invoices',
          path: 'customer.name',
          referenceEntity: 'customers',
        },
        visible: true,
      },
      {
        id: '2',
        field: {
          name: 'totalAmount',
          label: 'Total Sales',
          type: 'number',
          dataSource: 'invoices',
          path: 'totalAmount',
          aggregatable: true,
        },
        aggregation: 'sum',
        alias: 'Total Sales',
        visible: true,
      },
      {
        id: '3',
        field: {
          name: 'invoiceNumber',
          label: 'Invoice Count',
          type: 'string',
          dataSource: 'invoices',
          path: 'invoiceNumber',
        },
        aggregation: 'count',
        alias: 'Number of Invoices',
        visible: true,
      },
    ],
    conditions: [
      {
        id: '1',
        field: {
          name: 'status',
          label: 'Status',
          type: 'enum',
          dataSource: 'invoices',
          path: 'status',
          enumValues: ['paid'],
        },
        operator: 'equals',
        value: 'paid',
        logicalOperator: 'AND',
      },
    ],
    sorts: [
      {
        field: {
          name: 'totalAmount',
          label: 'Total Amount',
          type: 'number',
          dataSource: 'invoices',
          path: 'totalAmount',
          aggregatable: true,
        },
        direction: 'desc',
      },
    ],
    groupBy: [
      {
        field: {
          name: 'customer',
          label: 'Customer',
          type: 'reference',
          dataSource: 'invoices',
          path: 'customer.name',
          referenceEntity: 'customers',
        },
      },
    ],
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPublic: true,
    tags: ['sales', 'customer', 'summary'],
  },
];

let templates = [...mockTemplates];

export const customReportsApi = createApi({
  reducerPath: 'customReportsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/custom-reports' }),
  tagTypes: ['ReportTemplates', 'ReportResults'],
  endpoints: (builder) => ({
    // Get all report templates
    getReportTemplates: builder.query<ReportTemplate[], void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: templates };
      },
      providesTags: ['ReportTemplates'],
    }),

    // Get single template
    getReportTemplate: builder.query<ReportTemplate, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        const template = templates.find(t => t.id === id);
        if (!template) {
          return { error: { status: 404, data: 'Template not found' } };
        }
        return { data: template };
      },
      providesTags: (result, error, id) => [{ type: 'ReportTemplates', id }],
    }),

    // Create template
    createReportTemplate: builder.mutation<ReportTemplate, ReportTemplateFormData>({
      queryFn: async (formData) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const newTemplate: ReportTemplate = {
          ...formData,
          id: `template-${Date.now()}`,
          createdBy: 'current-user',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        templates.push(newTemplate);
        return { data: newTemplate };
      },
      invalidatesTags: ['ReportTemplates'],
    }),

    // Update template
    updateReportTemplate: builder.mutation<ReportTemplate, { id: string; data: Partial<ReportTemplateFormData> }>({
      queryFn: async ({ id, data }) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const index = templates.findIndex(t => t.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Template not found' } };
        }
        const updated = {
          ...templates[index],
          ...data,
          updatedAt: new Date().toISOString(),
        };
        templates[index] = updated;
        return { data: updated };
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'ReportTemplates', id }, 'ReportTemplates'],
    }),

    // Delete template
    deleteReportTemplate: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        templates = templates.filter(t => t.id !== id);
        return { data: undefined };
      },
      invalidatesTags: ['ReportTemplates'],
    }),

    // Execute report
    executeReport: builder.mutation<ReportResult, ReportExecutionParams>({
      queryFn: async (params) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const template = params.template || (params.templateId ? templates.find(t => t.id === params.templateId) : null);
        
        if (!template) {
          return { error: { status: 404, data: 'Template not found' } };
        }

        // Generate mock result data based on template
        const mockData = generateMockReportData(template);
        
        return { data: mockData };
      },
      invalidatesTags: ['ReportResults'],
    }),

    // Clone template
    cloneReportTemplate: builder.mutation<ReportTemplate, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const template = templates.find(t => t.id === id);
        if (!template) {
          return { error: { status: 404, data: 'Template not found' } };
        }
        const cloned: ReportTemplate = {
          ...template,
          id: `template-${Date.now()}`,
          name: `${template.name} (Copy)`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        templates.push(cloned);
        return { data: cloned };
      },
      invalidatesTags: ['ReportTemplates'],
    }),
  }),
});

// Helper function to generate mock report data
function generateMockReportData(template: ReportTemplate): ReportResult {
  const columns = template.fields
    .filter(f => f.visible !== false)
    .map(f => ({
      name: f.alias || f.field.label,
      label: f.alias || f.field.label,
      type: f.field.type,
      format: f.format,
    }));

  // Generate mock rows based on data source
  const rows: Record<string, any>[] = [];
  const rowCount = Math.floor(Math.random() * 20) + 10;

  for (let i = 0; i < rowCount; i++) {
    const row: Record<string, any> = {};
    
    template.fields.forEach(field => {
      if (field.visible === false) return;
      
      const colName = field.alias || field.field.label;
      
      switch (field.field.type) {
        case 'string':
          row[colName] = `Sample ${field.field.label} ${i + 1}`;
          break;
        case 'number':
          if (field.aggregation) {
            row[colName] = Math.floor(Math.random() * 100000) + 10000;
          } else {
            row[colName] = Math.floor(Math.random() * 1000) + 1;
          }
          break;
        case 'date':
          const date = new Date();
          date.setDate(date.getDate() - Math.floor(Math.random() * 90));
          row[colName] = date.toISOString().split('T')[0];
          break;
        case 'boolean':
          row[colName] = Math.random() > 0.5;
          break;
        case 'enum':
          if (field.field.enumValues) {
            row[colName] = field.field.enumValues[Math.floor(Math.random() * field.field.enumValues.length)];
          }
          break;
        case 'reference':
          row[colName] = `Reference Item ${i + 1}`;
          break;
      }
    });
    
    rows.push(row);
  }

  return {
    columns,
    rows,
    totalRows: rows.length,
    executionTime: Math.random() * 2 + 0.5,
    generatedAt: new Date().toISOString(),
  };
}

export const {
  useGetReportTemplatesQuery,
  useGetReportTemplateQuery,
  useCreateReportTemplateMutation,
  useUpdateReportTemplateMutation,
  useDeleteReportTemplateMutation,
  useExecuteReportMutation,
  useCloneReportTemplateMutation,
} = customReportsApi;
