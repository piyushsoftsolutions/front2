import React, { useState } from 'react';
import {
  Plus, Search, Filter, Wallet, TrendingUp, TrendingDown, Calendar,
  MoreVertical, Edit, Trash2, Printer, Download, Coffee, Fuel, Utensils,
  ShoppingBag, Phone, FileText
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '../ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { MobilePettyCashForm } from './MobilePettyCashForm';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { toast } from 'sonner@2.0.3';

interface PettyCashEntry {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'expense' | 'reimbursement';
  recipient: string;
  voucherNumber: string;
}

export function MobilePettyCash() {
  const [searchQuery, setSearchQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<PettyCashEntry | null>(null);
  const [printOpen, setPrintOpen] = useState(false);

  const [entries, setEntries] = useState<PettyCashEntry[]>([
    {
      id: '1',
      date: '2024-01-15',
      description: 'Office Supplies Purchase',
      category: 'Office Supplies',
      amount: 850,
      type: 'expense',
      recipient: 'ABC Stationery',
      voucherNumber: 'PC-001',
    },
    {
      id: '2',
      date: '2024-01-14',
      description: 'Client Meeting Lunch',
      category: 'Food & Beverages',
      amount: 1200,
      type: 'expense',
      recipient: 'Restaurant ABC',
      voucherNumber: 'PC-002',
    },
    {
      id: '3',
      date: '2024-01-13',
      description: 'Petrol for Company Vehicle',
      category: 'Fuel',
      amount: 2500,
      type: 'expense',
      recipient: 'Petrol Pump',
      voucherNumber: 'PC-003',
    },
    {
      id: '4',
      date: '2024-01-12',
      description: 'Petty Cash Reimbursement',
      category: 'Reimbursement',
      amount: 5000,
      type: 'reimbursement',
      recipient: 'Cash Received',
      voucherNumber: 'PC-004',
    },
  ]);

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, any> = {
      'Office Supplies': ShoppingBag,
      'Food & Beverages': Utensils,
      'Fuel': Fuel,
      'Travel': Coffee,
      'Communication': Phone,
      'Reimbursement': Wallet,
    };
    return icons[category] || FileText;
  };

  const calculateStats = () => {
    const totalExpenses = entries
      .filter(e => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);
    const totalReimbursements = entries
      .filter(e => e.type === 'reimbursement')
      .reduce((sum, e) => sum + e.amount, 0);
    const balance = totalReimbursements - totalExpenses;
    return { totalExpenses, totalReimbursements, balance };
  };

  const stats = calculateStats();

  const handleSave = (data: any) => {
    if (selectedEntry) {
      // Update existing entry
      setEntries(entries.map(e => e.id === selectedEntry.id ? { ...data, id: e.id } : e));
      toast.success('Petty cash entry updated successfully');
    } else {
      // Add new entry
      setEntries([{ ...data, id: Date.now().toString() }, ...entries]);
      toast.success('Petty cash entry added successfully');
    }
    setFormOpen(false);
    setSelectedEntry(null);
  };

  const handleEdit = (entry: PettyCashEntry) => {
    setSelectedEntry(entry);
    setFormOpen(true);
  };

  const handleDelete = (entry: PettyCashEntry) => {
    setSelectedEntry(entry);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedEntry) {
      setEntries(entries.filter(e => e.id !== selectedEntry.id));
      toast.success('Petty cash entry deleted successfully');
      setDeleteDialogOpen(false);
      setSelectedEntry(null);
    }
  };

  const handlePrint = (entry: PettyCashEntry) => {
    setSelectedEntry(entry);
    setPrintOpen(true);
    // Simulate print
    setTimeout(() => {
      window.print();
      toast.success('Print dialog opened');
      setPrintOpen(false);
    }, 500);
  };

  const filteredEntries = entries.filter(entry =>
    entry.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.voucherNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-orange-200 z-10 p-4 space-y-3">
        <div>
          <h1 className="text-xl">Petty Cash Book</h1>
          <p className="text-sm text-gray-600 mt-1">{filteredEntries.length} entries</p>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search entries..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 border-red-200">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center mb-2">
              <TrendingDown className="h-5 w-5 text-white" />
            </div>
            <div className="text-sm text-red-600">₹{stats.totalExpenses.toLocaleString()}</div>
            <div className="text-xs text-gray-600 mt-1">Expenses</div>
          </Card>

          <Card className="p-3 border-green-200">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-2">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div className="text-sm text-green-600">₹{stats.totalReimbursements.toLocaleString()}</div>
            <div className="text-xs text-gray-600 mt-1">Received</div>
          </Card>

          <Card className={`p-3 ${stats.balance >= 0 ? 'border-blue-200' : 'border-orange-200'}`}>
            <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${stats.balance >= 0 ? 'from-blue-500 to-blue-600' : 'from-orange-500 to-orange-600'} flex items-center justify-center mb-2`}>
              <Wallet className="h-5 w-5 text-white" />
            </div>
            <div className={`text-sm ${stats.balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
              ₹{Math.abs(stats.balance).toLocaleString()}
            </div>
            <div className="text-xs text-gray-600 mt-1">Balance</div>
          </Card>
        </div>

        {/* Entries List */}
        {filteredEntries.length === 0 ? (
          <Card className="p-8 text-center border-orange-200">
            <Wallet className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No petty cash entries found</p>
            <p className="text-sm text-gray-500 mt-1">Add your first entry to get started</p>
          </Card>
        ) : (
          filteredEntries.map((entry) => {
            const CategoryIcon = getCategoryIcon(entry.category);
            return (
              <Card key={entry.id} className="border-orange-200">
                <div className="p-4">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${
                        entry.type === 'expense' ? 'from-red-100 to-red-200' : 'from-green-100 to-green-200'
                      } flex items-center justify-center shrink-0`}>
                        <CategoryIcon className={`h-6 w-6 ${
                          entry.type === 'expense' ? 'text-red-600' : 'text-green-600'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-orange-600 text-sm">{entry.voucherNumber}</span>
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              entry.type === 'expense'
                                ? 'bg-red-100 text-red-700 border-red-300'
                                : 'bg-green-100 text-green-700 border-green-300'
                            }`}
                          >
                            {entry.type === 'expense' ? 'Expense' : 'Received'}
                          </Badge>
                        </div>
                        <div className="text-sm">{entry.description}</div>
                        <div className="text-xs text-gray-600 mt-1">{entry.category}</div>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="shrink-0">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(entry)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handlePrint(entry)}>
                          <Printer className="h-4 w-4 mr-2" />
                          Print
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(entry)} className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-gray-600 text-xs">Date</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Calendar className="h-3 w-3 text-gray-500" />
                        {new Date(entry.date).toLocaleDateString('en-IN')}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600 text-xs">Recipient</div>
                      <div className="mt-1 truncate">{entry.recipient}</div>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="mt-3 pt-3 border-t border-orange-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Amount</span>
                      <span className={`text-lg ${
                        entry.type === 'expense' ? 'text-red-600' : 'text-green-600'
                      }`}>
                        {entry.type === 'expense' ? '-' : '+'}₹{entry.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}

        {/* Export Options */}
        <Card className="p-4 border-orange-200">
          <div className="text-sm mb-3">Export Petty Cash Book</div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              PDF
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Printer className="h-4 w-4" />
              Print All
            </Button>
          </div>
        </Card>
      </div>

      {/* FAB */}
      <div className="fixed bottom-20 right-4 z-30">
        <Button
          size="lg"
          className="h-14 w-14 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 shadow-xl hover:shadow-2xl hover:from-orange-700 hover:to-amber-700"
          onClick={() => {
            setSelectedEntry(null);
            setFormOpen(true);
          }}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      {/* Form Sheet */}
      <Sheet open={formOpen} onOpenChange={setFormOpen}>
        <SheetContent side="bottom" className="h-[90vh] p-0">
          <MobilePettyCashForm
            onClose={() => {
              setFormOpen(false);
              setSelectedEntry(null);
            }}
            onSave={handleSave}
            initialData={selectedEntry || undefined}
          />
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Entry?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this petty cash entry? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}