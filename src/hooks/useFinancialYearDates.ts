/**
 * Hook to get financial year date range from the current company
 * Provides min/max date restrictions for date pickers
 */

import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { parseFinancialYear } from '../utils/dateUtils';

interface FinancialYearDates {
  fromDate: Date;
  toDate: Date;
  financialYear: string;
  isWithinRange: (date: Date) => boolean;
}

/**
 * Get financial year date range from the currently selected company
 * Returns date range and validation function
 */
export function useFinancialYearDates(): FinancialYearDates {
  const company = useSelector((state: RootState) => state.auth.company);
  
  const financialYearDates = useMemo(() => {
    // Default to current financial year if no company selected
    const financialYear = company?.financialYear || '2024-25';
    const { from, to } = parseFinancialYear(financialYear);
    
    return {
      fromDate: from,
      toDate: to,
      financialYear,
      isWithinRange: (date: Date) => {
        return date >= from && date <= to;
      },
    };
  }, [company?.financialYear]);
  
  return financialYearDates;
}
