// Shared configuration for line items fields across all modules
// Supports separate configurations for Purchase and Sales modules

export interface LineItemsFieldConfig {
  quantityRequired: boolean;
  quantityVisible: boolean;
  unitRequired: boolean;
  unitVisible: boolean;
  rateRequired: boolean;
  rateVisible: boolean;
  hsnCodeRequired: boolean;
  hsnCodeVisible: boolean;
  productCodeRequired: boolean;
  productCodeVisible: boolean;
  discountRequired: boolean;
  discountVisible: boolean;
  taxRequired: boolean;
  taxVisible: boolean;
  moqRequired: boolean;
  moqVisible: boolean;
  packingRequired: boolean;
  packingVisible: boolean;
  weightRequired: boolean;
  weightVisible: boolean;
  weightUnitRequired: boolean;
  weightUnitVisible: boolean;
  postingAccountRequired: boolean;
  postingAccountVisible: boolean;
}

export const defaultLineItemsConfig: LineItemsFieldConfig = {
  quantityRequired: true,
  quantityVisible: true,
  unitRequired: false,
  unitVisible: true,
  rateRequired: true,
  rateVisible: true,
  hsnCodeRequired: false,
  hsnCodeVisible: true,
  productCodeRequired: false,
  productCodeVisible: true,
  discountRequired: false,
  discountVisible: true,
  taxRequired: false,
  taxVisible: true,
  moqRequired: false,
  moqVisible: true,
  packingRequired: false,
  packingVisible: true,
  weightRequired: false,
  weightVisible: true,
  weightUnitRequired: false,
  weightUnitVisible: true,
  postingAccountRequired: false,
  postingAccountVisible: true
};

export type LineItemsConfigType = 'purchase' | 'sales';

export function getLineItemsConfig(type: LineItemsConfigType = 'sales'): LineItemsFieldConfig {
  const key = `lineItemsConfig_${type}`;
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      return { ...defaultLineItemsConfig, ...JSON.parse(saved) };
    } catch (e) {
      console.error(`Failed to load ${type} line items config:`, e);
    }
  }
  return defaultLineItemsConfig;
}

export function saveLineItemsConfig(config: LineItemsFieldConfig, type: LineItemsConfigType = 'sales'): void {
  const key = `lineItemsConfig_${type}`;
  localStorage.setItem(key, JSON.stringify(config));
}

// Backward compatibility - migrate old config if exists
export function migrateOldConfig(): void {
  const oldConfig = localStorage.getItem('lineItemsConfig');
  if (oldConfig && !localStorage.getItem('lineItemsConfig_sales')) {
    try {
      const config = JSON.parse(oldConfig);
      // Apply old config to both purchase and sales
      localStorage.setItem('lineItemsConfig_sales', oldConfig);
      localStorage.setItem('lineItemsConfig_purchase', oldConfig);
      // Remove old key
      localStorage.removeItem('lineItemsConfig');
    } catch (e) {
      console.error('Failed to migrate old line items config:', e);
    }
  }
}
