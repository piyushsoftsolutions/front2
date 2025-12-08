// Custom Report Builder Types

export type DataSource = 
  | 'invoices'
  | 'purchases'
  | 'customers'
  | 'suppliers'
  | 'products'
  | 'vouchers'
  | 'expenses'
  | 'sales-orders'
  | 'purchase-orders'
  | 'sales-returns'
  | 'purchase-returns'
  | 'material-receipt'
  | 'outward-challan'
  | 'vehicle-in'
  | 'qc-inspection'
  | 'production'
  | 'petty-cash'
  | 'bank-reconciliation'
  | 'projects'
  | 'accounts'
  | 'groups'
  | 'categories'
  | 'brokers'
  | 'salespersons'
  | 'transport'
  | 'trucks'
  | 'tds'
  | 'companies'
  | 'divisions'
  | 'users';

export type FieldType = 
  | 'string'
  | 'number'
  | 'date'
  | 'boolean'
  | 'enum'
  | 'reference';

export type OperatorType = 
  | 'equals'
  | 'not_equals'
  | 'contains'
  | 'not_contains'
  | 'starts_with'
  | 'ends_with'
  | 'greater_than'
  | 'greater_than_equal'
  | 'less_than'
  | 'less_than_equal'
  | 'between'
  | 'in'
  | 'not_in'
  | 'is_null'
  | 'is_not_null';

export type AggregationType = 
  | 'sum'
  | 'count'
  | 'avg'
  | 'min'
  | 'max'
  | 'distinct_count';

export type SortDirection = 'asc' | 'desc';

export interface FieldMetadata {
  name: string;
  label: string;
  type: FieldType;
  dataSource: DataSource;
  path: string; // For nested fields like customer.name
  enumValues?: string[];
  referenceEntity?: DataSource;
  format?: string; // For display formatting
  aggregatable?: boolean;
  sortable?: boolean;
  filterable?: boolean;
}

export interface ReportField {
  id: string;
  field: FieldMetadata;
  alias?: string; // Custom column name
  aggregation?: AggregationType;
  format?: string; // Custom format for display
  visible?: boolean; // Show/hide in results
}

export interface ReportCondition {
  id: string;
  field: FieldMetadata;
  operator: OperatorType;
  value?: any;
  value2?: any; // For 'between' operator
  logicalOperator?: 'AND' | 'OR'; // How to combine with next condition
}

export interface ReportSort {
  field: FieldMetadata;
  direction: SortDirection;
}

export interface ReportGroupBy {
  field: FieldMetadata;
  aggregations?: {
    field: FieldMetadata;
    type: AggregationType;
    alias?: string;
  }[];
}

export interface ReportTemplate {
  id: string;
  name: string;
  description?: string;
  category?: string;
  dataSource: DataSource;
  fields: ReportField[];
  conditions: ReportCondition[];
  sorts: ReportSort[];
  groupBy?: ReportGroupBy[];
  limit?: number;
  offset?: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  isPublic: boolean; // Share with other users
  tags?: string[];
}

export interface ReportTemplateFormData {
  name: string;
  description?: string;
  category?: string;
  dataSource: DataSource;
  fields: ReportField[];
  conditions: ReportCondition[];
  sorts: ReportSort[];
  groupBy?: ReportGroupBy[];
  limit?: number;
  isPublic: boolean;
  tags?: string[];
}

export interface ReportExecutionParams {
  templateId?: string;
  template?: ReportTemplate;
  parameters?: Record<string, any>; // Runtime parameters
}

export interface ReportResult {
  columns: {
    name: string;
    label: string;
    type: FieldType;
    format?: string;
  }[];
  rows: Record<string, any>[];
  totalRows: number;
  executionTime: number;
  generatedAt: string;
}

export interface ReportExportOptions {
  format: 'csv' | 'excel' | 'pdf' | 'json';
  includeHeaders?: boolean;
  fileName?: string;
}

// Field definitions for all entities
export interface EntityFieldsConfig {
  dataSource: DataSource;
  label: string;
  fields: FieldMetadata[];
  relationships?: {
    name: string;
    entity: DataSource;
    type: 'one-to-one' | 'one-to-many' | 'many-to-one';
  }[];
}
