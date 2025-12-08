import { useState, useEffect } from "react";
import { Card } from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { 
  Building2, 
  Network, 
  Calendar, 
  Filter,
  X,
  Check,
  ChevronDown
} from "lucide-react";
import { Badge } from "../ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";

export interface ReportFilterValues {
  // Company & Division
  companyMode: 'current' | 'selected' | 'all';
  selectedCompanyIds: string[];
  divisionMode: 'current' | 'selected' | 'all';
  selectedDivisionIds: string[];
  
  // Date Range
  fromDate: string;
  toDate: string;
  
  // Financial Year
  financialYear?: string;
  
  // Additional filters (can be extended)
  [key: string]: any;
}

interface Company {
  id: string;
  name: string;
  code?: string;
}

interface Division {
  id: string;
  name: string;
  code?: string;
  companyId: string;
}

interface ReportFiltersProps {
  values: ReportFilterValues;
  onChange: (values: ReportFilterValues) => void;
  onGenerate?: () => void;
  
  // Current company/division from auth
  currentCompany?: Company;
  currentDivision?: Division;
  
  // Available companies and divisions
  companies?: Company[];
  divisions?: Division[];
  
  // Show/hide specific filters
  showCompanySelection?: boolean;
  showDivisionSelection?: boolean;
  showDateRange?: boolean;
  showFinancialYear?: boolean;
  
  // Custom additional filters
  additionalFilters?: React.ReactNode;
  
  // Loading state
  loading?: boolean;
}

export function ReportFilters({
  values,
  onChange,
  onGenerate,
  currentCompany,
  currentDivision,
  companies = [],
  divisions = [],
  showCompanySelection = true,
  showDivisionSelection = true,
  showDateRange = true,
  showFinancialYear = false,
  additionalFilters,
  loading = false,
}: ReportFiltersProps) {
  const [companyPopoverOpen, setCompanyPopoverOpen] = useState(false);
  const [divisionPopoverOpen, setDivisionPopoverOpen] = useState(false);

  // Update values helper
  const updateValues = (updates: Partial<ReportFilterValues>) => {
    onChange({ ...values, ...updates });
  };

  // Get filtered divisions based on selected companies
  const getFilteredDivisions = () => {
    if (values.companyMode === 'all') {
      return divisions;
    }
    if (values.companyMode === 'current' && currentCompany) {
      return divisions.filter(d => d.companyId === currentCompany.id);
    }
    if (values.companyMode === 'selected') {
      return divisions.filter(d => values.selectedCompanyIds.includes(d.companyId));
    }
    return [];
  };

  const filteredDivisions = getFilteredDivisions();

  // Company selection handlers
  const handleCompanyModeChange = (mode: 'current' | 'selected' | 'all') => {
    updateValues({
      companyMode: mode,
      selectedCompanyIds: mode === 'current' && currentCompany ? [currentCompany.id] : [],
      // Reset division selection when company changes
      divisionMode: 'current',
      selectedDivisionIds: currentDivision ? [currentDivision.id] : [],
    });
  };

  const toggleCompanySelection = (companyId: string) => {
    const newSelection = values.selectedCompanyIds.includes(companyId)
      ? values.selectedCompanyIds.filter(id => id !== companyId)
      : [...values.selectedCompanyIds, companyId];
    
    updateValues({ selectedCompanyIds: newSelection });
  };

  const selectAllCompanies = () => {
    updateValues({ selectedCompanyIds: companies.map(c => c.id) });
  };

  const clearAllCompanies = () => {
    updateValues({ selectedCompanyIds: [] });
  };

  // Division selection handlers
  const handleDivisionModeChange = (mode: 'current' | 'selected' | 'all') => {
    updateValues({
      divisionMode: mode,
      selectedDivisionIds: mode === 'current' && currentDivision ? [currentDivision.id] : [],
    });
  };

  const toggleDivisionSelection = (divisionId: string) => {
    const newSelection = values.selectedDivisionIds.includes(divisionId)
      ? values.selectedDivisionIds.filter(id => id !== divisionId)
      : [...values.selectedDivisionIds, divisionId];
    
    updateValues({ selectedDivisionIds: newSelection });
  };

  const selectAllDivisions = () => {
    updateValues({ selectedDivisionIds: filteredDivisions.map(d => d.id) });
  };

  const clearAllDivisions = () => {
    updateValues({ selectedDivisionIds: [] });
  };

  // Get display text for selections
  const getCompanyDisplayText = () => {
    if (values.companyMode === 'all') return 'All Companies';
    if (values.companyMode === 'current' && currentCompany) return currentCompany.name;
    if (values.companyMode === 'selected') {
      const count = values.selectedCompanyIds.length;
      if (count === 0) return 'Select Companies';
      if (count === 1) {
        const company = companies.find(c => c.id === values.selectedCompanyIds[0]);
        return company?.name || 'Selected';
      }
      return `${count} Companies Selected`;
    }
    return 'Select Company';
  };

  const getDivisionDisplayText = () => {
    if (values.divisionMode === 'all') return 'All Divisions';
    if (values.divisionMode === 'current' && currentDivision) return currentDivision.name;
    if (values.divisionMode === 'selected') {
      const count = values.selectedDivisionIds.length;
      if (count === 0) return 'Select Divisions';
      if (count === 1) {
        const division = filteredDivisions.find(d => d.id === values.selectedDivisionIds[0]);
        return division?.name || 'Selected';
      }
      return `${count} Divisions Selected`;
    }
    return 'Select Division';
  };

  return (
    <Card className="p-4 print:hidden">
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-4 w-4 text-saffron-600" />
          <h3 className="font-semibold">Report Filters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Company Selection */}
          {showCompanySelection && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-saffron-600" />
                Company
              </Label>
              
              <div className="space-y-2">
                {/* Mode Selection */}
                <Select
                  value={values.companyMode}
                  onValueChange={(value) => handleCompanyModeChange(value as any)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">Current</Badge>
                        {currentCompany?.name || 'Current Company'}
                      </div>
                    </SelectItem>
                    <SelectItem value="selected">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">Custom</Badge>
                        Select Companies
                      </div>
                    </SelectItem>
                    <SelectItem value="all">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                          Consolidated
                        </Badge>
                        All Companies
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>

                {/* Multi-select for custom mode */}
                {values.companyMode === 'selected' && (
                  <Popover open={companyPopoverOpen} onOpenChange={setCompanyPopoverOpen}>
                    <PopoverTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-between"
                        size="sm"
                      >
                        <span className="truncate">{getCompanyDisplayText()}</span>
                        <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80" align="start">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-sm">Select Companies</h4>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={selectAllCompanies}
                              className="h-7 text-xs"
                            >
                              All
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={clearAllCompanies}
                              className="h-7 text-xs"
                            >
                              Clear
                            </Button>
                          </div>
                        </div>
                        <Separator />
                        <div className="max-h-64 overflow-y-auto space-y-2">
                          {companies.map((company) => (
                            <div
                              key={company.id}
                              className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                              onClick={() => toggleCompanySelection(company.id)}
                            >
                              <Checkbox
                                checked={values.selectedCompanyIds.includes(company.id)}
                                onCheckedChange={() => toggleCompanySelection(company.id)}
                              />
                              <div className="flex-1">
                                <div className="font-medium text-sm">{company.name}</div>
                                {company.code && (
                                  <div className="text-xs text-muted-foreground">{company.code}</div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                )}

                {/* Selected count badge */}
                {values.companyMode === 'selected' && values.selectedCompanyIds.length > 0 && (
                  <div className="flex gap-1 flex-wrap">
                    {values.selectedCompanyIds.length <= 3 ? (
                      values.selectedCompanyIds.map(id => {
                        const company = companies.find(c => c.id === id);
                        return company ? (
                          <Badge key={id} variant="secondary" className="text-xs">
                            {company.code || company.name}
                          </Badge>
                        ) : null;
                      })
                    ) : (
                      <Badge variant="secondary" className="text-xs">
                        {values.selectedCompanyIds.length} selected
                      </Badge>
                    )}
                  </div>
                )}

                {values.companyMode === 'all' && (
                  <Badge className="w-full justify-center bg-blue-50 text-blue-700 border-blue-200">
                    Consolidated Report - All Companies
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Division Selection */}
          {showDivisionSelection && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Network className="h-4 w-4 text-saffron-600" />
                Division
              </Label>
              
              <div className="space-y-2">
                {/* Mode Selection */}
                <Select
                  value={values.divisionMode}
                  onValueChange={(value) => handleDivisionModeChange(value as any)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">Current</Badge>
                        {currentDivision?.name || 'Current Division'}
                      </div>
                    </SelectItem>
                    <SelectItem value="selected">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">Custom</Badge>
                        Select Divisions
                      </div>
                    </SelectItem>
                    <SelectItem value="all">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                          Consolidated
                        </Badge>
                        All Divisions
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>

                {/* Multi-select for custom mode */}
                {values.divisionMode === 'selected' && (
                  <Popover open={divisionPopoverOpen} onOpenChange={setDivisionPopoverOpen}>
                    <PopoverTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-between"
                        size="sm"
                      >
                        <span className="truncate">{getDivisionDisplayText()}</span>
                        <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80" align="start">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-sm">Select Divisions</h4>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={selectAllDivisions}
                              className="h-7 text-xs"
                            >
                              All
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={clearAllDivisions}
                              className="h-7 text-xs"
                            >
                              Clear
                            </Button>
                          </div>
                        </div>
                        <Separator />
                        <div className="max-h-64 overflow-y-auto space-y-2">
                          {filteredDivisions.map((division) => (
                            <div
                              key={division.id}
                              className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                              onClick={() => toggleDivisionSelection(division.id)}
                            >
                              <Checkbox
                                checked={values.selectedDivisionIds.includes(division.id)}
                                onCheckedChange={() => toggleDivisionSelection(division.id)}
                              />
                              <div className="flex-1">
                                <div className="font-medium text-sm">{division.name}</div>
                                {division.code && (
                                  <div className="text-xs text-muted-foreground">{division.code}</div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                )}

                {/* Selected count badge */}
                {values.divisionMode === 'selected' && values.selectedDivisionIds.length > 0 && (
                  <div className="flex gap-1 flex-wrap">
                    {values.selectedDivisionIds.length <= 3 ? (
                      values.selectedDivisionIds.map(id => {
                        const division = filteredDivisions.find(d => d.id === id);
                        return division ? (
                          <Badge key={id} variant="secondary" className="text-xs">
                            {division.code || division.name}
                          </Badge>
                        ) : null;
                      })
                    ) : (
                      <Badge variant="secondary" className="text-xs">
                        {values.selectedDivisionIds.length} selected
                      </Badge>
                    )}
                  </div>
                )}

                {values.divisionMode === 'all' && (
                  <Badge className="w-full justify-center bg-blue-50 text-blue-700 border-blue-200">
                    Consolidated - All Divisions
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Date Range */}
          {showDateRange && (
            <>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-saffron-600" />
                  From Date
                </Label>
                <Input
                  type="date"
                  value={values.fromDate}
                  onChange={(e) => updateValues({ fromDate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-saffron-600" />
                  To Date
                </Label>
                <Input
                  type="date"
                  value={values.toDate}
                  onChange={(e) => updateValues({ toDate: e.target.value })}
                />
              </div>
            </>
          )}

          {/* Financial Year */}
          {showFinancialYear && (
            <div className="space-y-2">
              <Label>Financial Year</Label>
              <Select
                value={values.financialYear}
                onValueChange={(value) => updateValues({ financialYear: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select FY" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-25">FY 2024-25</SelectItem>
                  <SelectItem value="2023-24">FY 2023-24</SelectItem>
                  <SelectItem value="2022-23">FY 2022-23</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {/* Additional Custom Filters */}
        {additionalFilters && (
          <>
            <Separator className="my-4" />
            {additionalFilters}
          </>
        )}

        {/* Generate Button */}
        {onGenerate && (
          <>
            <Separator className="my-4" />
            <div className="flex justify-end">
              <Button 
                onClick={onGenerate}
                className="saffron-gradient"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Filter className="h-4 w-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
