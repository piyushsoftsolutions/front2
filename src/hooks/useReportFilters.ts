import { useState, useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import type { ReportFilterValues } from '../components/reports/ReportFilters';

interface UseReportFiltersOptions {
  // Initial date range (defaults to current month)
  defaultFromDate?: string;
  defaultToDate?: string;
  
  // Auto-populate with mock data if no real data available
  useMockData?: boolean;
}

export function useReportFilters(options: UseReportFiltersOptions = {}) {
  const { 
    defaultFromDate,
    defaultToDate,
    useMockData = true 
  } = options;

  // Get current company and division from auth
  const currentCompany = useSelector((state: RootState) => state.auth.company);
  const currentDivision = useSelector((state: RootState) => state.auth.division);

  // Initialize default dates
  const today = new Date();
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  const initialFromDate = defaultFromDate || firstDayOfMonth.toISOString().split('T')[0];
  const initialToDate = defaultToDate || lastDayOfMonth.toISOString().split('T')[0];

  // Filter state
  const [filters, setFilters] = useState<ReportFilterValues>({
    companyMode: 'current',
    selectedCompanyIds: currentCompany ? [currentCompany.id] : [],
    divisionMode: 'current',
    selectedDivisionIds: currentDivision ? [currentDivision.id] : [],
    fromDate: initialFromDate,
    toDate: initialToDate,
  });

  // Mock data for companies and divisions (for demo purposes)
  const mockCompanies = useMemo(() => [
    { id: '1', name: 'SmartKhata Textiles Ltd.', code: 'STL' },
    { id: '2', name: 'SmartKhata Garments Pvt. Ltd.', code: 'SGL' },
    { id: '3', name: 'SmartKhata Exports Inc.', code: 'SEI' },
    { id: '4', name: 'SmartKhata Retail Stores', code: 'SRS' },
  ], []);

  const mockDivisions = useMemo(() => [
    { id: '1', name: 'Mumbai Division', code: 'MUM', companyId: '1' },
    { id: '2', name: 'Delhi Division', code: 'DEL', companyId: '1' },
    { id: '3', name: 'Bangalore Division', code: 'BLR', companyId: '2' },
    { id: '4', name: 'Chennai Division', code: 'CHN', companyId: '2' },
    { id: '5', name: 'Export Division - US', code: 'EXP-US', companyId: '3' },
    { id: '6', name: 'Export Division - EU', code: 'EXP-EU', companyId: '3' },
    { id: '7', name: 'Retail - North', code: 'RET-N', companyId: '4' },
    { id: '8', name: 'Retail - South', code: 'RET-S', companyId: '4' },
  ], []);

  // Use mock data or real data
  const companies = useMockData ? mockCompanies : [];
  const divisions = useMockData ? mockDivisions : [];

  // Add current company/division to lists if not present (when using mock data)
  const allCompanies = useMemo(() => {
    if (!useMockData || !currentCompany) return companies;
    
    const hasCurrentCompany = companies.some(c => c.id === currentCompany.id);
    if (hasCurrentCompany) return companies;
    
    return [
      {
        id: currentCompany.id,
        name: currentCompany.name,
        code: currentCompany.code,
      },
      ...companies,
    ];
  }, [companies, currentCompany, useMockData]);

  const allDivisions = useMemo(() => {
    if (!useMockData || !currentDivision) return divisions;
    
    const hasCurrentDivision = divisions.some(d => d.id === currentDivision.id);
    if (hasCurrentDivision) return divisions;
    
    return [
      {
        id: currentDivision.id,
        name: currentDivision.name,
        code: currentDivision.code,
        companyId: currentCompany?.id || '',
      },
      ...divisions,
    ];
  }, [divisions, currentDivision, currentCompany, useMockData]);

  // Update filters
  const updateFilters = useCallback((updates: Partial<ReportFilterValues>) => {
    setFilters(prev => ({ ...prev, ...updates }));
  }, []);

  // Reset filters
  const resetFilters = useCallback(() => {
    setFilters({
      companyMode: 'current',
      selectedCompanyIds: currentCompany ? [currentCompany.id] : [],
      divisionMode: 'current',
      selectedDivisionIds: currentDivision ? [currentDivision.id] : [],
      fromDate: initialFromDate,
      toDate: initialToDate,
    });
  }, [currentCompany, currentDivision, initialFromDate, initialToDate]);

  // Get effective companies and divisions based on filter selection
  const getEffectiveCompanies = useCallback(() => {
    if (filters.companyMode === 'all') {
      return allCompanies;
    }
    if (filters.companyMode === 'current' && currentCompany) {
      return [currentCompany];
    }
    if (filters.companyMode === 'selected') {
      return allCompanies.filter(c => filters.selectedCompanyIds.includes(c.id));
    }
    return [];
  }, [filters.companyMode, filters.selectedCompanyIds, allCompanies, currentCompany]);

  const getEffectiveDivisions = useCallback(() => {
    const effectiveCompanies = getEffectiveCompanies();
    const effectiveCompanyIds = effectiveCompanies.map(c => c.id);
    
    // First filter by company
    const divisionsInCompanies = allDivisions.filter(d => 
      effectiveCompanyIds.includes(d.companyId)
    );

    // Then apply division filter
    if (filters.divisionMode === 'all') {
      return divisionsInCompanies;
    }
    if (filters.divisionMode === 'current' && currentDivision) {
      return [currentDivision];
    }
    if (filters.divisionMode === 'selected') {
      return divisionsInCompanies.filter(d => filters.selectedDivisionIds.includes(d.id));
    }
    return [];
  }, [filters.divisionMode, filters.selectedDivisionIds, allDivisions, currentDivision, getEffectiveCompanies]);

  // Check if this is a consolidated report
  const isConsolidated = useMemo(() => {
    const effectiveCompanies = getEffectiveCompanies();
    const effectiveDivisions = getEffectiveDivisions();
    
    return effectiveCompanies.length > 1 || effectiveDivisions.length > 1;
  }, [getEffectiveCompanies, getEffectiveDivisions]);

  // Get report scope description
  const getReportScope = useCallback(() => {
    const companies = getEffectiveCompanies();
    const divisions = getEffectiveDivisions();
    
    const parts: string[] = [];
    
    if (filters.companyMode === 'all') {
      parts.push('All Companies');
    } else if (companies.length === 1) {
      parts.push(companies[0].name);
    } else if (companies.length > 1) {
      parts.push(`${companies.length} Companies`);
    }
    
    if (filters.divisionMode === 'all') {
      parts.push('All Divisions');
    } else if (divisions.length === 1) {
      parts.push(divisions[0].name);
    } else if (divisions.length > 1) {
      parts.push(`${divisions.length} Divisions`);
    }
    
    return parts.join(' - ');
  }, [filters.companyMode, filters.divisionMode, getEffectiveCompanies, getEffectiveDivisions]);

  return {
    // Filter state
    filters,
    updateFilters,
    resetFilters,
    
    // Available options
    companies: allCompanies,
    divisions: allDivisions,
    
    // Current company/division
    currentCompany: currentCompany ? {
      id: currentCompany.id,
      name: currentCompany.name,
      code: currentCompany.code,
    } : undefined,
    currentDivision: currentDivision ? {
      id: currentDivision.id,
      name: currentDivision.name,
      code: currentDivision.code,
      companyId: currentCompany?.id || '',
    } : undefined,
    
    // Effective selections
    getEffectiveCompanies,
    getEffectiveDivisions,
    
    // Report scope
    isConsolidated,
    getReportScope,
  };
}
