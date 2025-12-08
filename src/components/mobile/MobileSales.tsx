import React, { useState } from 'react';
import {
  Plus, Search, Filter, Calendar, ChevronRight, FileText, Check, X, Clock,
  MoreVertical, Download, Printer, Edit, Trash2
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { MobileInvoiceForm } from './MobileInvoiceForm';
import { toast } from 'sonner@2.0.3';

export function MobileSales() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  const [invoices, setInvoices] = useState([
    {
      id: 'INV-1234',
      customer: 'ABC Corporation Ltd',
      date: '2024-01-15',
      amount: 125000,
      status: 'Paid',
      items: 5,
      dueDate: '2024-02-15',
    },
    {
      id: 'INV-1235',
      customer: 'XYZ Enterprises',
      date: '2024-01-14',
      amount: 85000,
      status: 'Pending',
      items: 3,
      dueDate: '2024-02-14',
    },
    {
      id: 'INV-1236',
      customer: 'DEF Industries',
      date: '2024-01-13',
      amount: 245000,
      status: 'Overdue',
      items: 8,
      dueDate: '2024-01-20',
    },
    {
      id: 'INV-1237',
      customer: 'GHI Trading Co',
      date: '2024-01-12',
      amount: 65000,
      status: 'Draft',
      items: 2,
      dueDate: '2024-02-12',
    },
    {
      id: 'INV-1238',
      customer: 'JKL Solutions',
      date: '2024-01-11',
      amount: 195000,
      status: 'Paid',
      items: 6,
      dueDate: '2024-02-11',
    },
  ]);

  const handleSave = (data: any) => {
    if (selectedInvoice) {
      // Update existing invoice
      setInvoices(invoices.map(inv => inv.id === selectedInvoice.id ? { ...inv, ...data } : inv));
      toast.success('Invoice updated successfully');
    } else {
      // Add new invoice
      const newInvoice = {
        id: data.invoiceNumber,
        customer: data.customerName,
        date: data.date,
        amount: data.items.reduce((sum: number, item: any) => sum + item.amount, 0) * 1.18, // with tax
        status: 'Draft',
        items: data.items.length,
        dueDate: data.dueDate,
      };
      setInvoices([newInvoice, ...invoices]);
      toast.success('Invoice created successfully');
    }
    setFormOpen(false);
    setSelectedInvoice(null);
  };

  const handleEdit = (invoice: any) => {
    setSelectedInvoice(invoice);
    setFormOpen(true);
  };

  const handleDelete = (invoice: any) => {
    setSelectedInvoice(invoice);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedInvoice) {
      setInvoices(invoices.filter(inv => inv.id !== selectedInvoice.id));
      toast.success('Invoice deleted successfully');
      setDeleteDialogOpen(false);
      setSelectedInvoice(null);
    }
  };

  const handlePrint = (invoice: any) => {
    toast.success('Print dialog opened for ' + invoice.id);
    window.print();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'Pending':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Overdue':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Draft':
        return 'bg-gray-100 text-gray-700 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Check className="h-3 w-3" />;
      case 'Pending':
        return <Clock className="h-3 w-3" />;
      case 'Overdue':
        return <X className="h-3 w-3" />;
      default:
        return <FileText className="h-3 w-3" />;
    }
  };

  const filteredInvoices = invoices.filter(invoice => {
    if (selectedTab !== 'all' && invoice.status.toLowerCase() !== selectedTab) return false;
    if (searchQuery && !invoice.customer.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !invoice.id.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header Section */}
      <div className="sticky top-0 bg-white border-b border-orange-200 z-10">
        <div className="p-4 space-y-3">
          {/* Title & Stats */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl">Sales & Invoices</h1>
              <p className="text-sm text-gray-600 mt-1">
                {filteredInvoices.length} invoices
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Total</div>
              <div className="text-lg text-green-600">
                ₹{invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </div>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search invoices..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Filter Invoices</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="text-sm">Date Range</label>
                    <Button variant="outline" className="w-full mt-2 justify-start">
                      <Calendar className="h-4 w-4 mr-2" />
                      Select Range
                    </Button>
                  </div>
                  <div>
                    <label className="text-sm">Customer</label>
                    <Input placeholder="All customers" className="mt-2" />
                  </div>
                  <div>
                    <label className="text-sm">Amount Range</label>
                    <div className="flex gap-2 mt-2">
                      <Input placeholder="Min" type="number" />
                      <Input placeholder="Max" type="number" />
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-orange-600 to-amber-600">
                    Apply Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Tabs */}
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="w-full grid grid-cols-5 h-auto p-1">
              <TabsTrigger value="all" className="text-xs py-2">All</TabsTrigger>
              <TabsTrigger value="paid" className="text-xs py-2">Paid</TabsTrigger>
              <TabsTrigger value="pending" className="text-xs py-2">Pending</TabsTrigger>
              <TabsTrigger value="overdue" className="text-xs py-2">Overdue</TabsTrigger>
              <TabsTrigger value="draft" className="text-xs py-2">Draft</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Invoice List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredInvoices.length === 0 ? (
          <Card className="p-8 text-center border-orange-200">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No invoices found</p>
            <p className="text-sm text-gray-500 mt-1">Try adjusting your filters</p>
          </Card>
        ) : (
          filteredInvoices.map((invoice) => (
            <Card key={invoice.id} className="border-orange-200 overflow-hidden">
              <div className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-orange-600">{invoice.id}</span>
                      <Badge variant="outline" className={`${getStatusColor(invoice.status)}`}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(invoice.status)}
                          {invoice.status}
                        </span>
                      </Badge>
                    </div>
                    <div className="text-sm">{invoice.customer}</div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(invoice)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handlePrint(invoice)}>
                        <Printer className="h-4 w-4 mr-2" />
                        Print
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(invoice)}>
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
                    <div>{new Date(invoice.date).toLocaleDateString('en-IN')}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 text-xs">Due Date</div>
                    <div>{new Date(invoice.dueDate).toLocaleDateString('en-IN')}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 text-xs">Items</div>
                    <div>{invoice.items} items</div>
                  </div>
                  <div>
                    <div className="text-gray-600 text-xs">Amount</div>
                    <div className="text-green-600">₹{invoice.amount.toLocaleString()}</div>
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full mt-3 text-orange-600 hover:bg-orange-50"
                >
                  View Details
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-4 z-50">
        <Button
          size="lg"
          className="h-14 w-14 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 shadow-xl hover:shadow-2xl hover:from-orange-700 hover:to-amber-700"
          onClick={() => {
            setSelectedInvoice(null);
            setFormOpen(true);
          }}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      {/* Form Sheet */}
      <Sheet open={formOpen} onOpenChange={setFormOpen}>
        <SheetContent side="bottom" className="h-[90vh] p-0">
          <MobileInvoiceForm
            onClose={() => {
              setFormOpen(false);
              setSelectedInvoice(null);
            }}
            onSave={handleSave}
            initialData={selectedInvoice || undefined}
          />
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Invoice?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete invoice {selectedInvoice?.id}? This action cannot be undone.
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