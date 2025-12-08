import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Filter, Download, Wallet, TrendingUp, TrendingDown, Activity, Keyboard } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { TraditionalHeader } from "../../components/TraditionalHeader";
import { TraditionalCard } from "../../components/TraditionalCard";
import { PettyCashTable } from "../../features/petty-cash/components/PettyCashTable";
import { useGetPettyCashStatsQuery } from "../../features/petty-cash/api/pettyCashApi";
import { Autocomplete, AutocompleteOption } from "../../components/ui/autocomplete";
import { DateRangePicker } from "../../components/ui/date-range-picker";
import { useModuleShortcuts } from "../../hooks/useModuleShortcuts";
import { ShortcutHint } from "../../components/ShortcutIndicator";
import { toast } from "sonner@2.0.3";
import type { PettyCashFilters } from "../../features/petty-cash/types/pettyCashTypes";
import type { DateRange } from "react-day-picker";

const transactionTypeOptions: AutocompleteOption[] = [
  { value: "ALL", label: "All Transactions" },
  { value: "CASH_RECEIVED", label: "Cash Received" },
  { value: "EXPENSE", label: "Expenses Only" },
];

const expenseCategoryOptions: AutocompleteOption[] = [
  { value: "", label: "All Categories" },
  { value: "Office Supplies", label: "Office Supplies" },
  { value: "Travel", label: "Travel & Conveyance" },
  { value: "Refreshments", label: "Refreshments & Tea" },
  { value: "Postage", label: "Postage & Courier" },
  { value: "Printing", label: "Printing & Stationery" },
  { value: "Repairs", label: "Minor Repairs" },
  { value: "Utilities", label: "Utilities" },
  { value: "Miscellaneous", label: "Miscellaneous" },
];

export default function PettyCashPage() {
  const navigate = useNavigate();
  const { data: stats, refetch } = useGetPettyCashStatsQuery();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [filters, setFilters] = useState<PettyCashFilters>({
    search: "",
    transactionType: "ALL",
    dateFrom: "",
    dateTo: "",
    expenseCategory: "",
  });
  const [showFilters, setShowFilters] = useState(true);

  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  const handleDateRangeChange = (range: DateRange | undefined) => {
    setDateRange(range);
    setFilters((prev) => ({
      ...prev,
      dateFrom: range?.from?.toISOString().split("T")[0] || "",
      dateTo: range?.to?.toISOString().split("T")[0] || "",
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      transactionType: "ALL",
      dateFrom: "",
      dateTo: "",
      expenseCategory: "",
    });
    setDateRange(undefined);
    toast.success('Filters cleared');
  };

  const handleExport = () => {
    toast.info('Export functionality coming soon...');
  };

  // Setup keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onAdd: () => navigate('/petty-cash/new'),
      onSearch: () => searchInputRef.current?.focus(),
      onFilter: () => setShowFilters(prev => !prev),
      onClearFilters: clearFilters,
      onRefresh: () => {
        refetch();
        toast.success('Data refreshed');
      },
      onExport: handleExport,
      onEscape: () => navigate('/'),
    },
    enableAutoNavigation: true,
    modulePath: '/petty-cash',
  });

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title="Petty Cash Book"
        subtitle="Manage petty cash receipts and expenses with image attachments"
        actions={
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={() => setShowFilters(prev => !prev)}>
              <Filter className="h-4 w-4 mr-2" />
              {showFilters ? 'Hide' : 'Show'} Filters
              <ShortcutHint keys={['F7']} />
            </Button>
            <Button variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
              <ShortcutHint keys={['Ctrl', 'E']} />
            </Button>
            <Button onClick={() => navigate("/petty-cash/new")}>
              <Plus className="h-4 w-4 mr-2" />
              New Transaction
              <ShortcutHint keys={['F2']} />
            </Button>
          </div>
        }
      />

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <TraditionalCard
            title="Current Balance"
            value={`₹${stats.currentBalance.toFixed(2)}`}
            icon={<Wallet className="h-5 w-5" style={{ color: "var(--color-accent)" }} />}
            trend={stats.currentBalance > stats.openingBalance ? "up" : "down"}
            trendValue={`${Math.abs(
              ((stats.currentBalance - stats.openingBalance) / stats.openingBalance) * 100
            ).toFixed(1)}%`}
          />
          <TraditionalCard
            title="Total Received"
            value={`₹${stats.totalReceived.toFixed(2)}`}
            icon={<TrendingUp className="h-5 w-5 text-green-600" />}
            subtitle="Cash inflows"
          />
          <TraditionalCard
            title="Total Expenses"
            value={`₹${stats.totalExpenses.toFixed(2)}`}
            icon={<TrendingDown className="h-5 w-5 text-red-600" />}
            subtitle="Cash outflows"
          />
          <TraditionalCard
            title="Transactions"
            value={stats.transactionCount.toString()}
            icon={<Activity className="h-5 w-5" style={{ color: "var(--color-primary)" }} />}
            subtitle="Total entries"
          />
        </div>
      )}

      {/* Filters */}
      {showFilters && (
        <TraditionalCard title="Filters" icon={<Filter className="h-5 w-5" />}>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Input
                ref={searchInputRef}
                placeholder="Search voucher, payee, narration... (F6)"
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
              />
            </div>

            <Autocomplete
              value={filters.transactionType || "ALL"}
              onChange={(value) =>
                setFilters((prev) => ({ ...prev, transactionType: value as any }))
              }
              options={transactionTypeOptions}
              placeholder="Transaction Type"
            />

            <Autocomplete
              value={filters.expenseCategory || ""}
              onChange={(value) =>
                setFilters((prev) => ({ ...prev, expenseCategory: value || "" }))
              }
              options={expenseCategoryOptions}
              placeholder="Expense Category"
            />

            <DateRangePicker
              date={dateRange}
              onDateChange={handleDateRangeChange}
              placeholder="Select date range"
            />

            <Button
              variant="outline"
              onClick={clearFilters}
            >
              Clear Filters
              <ShortcutHint keys={['Shift', 'F7']} />
            </Button>
          </div>
        </TraditionalCard>
      )}

      {/* Table */}
      <TraditionalCard>
        <PettyCashTable filters={filters} />
      </TraditionalCard>
    </div>
  );
}