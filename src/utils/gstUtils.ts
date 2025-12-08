/**
 * GST Utility Functions for Indian Tax Calculations
 * 
 * GST Rules:
 * - Intra-State Transaction (same state): CGST + SGST (50% each)
 * - Inter-State Transaction (different states): IGST (100%)
 */

export interface GSTBreakdown {
  cgst: number;
  sgst: number;
  igst: number;
  totalGst: number;
  isInterState: boolean;
}

export interface GSTCalculationInput {
  taxableAmount: number;
  gstRate: number;
  buyerState: string;
  sellerState: string;
}

/**
 * Calculate GST breakdown based on buyer and seller states
 */
export function calculateGSTBreakdown(input: GSTCalculationInput): GSTBreakdown {
  const { taxableAmount, gstRate, buyerState, sellerState } = input;
  
  const totalGst = (taxableAmount * gstRate) / 100;
  const isInterState = buyerState !== sellerState;
  
  if (isInterState) {
    // Inter-state: IGST only
    return {
      cgst: 0,
      sgst: 0,
      igst: totalGst,
      totalGst,
      isInterState: true,
    };
  } else {
    // Intra-state: CGST + SGST (50% each)
    const cgst = totalGst / 2;
    const sgst = totalGst / 2;
    
    return {
      cgst,
      sgst,
      igst: 0,
      totalGst,
      isInterState: false,
    };
  }
}

/**
 * Calculate GST breakdown for multiple line items
 */
export function calculateLineItemsGSTBreakdown(
  lineItems: Array<{
    taxableAmount: number;
    gstRate: number;
  }>,
  buyerState: string,
  sellerState: string
): GSTBreakdown {
  const breakdown: GSTBreakdown = {
    cgst: 0,
    sgst: 0,
    igst: 0,
    totalGst: 0,
    isInterState: buyerState !== sellerState,
  };
  
  lineItems.forEach(item => {
    const itemBreakdown = calculateGSTBreakdown({
      taxableAmount: item.taxableAmount,
      gstRate: item.gstRate,
      buyerState,
      sellerState,
    });
    
    breakdown.cgst += itemBreakdown.cgst;
    breakdown.sgst += itemBreakdown.sgst;
    breakdown.igst += itemBreakdown.igst;
    breakdown.totalGst += itemBreakdown.totalGst;
  });
  
  return breakdown;
}

/**
 * Format currency in Indian format with 2 decimals
 */
export function formatIndianCurrency(amount: number): string {
  return amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Get GST rate label with percentage
 */
export function getGSTRateLabel(rate: number): string {
  return `${rate}% GST`;
}

/**
 * Check if transaction is inter-state
 */
export function isInterStateTransaction(buyerState: string, sellerState: string): boolean {
  return buyerState !== sellerState;
}

/**
 * Get tax type label
 */
export function getTaxTypeLabel(buyerState: string, sellerState: string): string {
  return isInterStateTransaction(buyerState, sellerState) 
    ? 'IGST (Inter-State)' 
    : 'CGST + SGST (Intra-State)';
}

/**
 * Calculate reverse GST (from total including GST)
 */
export function calculateReverseGST(totalAmount: number, gstRate: number): {
  taxableAmount: number;
  gstAmount: number;
} {
  const taxableAmount = (totalAmount * 100) / (100 + gstRate);
  const gstAmount = totalAmount - taxableAmount;
  
  return {
    taxableAmount,
    gstAmount,
  };
}
