import { useState, useMemo, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import {
  Search,
  Filter,
  Download,
  Eye,
  EyeOff,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  X,
  MoreVertical,
  Columns,
  FileDown,
  FileSpreadsheet,
  Printer,
  RefreshCw,
  Settings2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { cn } from "./ui/utils";

export interface ColumnDef<T = any> {
  id: string;
  header: string;
  accessorKey?: string;
  accessorFn?: (row: T) => any;
  cell?: (row: T) => React.ReactNode;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  filterType?: 'text' | 'select' | 'date' | 'number' | 'boolean' | 'date-range';
  filterOptions?: { label: string; value: string }[];
  width?: string;
  minWidth?: string;
  align?: 'left' | 'center' | 'right';
}

// Server-side pagination metadata
export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

// Server-side table state
export interface ServerSideState {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

interface AdvancedDataTableProps<T = any> {
  data: T[];
  columns: ColumnDef<T>[];
  title?: string;
  description?: string;
  onRowClick?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onView?: (row: T) => void;
  enableSelection?: boolean;
  onSelectionChange?: (selected: T[]) => void;
  enableExport?: boolean;
  enableColumnVisibility?: boolean;
  enableFiltering?: boolean;
  enableSorting?: boolean;
  enablePagination?: boolean;
  pageSize?: number;
  customActions?: (row: T) => React.ReactNode;
  rowClassName?: (row: T) => string;
  emptyMessage?: string;
  searchPlaceholder?: string;
  loading?: boolean;
  isLoading?: boolean;
  // Server-side pagination props
  serverSide?: boolean;
  paginationMeta?: PaginationMeta;
  onServerStateChange?: (state: ServerSideState) => void;
  searchKeys?: string[];
}

export function AdvancedDataTable<T extends Record<string, any>>({
  data,
  columns,
  title,
  description,
  onRowClick,
  onEdit,
  onDelete,
  onView,
  enableSelection = true,
  onSelectionChange,
  enableExport = true,
  enableColumnVisibility = true,
  enableFiltering = true,
  enableSorting = true,
  enablePagination = true,
  pageSize = 10,
  customActions,
  rowClassName,
  emptyMessage = "No data available",
  searchPlaceholder = "Search...",
  loading = false,
  isLoading = false,
  // Server-side pagination props
  serverSide = false,
  paginationMeta,
  onServerStateChange,
  searchKeys,
}: AdvancedDataTableProps<T>) {
  // State
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>(
    columns.reduce((acc, col) => ({ ...acc, [col.id]: true }), {})
  );
  const [sorting, setSorting] = useState<{ column: string; direction: 'asc' | 'desc' } | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(pageSize);
  const [density, setDensity] = useState<'compact' | 'normal' | 'comfortable'>('normal');

  // Handle server-side state changes
  const handleServerStateChange = (newState: Partial<ServerSideState>) => {
    if (serverSide && onServerStateChange) {
      onServerStateChange({
        page: currentPage,
        limit: itemsPerPage,
        search: globalFilter,
        sortBy: sorting?.column,
        sortOrder: sorting?.direction,
        filters: columnFilters,
        ...newState,
      });
    }
  };

  // Get cell value
  const getCellValue = (row: T, column: ColumnDef<T>) => {
    if (column.accessorFn) {
      return column.accessorFn(row);
    }
    if (column.accessorKey) {
      return row[column.accessorKey];
    }
    return '';
  };

  // Client-side filtering (only when not server-side)
  const filteredData = useMemo(() => {
    if (serverSide) return data; // Don't filter on client side

    let filtered = [...data];

    // Global filter
    if (globalFilter) {
      filtered = filtered.filter(row =>
        columns.some(col => {
          const value = getCellValue(row, col);
          return String(value).toLowerCase().includes(globalFilter.toLowerCase());
        })
      );
    }

    // Column filters
    Object.entries(columnFilters).forEach(([columnId, filterValue]) => {
      if (filterValue) {
        const column = columns.find(col => col.id === columnId);
        if (column) {
          filtered = filtered.filter(row => {
            const value = getCellValue(row, column);
            return String(value).toLowerCase().includes(filterValue.toLowerCase());
          });
        }
      }
    });

    return filtered;
  }, [data, globalFilter, columnFilters, columns, serverSide]);

  // Client-side sorting (only when not server-side)
  const sortedData = useMemo(() => {
    if (serverSide) return filteredData; // Don't sort on client side

    if (!sorting) return filteredData;

    const column = columns.find(col => col.id === sorting.column);
    if (!column) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = getCellValue(a, column);
      const bValue = getCellValue(b, column);

      if (aValue === bValue) return 0;

      const comparison = aValue > bValue ? 1 : -1;
      return sorting.direction === 'asc' ? comparison : -comparison;
    });
  }, [filteredData, sorting, columns, serverSide]);

  // Client-side pagination (only when not server-side)
  const paginatedData = useMemo(() => {
    if (serverSide) return sortedData; // Server already paginated

    if (!enablePagination) return sortedData;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return sortedData.slice(startIndex, endIndex);
  }, [sortedData, currentPage, itemsPerPage, enablePagination, serverSide]);

  // Calculate pagination values
  const totalItems = serverSide && paginationMeta ? paginationMeta.totalItems : sortedData.length;
  const totalPages = serverSide && paginationMeta ? paginationMeta.totalPages : Math.ceil(sortedData.length / itemsPerPage);
  const effectivePage = serverSide && paginationMeta ? paginationMeta.currentPage : currentPage;
  const startRow = totalItems === 0 ? 0 : (effectivePage - 1) * itemsPerPage + 1;
  const endRow = serverSide && paginationMeta 
    ? Math.min(effectivePage * itemsPerPage, paginationMeta.totalItems)
    : Math.min(effectivePage * itemsPerPage, sortedData.length);

  // Visible columns
  const visibleColumns = columns.filter(col => columnVisibility[col.id]);

  // Handlers
  const toggleSort = (columnId: string) => {
    if (!enableSorting) return;

    setSorting(prev => {
      if (!prev || prev.column !== columnId) {
        return { column: columnId, direction: 'asc' };
      }
      if (prev.direction === 'asc') {
        return { column: columnId, direction: 'desc' };
      }
      return null;
    });
  };

  const toggleColumnVisibility = (columnId: string) => {
    setColumnVisibility(prev => ({ ...prev, [columnId]: !prev[columnId] }));
  };

  const toggleAllRows = () => {
    const newSelected = selectedRows.size === paginatedData.length 
      ? new Set<number>() 
      : new Set(paginatedData.map((_, index) => index));
    
    setSelectedRows(newSelected);
    
    // Call onSelectionChange with actual data rows
    if (onSelectionChange) {
      const selectedData = Array.from(newSelected).map(index => paginatedData[index]);
      onSelectionChange(selectedData);
    }
  };

  const toggleRow = (index: number) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedRows(newSelected);
    
    // Call onSelectionChange with actual data rows
    if (onSelectionChange) {
      const selectedData = Array.from(newSelected).map(i => paginatedData[i]);
      onSelectionChange(selectedData);
    }
  };

  const clearFilters = () => {
    setGlobalFilter("");
    setColumnFilters({});
  };

  const exportToCSV = () => {
    const headers = visibleColumns.map(col => col.header).join(',');
    const rows = sortedData.map(row =>
      visibleColumns.map(col => {
        const value = getCellValue(row, col);
        // Escape commas and quotes
        const escaped = String(value).replace(/"/g, '""');
        return `"${escaped}"`;
      }).join(',')
    );

    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title || 'data'}-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const exportToExcel = () => {
    // For simplicity, we'll export as CSV with .xls extension
    // In a real app, you might use a library like xlsx
    const headers = visibleColumns.map(col => col.header).join('\t');
    const rows = sortedData.map(row =>
      visibleColumns.map(col => String(getCellValue(row, col))).join('\t')
    );

    const excel = [headers, ...rows].join('\n');
    const blob = new Blob([excel], { type: 'application/vnd.ms-excel' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title || 'data'}-${new Date().toISOString().split('T')[0]}.xls`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const densityClasses = {
    compact: 'py-1 text-sm',
    normal: 'py-2',
    comfortable: 'py-3',
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          {title && <h3 className="text-lg font-medium">{title}</h3>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      
      </div>

      {/* Filters and Actions Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={searchPlaceholder}
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="pl-8"
            />
          </div>

          {enableFiltering && Object.keys(columnFilters).length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {selectedRows.size > 0 && (
            <Badge variant="secondary">
              {selectedRows.size} selected
            </Badge>
          )}

          {enableExport && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Export Data</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={exportToCSV}>
                  <FileDown className="h-4 w-4 mr-2" />
                  Export as CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportToExcel}>
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Export as Excel
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => window.print()}>
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {enableColumnVisibility && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Columns className="h-4 w-4 mr-2" />
                  Columns
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Toggle Columns</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {columns.map(column => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={columnVisibility[column.id]}
                    onCheckedChange={() => toggleColumnVisibility(column.id)}
                  >
                    {column.header}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings2 className="h-4 w-4 mr-2" />
                Options
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Table Density</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setDensity('compact')}>
                <div className="flex items-center justify-between w-full">
                  Compact
                  {density === 'compact' && <Badge variant="secondary" className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDensity('normal')}>
                <div className="flex items-center justify-between w-full">
                  Normal
                  {density === 'normal' && <Badge variant="secondary" className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDensity('comfortable')}>
                <div className="flex items-center justify-between w-full">
                  Comfortable
                  {density === 'comfortable' && <Badge variant="secondary" className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Active Filters */}
      {Object.entries(columnFilters).some(([_, value]) => value) && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(columnFilters).map(([columnId, filterValue]) => {
            if (!filterValue) return null;
            const column = columns.find(col => col.id === columnId);
            return (
              <Badge key={columnId} variant="outline" className="gap-1">
                {column?.header}: {filterValue}
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => setColumnFilters(prev => ({ ...prev, [columnId]: '' }))}
                />
              </Badge>
            );
          })}
        </div>
      )}

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50 sticky top-0">
              <TableRow>
                {enableSelection && (
                  <TableHead className={cn("w-12", densityClasses[density])}>
                    <Checkbox
                      checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                      onCheckedChange={toggleAllRows}
                    />
                  </TableHead>
                )}
                {visibleColumns.map(column => (
                  <TableHead
                    key={column.id}
                    style={{ width: column.width, minWidth: column.minWidth }}
                    className={cn(
                      densityClasses[density],
                      column.align === 'right' && 'text-right',
                      column.align === 'center' && 'text-center'
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 flex-1">
                        <span>{column.header}</span>
                        {enableSorting && column.enableSorting !== false && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={() => toggleSort(column.id)}
                          >
                            {sorting?.column === column.id ? (
                              sorting?.direction === 'asc' ? (
                                <ArrowUp className="h-3 w-3" />
                              ) : (
                                <ArrowDown className="h-3 w-3" />
                              )
                            ) : (
                              <ArrowUpDown className="h-3 w-3 opacity-50" />
                            )}
                          </Button>
                        )}
                      </div>
                      {enableFiltering && column.enableFiltering !== false && (
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className={cn(
                                "h-6 w-6 p-0",
                                columnFilters[column.id] && "text-primary"
                              )}
                            >
                              <Filter className="h-3 w-3" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-56" align="start">
                            <div className="space-y-2">
                              <Label>Filter {column.header}</Label>
                              {column.filterType === 'select' && column.filterOptions ? (
                                <Select
                                  value={columnFilters[column.id] || ''}
                                  onValueChange={(value) =>
                                    setColumnFilters(prev => ({ ...prev, [column.id]: value }))
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select..." />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {column.filterOptions.map(option => (
                                      <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              ) : (
                                <Input
                                  type={column.filterType || 'text'}
                                  placeholder={`Filter ${(column.header || '').toLowerCase()}...`}
                                  value={columnFilters[column.id] || ''}
                                  onChange={(e) =>
                                    setColumnFilters(prev => ({ ...prev, [column.id]: e.target.value }))
                                  }
                                />
                              )}
                              {columnFilters[column.id] && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    setColumnFilters(prev => ({ ...prev, [column.id]: '' }))
                                  }
                                  className="w-full"
                                >
                                  Clear
                                </Button>
                              )}
                            </div>
                          </PopoverContent>
                        </Popover>
                      )}
                    </div>
                  </TableHead>
                ))}
                {(onEdit || onDelete || onView || customActions) && (
                  <TableHead className={cn("w-20 text-right", densityClasses[density])}>Actions</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={visibleColumns.length + (enableSelection ? 1 : 0) + (onEdit || onDelete || onView || customActions ? 1 : 0)}
                    className="text-center py-8 text-muted-foreground"
                  >
                    {emptyMessage}
                  </TableCell>
                </TableRow>
              ) : (
                paginatedData.map((row, rowIndex) => (
                  <TableRow
                    key={rowIndex}
                    className={cn(
                      onRowClick && "cursor-pointer hover:bg-muted/50",
                      rowClassName?.(row)
                    )}
                    onClick={() => onRowClick?.(row)}
                  >
                    {enableSelection && (
                      <TableCell className={densityClasses[density]} onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedRows.has(rowIndex)}
                          onCheckedChange={() => toggleRow(rowIndex)}
                        />
                      </TableCell>
                    )}
                    {visibleColumns.map(column => (
                      <TableCell
                        key={column.id}
                        className={cn(
                          densityClasses[density],
                          column.align === 'right' && 'text-right',
                          column.align === 'center' && 'text-center'
                        )}
                      >
                        {column.cell ? column.cell(row) : getCellValue(row, column)}
                      </TableCell>
                    ))}
                    {(onEdit || onDelete || onView || customActions) && (
                      <TableCell className={cn("text-right", densityClasses[density])} onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {onView && (
                              <DropdownMenuItem onClick={() => onView(row)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View
                              </DropdownMenuItem>
                            )}
                            {onEdit && (
                              <DropdownMenuItem onClick={() => onEdit(row)}>
                                Edit
                              </DropdownMenuItem>
                            )}
                            {onDelete && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => onDelete(row)}
                                  className="text-destructive"
                                >
                                  Delete
                                </DropdownMenuItem>
                              </>
                            )}
                            {customActions && customActions(row)}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer - MUI DataGrid Style */}
        <div className="border-t bg-muted/30">
          <div className="flex items-center justify-between px-4 py-2">
            {/* Left side - Row count info */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              {sortedData.length > 0 ? (
                <>
                  <span>
                    Showing <span className="font-medium text-foreground">{startRow}</span>-
                    <span className="font-medium text-foreground">{endRow}</span> of{' '}
                    <span className="font-medium text-foreground">{totalItems}</span>
                  </span>
                  {selectedRows.size > 0 && (
                    <span className="text-primary">
                      ({selectedRows.size} selected)
                    </span>
                  )}
                </>
              ) : (
                <span>No rows</span>
              )}
            </div>

            {/* Right side - Pagination controls */}
            {enablePagination && sortedData.length > 0 && (
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Label className="text-sm text-muted-foreground whitespace-nowrap">Rows per page:</Label>
                  <Select
                    value={String(itemsPerPage)}
                    onValueChange={(value) => {
                      setItemsPerPage(Number(value));
                      setCurrentPage(1);
                    }}
                  >
                    <SelectTrigger className="w-[70px] h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[10, 20, 50, 100].map(size => (
                        <SelectItem key={size} value={String(size)}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center gap-2">
                    <div className="text-sm text-muted-foreground whitespace-nowrap">
                      Page {effectivePage} of {totalPages}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(1)}
                        disabled={currentPage === 1}
                        className="h-8 w-8 p-0"
                        title="First page"
                      >
                        <ChevronsLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="h-8 w-8 p-0"
                        title="Previous page"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="h-8 w-8 p-0"
                        title="Next page"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(totalPages)}
                        disabled={currentPage === totalPages}
                        className="h-8 w-8 p-0"
                        title="Last page"
                      >
                        <ChevronsRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}