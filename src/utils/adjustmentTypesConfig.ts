/**
 * Configuration for Bill Adjustment Types
 * This file defines the adjustment types available when settling bills in vouchers
 */

export interface AdjustmentType {
  id: string;
  name: string; // Internal name (used as field name)
  displayName: string; // Display name in UI
  accountCode: string; // Default account code
  accountName: string; // Default account name
  type: 'add' | 'subtract'; // Whether it adds to or subtracts from bill amount
  enabled: boolean; // Whether this adjustment type is active
  debitForPayment: boolean; // For payment vouchers: true = debit, false = credit
  debitForReceipt: boolean; // For receipt vouchers: true = debit, false = credit
  order: number; // Display order in UI
  description?: string; // Optional description for help text
  color?: string; // Optional color for visual distinction
}

/**
 * Default adjustment types configuration
 * These can be customized per company via settings
 */
export const DEFAULT_ADJUSTMENT_TYPES: AdjustmentType[] = [
  {
    id: 'discount',
    name: 'discountAmount',
    displayName: 'Discount',
    accountCode: '4300',
    accountName: 'Discount Received',
    type: 'subtract',
    enabled: true,
    debitForPayment: false, // Credit for payment (reduces payment)
    debitForReceipt: true, // Debit for receipt (reduces receipt)
    order: 1,
    description: 'Trade discount or early payment discount',
    color: 'green',
  },
  {
    id: 'interest',
    name: 'interestAmount',
    displayName: 'Interest / Late Fee',
    accountCode: '5700',
    accountName: 'Interest Expense',
    type: 'add',
    enabled: true,
    debitForPayment: true, // Debit for payment (increases payment)
    debitForReceipt: false, // Credit for receipt (increases receipt)
    order: 2,
    description: 'Interest charges or late payment fees',
    color: 'red',
  },
  {
    id: 'rateDifference',
    name: 'rateDifferenceAmount',
    displayName: 'Rate / Exchange Difference',
    accountCode: '4400',
    accountName: 'Exchange Gain/Loss',
    type: 'add', // Can be positive or negative
    enabled: true,
    debitForPayment: true, // Debit for payment (loss) or Credit (gain)
    debitForReceipt: false, // Credit for receipt (gain) or Debit (loss)
    order: 3,
    description: 'Foreign exchange rate differences or price variations',
    color: 'blue',
  },
  // Additional example adjustment types (disabled by default)
  {
    id: 'roundingOff',
    name: 'roundingOffAmount',
    displayName: 'Rounding Off',
    accountCode: '4500',
    accountName: 'Rounding Off',
    type: 'add', // Can be positive or negative
    enabled: false,
    debitForPayment: false,
    debitForReceipt: true,
    order: 4,
    description: 'Rounding adjustments for invoice totals',
    color: 'gray',
  },
  {
    id: 'serviceCharge',
    name: 'serviceChargeAmount',
    displayName: 'Service Charge',
    accountCode: '5800',
    accountName: 'Service Charges',
    type: 'add',
    enabled: false,
    debitForPayment: true,
    debitForReceipt: false,
    order: 5,
    description: 'Additional service charges or handling fees',
    color: 'orange',
  },
  {
    id: 'bankCharges',
    name: 'bankChargesAmount',
    displayName: 'Bank Charges',
    accountCode: '5900',
    accountName: 'Bank Charges',
    type: 'add',
    enabled: false,
    debitForPayment: true,
    debitForReceipt: false,
    order: 6,
    description: 'Bank transaction charges or processing fees',
    color: 'purple',
  },
  {
    id: 'tcsAmount',
    name: 'tcsAmount',
    displayName: 'TCS (Tax Collected at Source)',
    accountCode: '2400',
    accountName: 'TCS Payable',
    type: 'add',
    enabled: false,
    debitForPayment: false,
    debitForReceipt: false,
    order: 7,
    description: 'Tax Collected at Source on sales',
    color: 'indigo',
  },
];

/**
 * Get enabled adjustment types
 */
export const getEnabledAdjustmentTypes = (
  customTypes?: AdjustmentType[]
): AdjustmentType[] => {
  const types = customTypes || DEFAULT_ADJUSTMENT_TYPES;
  return types.filter((type) => type.enabled).sort((a, b) => a.order - b.order);
};

/**
 * Get adjustment type by ID
 */
export const getAdjustmentTypeById = (
  id: string,
  customTypes?: AdjustmentType[]
): AdjustmentType | undefined => {
  const types = customTypes || DEFAULT_ADJUSTMENT_TYPES;
  return types.find((type) => type.id === id);
};

/**
 * Get adjustment type by name
 */
export const getAdjustmentTypeByName = (
  name: string,
  customTypes?: AdjustmentType[]
): AdjustmentType | undefined => {
  const types = customTypes || DEFAULT_ADJUSTMENT_TYPES;
  return types.find((type) => type.name === name);
};

/**
 * Calculate net payment amount with adjustments
 */
export const calculateNetPayment = (
  billAmount: number,
  adjustments: Record<string, number>,
  customTypes?: AdjustmentType[]
): number => {
  const types = getEnabledAdjustmentTypes(customTypes);
  let netAmount = billAmount;

  types.forEach((type) => {
    const adjustmentValue = adjustments[type.name] || 0;
    if (type.type === 'subtract') {
      netAmount -= adjustmentValue;
    } else {
      netAmount += adjustmentValue;
    }
  });

  return netAmount;
};

/**
 * Validate adjustment configuration
 */
export const validateAdjustmentType = (
  type: Partial<AdjustmentType>
): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!type.id) errors.push('ID is required');
  if (!type.name) errors.push('Name is required');
  if (!type.displayName) errors.push('Display name is required');
  if (!type.accountCode) errors.push('Account code is required');
  if (!type.accountName) errors.push('Account name is required');
  if (!type.type || !['add', 'subtract'].includes(type.type)) {
    errors.push('Type must be either "add" or "subtract"');
  }
  if (typeof type.order !== 'number') errors.push('Order must be a number');

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Create a new adjustment type with defaults
 */
export const createAdjustmentType = (
  partial: Partial<AdjustmentType>
): AdjustmentType => {
  return {
    id: partial.id || `adj_${Date.now()}`,
    name: partial.name || '',
    displayName: partial.displayName || '',
    accountCode: partial.accountCode || '',
    accountName: partial.accountName || '',
    type: partial.type || 'add',
    enabled: partial.enabled ?? true,
    debitForPayment: partial.debitForPayment ?? true,
    debitForReceipt: partial.debitForReceipt ?? false,
    order: partial.order ?? 999,
    description: partial.description,
    color: partial.color,
  };
};
