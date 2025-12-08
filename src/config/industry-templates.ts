/**
 * Industry Configuration Templates for SmartKhata ERP
 * 
 * This module provides pre-configured templates for different industries
 * to ensure the ERP adapts to industry-specific terminology, workflows, and requirements.
 */

export type IndustryType = 
  | 'garment' 
  | 'dallmill' 
  | 'printing' 
  | 'trading' 
  | 'manufacturing' 
  | 'service'
  | 'pharma'
  | 'electronics'
  | 'custom';

export type TrackingMethod = 'simple' | 'batch' | 'serial' | 'matrix' | 'job-based';
export type PricingMethod = 'fixed' | 'slab' | 'formula' | 'market';
export type ValuationMethod = 'FIFO' | 'LIFO' | 'Weighted Average' | 'Specific Identification';

export interface IndustryConfig {
  industryType: IndustryType;
  displayName: string;
  description: string;
  
  // Terminology customization
  terminology: {
    product?: string;
    batch?: string;
    category?: string;
    customer?: string;
    supplier?: string;
    quality?: string;
    [key: string]: string | undefined;
  };
  
  // Unit of Measurement configuration
  uom: {
    defaults: string[];
    conversions: { 
      [fromUOM: string]: { 
        to: string; 
        factor: number;
        label?: string; // Display label like "1 Doz = 12 Pcs"
      } 
    };
    allowDecimal: boolean;
    decimalPrecision: number;
  };
  
  // Product attributes configuration
  productAttributes: {
    enabled: string[]; // Attribute names
    required: string[];
    tracking: TrackingMethod;
    allowVariants: boolean;
    variantAttributes?: string[]; // For matrix tracking
  };
  
  // Pricing configuration
  pricing: {
    method: PricingMethod;
    allowMRP: boolean;
    allowDiscounts: boolean;
    allowNegotiable: boolean;
    taxInclusive: boolean;
  };
  
  // Inventory configuration
  inventory: {
    valuationMethod: ValuationMethod;
    trackExpiry: boolean;
    trackBatch: boolean;
    trackSerial: boolean;
    trackQuality: boolean;
    qualityParams?: string[]; // Quality parameters to track
    allowNegativeStock: boolean;
  };
  
  // Reports configuration
  reports: {
    enabled: string[]; // Report IDs to enable
    hidden: string[]; // Report IDs to hide
    featured: string[]; // Featured reports on dashboard
  };
  
  // Features configuration
  features: {
    manufacturing: boolean;
    jobCosting: boolean;
    qualityControl: boolean;
    serialTracking: boolean;
    expiryTracking: boolean;
    multiWarehouse: boolean;
    costCentre: boolean;
    projectTracking: boolean;
  };
  
  // GST & Tax configuration
  tax: {
    defaultGSTRate: number;
    hsnCodeMandatory: boolean;
    commonHSNCodes?: string[]; // Industry-common HSN codes
  };
  
  // Workflow configuration
  workflow: {
    approvalRequired: string[]; // Transaction types requiring approval
    approvalThreshold?: number; // Amount threshold for approval
    autoNumbering: boolean;
  };
}

// Default/Trading template
const tradingTemplate: IndustryConfig = {
  industryType: 'trading',
  displayName: 'General Trading',
  description: 'Buy-sell trading business with standard inventory management',
  terminology: {
    product: 'Product',
    batch: 'Batch',
    category: 'Category',
    customer: 'Customer',
    supplier: 'Supplier',
  },
  uom: {
    defaults: ['Pcs', 'Kg', 'Ltr', 'Mtr', 'Box', 'Carton'],
    conversions: {},
    allowDecimal: true,
    decimalPrecision: 2,
  },
  productAttributes: {
    enabled: [],
    required: [],
    tracking: 'simple',
    allowVariants: false,
  },
  pricing: {
    method: 'fixed',
    allowMRP: true,
    allowDiscounts: true,
    allowNegotiable: false,
    taxInclusive: false,
  },
  inventory: {
    valuationMethod: 'Weighted Average',
    trackExpiry: false,
    trackBatch: false,
    trackSerial: false,
    trackQuality: false,
    allowNegativeStock: false,
  },
  reports: {
    enabled: ['stock-summary', 'sales-register', 'purchase-register', 'profit-loss', 'balance-sheet'],
    hidden: [],
    featured: ['stock-summary', 'outstanding-report', 'profit-loss'],
  },
  features: {
    manufacturing: false,
    jobCosting: false,
    qualityControl: false,
    serialTracking: false,
    expiryTracking: false,
    multiWarehouse: false,
    costCentre: false,
    projectTracking: false,
  },
  tax: {
    defaultGSTRate: 12,
    hsnCodeMandatory: false,
  },
  workflow: {
    approvalRequired: [],
    autoNumbering: true,
  },
};

// Garment Industry template
const garmentTemplate: IndustryConfig = {
  industryType: 'garment',
  displayName: 'Readymade Garment Factory',
  description: 'Apparel manufacturing with size/color variants and seasonal collections',
  terminology: {
    product: 'Style/Design',
    batch: 'Lot',
    category: 'Collection',
    customer: 'Buyer',
    supplier: 'Vendor',
  },
  uom: {
    defaults: ['Pcs', 'Doz', 'Set', 'Meters', 'Yards', 'Rolls', 'Gross'],
    conversions: {
      'Doz': { to: 'Pcs', factor: 12, label: '1 Dozen = 12 Pieces' },
      'Gross': { to: 'Pcs', factor: 144, label: '1 Gross = 144 Pieces' },
      'Gross': { to: 'Doz', factor: 12, label: '1 Gross = 12 Dozen' },
    },
    allowDecimal: true,
    decimalPrecision: 2,
  },
  productAttributes: {
    enabled: ['size', 'color', 'fit', 'season', 'brand', 'fabric'],
    required: ['size', 'color'],
    tracking: 'matrix',
    allowVariants: true,
    variantAttributes: ['size', 'color'],
  },
  pricing: {
    method: 'fixed',
    allowMRP: true,
    allowDiscounts: true,
    allowNegotiable: false,
    taxInclusive: true,
  },
  inventory: {
    valuationMethod: 'Weighted Average',
    trackExpiry: false,
    trackBatch: true,
    trackSerial: false,
    trackQuality: true,
    qualityParams: ['QC Status', 'Defect Type', 'Grade'],
    allowNegativeStock: false,
  },
  reports: {
    enabled: [
      'stock-summary', 
      'size-wise-sales', 
      'color-wise-stock', 
      'style-wise-profit',
      'collection-performance',
      'sales-register',
      'profit-loss'
    ],
    hidden: ['batch-wise', 'ageing-analysis'],
    featured: ['size-wise-sales', 'color-wise-stock', 'style-wise-profit'],
  },
  features: {
    manufacturing: true,
    jobCosting: false,
    qualityControl: true,
    serialTracking: false,
    expiryTracking: false,
    multiWarehouse: true,
    costCentre: true,
    projectTracking: false,
  },
  tax: {
    defaultGSTRate: 5,
    hsnCodeMandatory: true,
    commonHSNCodes: ['6101', '6102', '6103', '6104', '6105', '6106', '6201', '6202', '6203', '6204'],
  },
  workflow: {
    approvalRequired: ['purchase-order'],
    approvalThreshold: 50000,
    autoNumbering: true,
  },
};

// Dall Mill template
const dallMillTemplate: IndustryConfig = {
  industryType: 'dallmill',
  displayName: 'Dall Mill / Grain Processing',
  description: 'Grain processing with batch production and quality grading',
  terminology: {
    product: 'Grade/Variety',
    batch: 'Production Batch',
    category: 'Grain Type',
    customer: 'Distributor',
    supplier: 'Farmer/Trader',
    quality: 'Quality Parameters',
  },
  uom: {
    defaults: ['Kg', 'Quintal', 'Tonne', 'Bag', 'Grams'],
    conversions: {
      'Quintal': { to: 'Kg', factor: 100, label: '1 Quintal = 100 Kg' },
      'Tonne': { to: 'Kg', factor: 1000, label: '1 Tonne = 1000 Kg' },
      'Tonne': { to: 'Quintal', factor: 10, label: '1 Tonne = 10 Quintal' },
    },
    allowDecimal: true,
    decimalPrecision: 3,
  },
  productAttributes: {
    enabled: ['grade', 'quality', 'moisture', 'packaging', 'origin', 'cleaning'],
    required: ['grade', 'quality'],
    tracking: 'batch',
    allowVariants: true,
    variantAttributes: ['grade', 'packaging'],
  },
  pricing: {
    method: 'slab',
    allowMRP: false,
    allowDiscounts: true,
    allowNegotiable: true,
    taxInclusive: false,
  },
  inventory: {
    valuationMethod: 'FIFO',
    trackExpiry: true,
    trackBatch: true,
    trackSerial: false,
    trackQuality: true,
    qualityParams: ['Moisture %', 'Broken %', 'Foreign Matter %', 'Insect Damage %'],
    allowNegativeStock: false,
  },
  reports: {
    enabled: [
      'stock-summary',
      'grade-wise-production',
      'quality-tracking',
      'batch-costing',
      'wastage-report',
      'batch-wise',
      'purchase-register',
      'sales-register',
    ],
    hidden: [],
    featured: ['grade-wise-production', 'quality-tracking', 'batch-costing', 'wastage-report'],
  },
  features: {
    manufacturing: true,
    jobCosting: false,
    qualityControl: true,
    serialTracking: false,
    expiryTracking: true,
    multiWarehouse: true,
    costCentre: true,
    projectTracking: false,
  },
  tax: {
    defaultGSTRate: 5,
    hsnCodeMandatory: true,
    commonHSNCodes: ['0713', '1001', '1002', '1003', '1004', '1005', '1006', '1007', '1008'],
  },
  workflow: {
    approvalRequired: ['purchase-order', 'production'],
    autoNumbering: true,
  },
};

// Printing Industry template
const printingTemplate: IndustryConfig = {
  industryType: 'printing',
  displayName: 'Printing & Publishing',
  description: 'Job-based printing with paper types and color specifications',
  terminology: {
    product: 'Job/Print Order',
    batch: 'Print Run',
    category: 'Job Type',
    customer: 'Client',
    supplier: 'Paper Supplier',
  },
  uom: {
    defaults: ['Sheet', 'Ream', 'Book', 'Kg', 'Impression', 'Page', 'Set'],
    conversions: {
      'Ream': { to: 'Sheet', factor: 500, label: '1 Ream = 500 Sheets' },
    },
    allowDecimal: true,
    decimalPrecision: 2,
  },
  productAttributes: {
    enabled: ['paperType', 'gsm', 'color', 'finishing', 'binding', 'size', 'quantity'],
    required: ['paperType', 'color'],
    tracking: 'job-based',
    allowVariants: true,
    variantAttributes: ['paperType', 'gsm', 'color'],
  },
  pricing: {
    method: 'formula',
    allowMRP: false,
    allowDiscounts: true,
    allowNegotiable: true,
    taxInclusive: false,
  },
  inventory: {
    valuationMethod: 'Specific Identification',
    trackExpiry: false,
    trackBatch: true,
    trackSerial: false,
    trackQuality: true,
    qualityParams: ['Print Quality', 'Color Accuracy', 'Finish Quality'],
    allowNegativeStock: false,
  },
  reports: {
    enabled: [
      'job-profitability',
      'paper-consumption',
      'machine-utilization',
      'customer-job-status',
      'sales-register',
      'profit-loss',
    ],
    hidden: ['stock-summary', 'stock-movement'],
    featured: ['job-profitability', 'customer-job-status', 'paper-consumption'],
  },
  features: {
    manufacturing: true,
    jobCosting: true,
    qualityControl: true,
    serialTracking: false,
    expiryTracking: false,
    multiWarehouse: false,
    costCentre: true,
    projectTracking: true,
  },
  tax: {
    defaultGSTRate: 12,
    hsnCodeMandatory: true,
    commonHSNCodes: ['4901', '4902', '4903', '4904', '4905', '4906', '4907', '4908', '4909', '4910', '4911'],
  },
  workflow: {
    approvalRequired: ['job-creation', 'production'],
    autoNumbering: true,
  },
};

// Manufacturing template
const manufacturingTemplate: IndustryConfig = {
  industryType: 'manufacturing',
  displayName: 'General Manufacturing',
  description: 'Production-based manufacturing with BOM and work orders',
  terminology: {
    product: 'Product',
    batch: 'Production Batch',
    category: 'Product Category',
    customer: 'Customer',
    supplier: 'Vendor',
  },
  uom: {
    defaults: ['Pcs', 'Kg', 'Ltr', 'Mtr', 'Set', 'Unit'],
    conversions: {},
    allowDecimal: true,
    decimalPrecision: 3,
  },
  productAttributes: {
    enabled: ['model', 'variant', 'specification'],
    required: [],
    tracking: 'batch',
    allowVariants: true,
  },
  pricing: {
    method: 'fixed',
    allowMRP: true,
    allowDiscounts: true,
    allowNegotiable: false,
    taxInclusive: false,
  },
  inventory: {
    valuationMethod: 'Weighted Average',
    trackExpiry: false,
    trackBatch: true,
    trackSerial: false,
    trackQuality: true,
    qualityParams: ['QC Status', 'Grade'],
    allowNegativeStock: false,
  },
  reports: {
    enabled: [
      'stock-summary',
      'production-report',
      'bom-analysis',
      'work-order-status',
      'sales-register',
      'purchase-register',
      'profit-loss',
    ],
    hidden: [],
    featured: ['production-report', 'work-order-status', 'stock-summary'],
  },
  features: {
    manufacturing: true,
    jobCosting: false,
    qualityControl: true,
    serialTracking: false,
    expiryTracking: false,
    multiWarehouse: true,
    costCentre: true,
    projectTracking: false,
  },
  tax: {
    defaultGSTRate: 18,
    hsnCodeMandatory: true,
  },
  workflow: {
    approvalRequired: ['purchase-order', 'production'],
    approvalThreshold: 100000,
    autoNumbering: true,
  },
};

// Pharmaceutical template
const pharmaTemplate: IndustryConfig = {
  industryType: 'pharma',
  displayName: 'Pharmaceutical',
  description: 'Pharma industry with batch, serial, and expiry tracking',
  terminology: {
    product: 'Medicine/Drug',
    batch: 'Batch',
    category: 'Drug Category',
    customer: 'Stockist/Retailer',
    supplier: 'Manufacturer',
  },
  uom: {
    defaults: ['Strip', 'Box', 'Bottle', 'Vial', 'Tube', 'Pcs'],
    conversions: {
      'Box': { to: 'Strip', factor: 10, label: '1 Box = 10 Strips' },
    },
    allowDecimal: false,
    decimalPrecision: 0,
  },
  productAttributes: {
    enabled: ['composition', 'strength', 'form', 'manufacturer', 'schedule'],
    required: ['composition', 'strength'],
    tracking: 'batch',
    allowVariants: true,
    variantAttributes: ['strength', 'form'],
  },
  pricing: {
    method: 'fixed',
    allowMRP: true,
    allowDiscounts: true,
    allowNegotiable: false,
    taxInclusive: true,
  },
  inventory: {
    valuationMethod: 'FIFO',
    trackExpiry: true,
    trackBatch: true,
    trackSerial: false,
    trackQuality: false,
    allowNegativeStock: false,
  },
  reports: {
    enabled: [
      'stock-summary',
      'expiry-report',
      'batch-wise',
      'sales-register',
      'purchase-register',
      'near-expiry-alert',
    ],
    hidden: [],
    featured: ['expiry-report', 'near-expiry-alert', 'batch-wise'],
  },
  features: {
    manufacturing: false,
    jobCosting: false,
    qualityControl: false,
    serialTracking: false,
    expiryTracking: true,
    multiWarehouse: true,
    costCentre: false,
    projectTracking: false,
  },
  tax: {
    defaultGSTRate: 12,
    hsnCodeMandatory: true,
    commonHSNCodes: ['3003', '3004'],
  },
  workflow: {
    approvalRequired: ['sales', 'purchase-order'],
    autoNumbering: true,
  },
};

// Electronics template
const electronicsTemplate: IndustryConfig = {
  industryType: 'electronics',
  displayName: 'Electronics & Appliances',
  description: 'Electronics with serial number and warranty tracking',
  terminology: {
    product: 'Product',
    batch: 'Batch',
    category: 'Category',
    customer: 'Customer',
    supplier: 'Supplier',
  },
  uom: {
    defaults: ['Pcs', 'Set', 'Unit', 'Box'],
    conversions: {},
    allowDecimal: false,
    decimalPrecision: 0,
  },
  productAttributes: {
    enabled: ['model', 'brand', 'specification', 'warranty'],
    required: ['model', 'brand'],
    tracking: 'serial',
    allowVariants: true,
    variantAttributes: ['model', 'variant'],
  },
  pricing: {
    method: 'fixed',
    allowMRP: true,
    allowDiscounts: true,
    allowNegotiable: false,
    taxInclusive: true,
  },
  inventory: {
    valuationMethod: 'Specific Identification',
    trackExpiry: false,
    trackBatch: false,
    trackSerial: true,
    trackQuality: false,
    allowNegativeStock: false,
  },
  reports: {
    enabled: [
      'stock-summary',
      'serial-wise-stock',
      'warranty-report',
      'sales-register',
      'purchase-register',
      'profit-loss',
    ],
    hidden: ['batch-wise'],
    featured: ['serial-wise-stock', 'warranty-report', 'stock-summary'],
  },
  features: {
    manufacturing: false,
    jobCosting: false,
    qualityControl: false,
    serialTracking: true,
    expiryTracking: false,
    multiWarehouse: true,
    costCentre: false,
    projectTracking: false,
  },
  tax: {
    defaultGSTRate: 18,
    hsnCodeMandatory: true,
    commonHSNCodes: ['8517', '8528', '8471', '8443', '8516'],
  },
  workflow: {
    approvalRequired: [],
    autoNumbering: true,
  },
};

// Service Industry template
const serviceTemplate: IndustryConfig = {
  industryType: 'service',
  displayName: 'Service Industry',
  description: 'Service-based business with time and project tracking',
  terminology: {
    product: 'Service',
    batch: 'Project',
    category: 'Service Type',
    customer: 'Client',
    supplier: 'Vendor',
  },
  uom: {
    defaults: ['Hour', 'Day', 'Project', 'Visit', 'Session'],
    conversions: {
      'Day': { to: 'Hour', factor: 8, label: '1 Day = 8 Hours' },
    },
    allowDecimal: true,
    decimalPrecision: 2,
  },
  productAttributes: {
    enabled: ['serviceType', 'duration', 'resource'],
    required: ['serviceType'],
    tracking: 'simple',
    allowVariants: false,
  },
  pricing: {
    method: 'fixed',
    allowMRP: false,
    allowDiscounts: true,
    allowNegotiable: true,
    taxInclusive: false,
  },
  inventory: {
    valuationMethod: 'Specific Identification',
    trackExpiry: false,
    trackBatch: false,
    trackSerial: false,
    trackQuality: false,
    allowNegativeStock: true, // Services don't have stock
  },
  reports: {
    enabled: [
      'revenue-report',
      'project-profitability',
      'resource-utilization',
      'client-billing',
      'profit-loss',
    ],
    hidden: ['stock-summary', 'stock-movement', 'batch-wise', 'reorder-status'],
    featured: ['project-profitability', 'resource-utilization', 'revenue-report'],
  },
  features: {
    manufacturing: false,
    jobCosting: true,
    qualityControl: false,
    serialTracking: false,
    expiryTracking: false,
    multiWarehouse: false,
    costCentre: true,
    projectTracking: true,
  },
  tax: {
    defaultGSTRate: 18,
    hsnCodeMandatory: false,
  },
  workflow: {
    approvalRequired: ['invoice'],
    autoNumbering: true,
  },
};

// Export all templates
export const INDUSTRY_TEMPLATES: Record<IndustryType, IndustryConfig> = {
  trading: tradingTemplate,
  garment: garmentTemplate,
  dallmill: dallMillTemplate,
  printing: printingTemplate,
  manufacturing: manufacturingTemplate,
  pharma: pharmaTemplate,
  electronics: electronicsTemplate,
  service: serviceTemplate,
  custom: tradingTemplate, // Custom uses trading as base
};

// Helper function to get industry config
export const getIndustryConfig = (industryType: IndustryType): IndustryConfig => {
  return INDUSTRY_TEMPLATES[industryType] || INDUSTRY_TEMPLATES.trading;
};

// Helper function to get all available industries
export const getAvailableIndustries = (): Array<{ value: IndustryType; label: string; description: string }> => {
  return Object.entries(INDUSTRY_TEMPLATES).map(([key, config]) => ({
    value: key as IndustryType,
    label: config.displayName,
    description: config.description,
  }));
};

// Helper function to get terminology for a specific field
export const getTerminology = (industryType: IndustryType, field: string, defaultValue: string): string => {
  const config = getIndustryConfig(industryType);
  return config.terminology[field] || defaultValue;
};

// Helper function to check if a feature is enabled
export const isFeatureEnabled = (industryType: IndustryType, feature: keyof IndustryConfig['features']): boolean => {
  const config = getIndustryConfig(industryType);
  return config.features[feature] || false;
};

// Helper function to check if a report should be shown
export const isReportEnabled = (industryType: IndustryType, reportId: string): boolean => {
  const config = getIndustryConfig(industryType);
  if (config.reports.hidden.includes(reportId)) return false;
  if (config.reports.enabled.length === 0) return true; // Show all if none specified
  return config.reports.enabled.includes(reportId);
};
