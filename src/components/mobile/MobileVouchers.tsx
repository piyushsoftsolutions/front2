import React, { useState } from 'react';
import { Plus, Search, Filter, ArrowDownCircle, ArrowUpCircle, FileText, MoreVertical, Edit, Trash2, Printer } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Sheet, SheetContent } from '../ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { MobileVoucherForm } from './MobileVoucherForm';
import { toast } from 'sonner@2.0.3';

export function MobileVouchers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState<any>(null);

  const [vouchers, setVouchers] = useState([
    {
      id: 'PAY-9012',
      type: 'Payment',
      party: 'ABC Suppliers Ltd',
      date: '2024-01-15',
      amount: 125000,
      mode: 'Bank Transfer',
      status: 'Completed',
      icon: ArrowDownCircle,
      color: 'text-red-600',
    },
    {
      id: 'REC-3456',
      type: 'Receipt',
      party: 'XYZ Corporation',
      date: '2024-01-14',
      amount: 185000,
      mode: 'Cheque',
      status: 'Completed',
      icon: ArrowUpCircle,
      color: 'text-green-600',
    },
    {
      id: 'JNL-7890',
      type: 'Journal',
      party: 'Adjustment Entry',
      date: '2024-01-13',
      amount: 25000,
      mode: 'Journal',
      status: 'Posted',
      icon: FileText,
      color: 'text-blue-600',
    },
    {
      id: 'CON-1122',
      type: 'Contra',
      party: 'Bank Transfer',
      date: '2024-01-12',
      amount: 50000,
      mode: 'Bank',
      status: 'Completed',
      icon: ArrowDownCircle,
      color: 'text-purple-600',
    },
  ]);

  const handleSave = (data: any) => {
    if (selectedVoucher) {
      setVouchers(vouchers.map(v => v.id === selectedVoucher.id ? { ...v, ...data } : v));
      toast.success('Voucher updated successfully');
    } else {
      const newVoucher = {
        id: data.voucherNumber,
        type: data.type.charAt(0).toUpperCase() + data.type.slice(1),
        party: data.partyName,
        date: data.date,
        amount: data.amount,
        mode: data.paymentMode,
        status: 'Completed',
        icon: data.type === 'payment' ? ArrowDownCircle : data.type === 'receipt' ? ArrowUpCircle : FileText,
        color: data.type === 'payment' ? 'text-red-600' : data.type === 'receipt' ? 'text-green-600' : 'text-blue-600',
      };
      setVouchers([newVoucher, ...vouchers]);
      toast.success('Voucher created successfully');
    }
    setFormOpen(false);
    setSelectedVoucher(null);
  };

  const handleEdit = (voucher: any) => {
    setSelectedVoucher(voucher);
    setFormOpen(true);
  };

  const handleDelete = (voucher: any) => {
    setSelectedVoucher(voucher);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedVoucher) {
      setVouchers(vouchers.filter(v => v.id !== selectedVoucher.id));
      toast.success('Voucher deleted successfully');
      setDeleteDialogOpen(false);
      setSelectedVoucher(null);
    }
  };

  const handlePrint = (voucher: any) => {
    toast.success('Print dialog opened for ' + voucher.id);
    window.print();
  };

  const stats = [
    { label: 'Payments', value: '₹1,25,000', color: 'from-red-500 to-red-600' },
    { label: 'Receipts', value: '₹1,85,000', color: 'from-green-500 to-green-600' },
    { label: 'Net Cash', value: '₹60,000', color: 'from-blue-500 to-blue-600' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-orange-200 z-10 p-4 space-y-3">
        <div>
          <h1 className="text-xl">Vouchers</h1>
          <p className="text-sm text-gray-600 mt-1">{vouchers.length} transactions</p>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search vouchers..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="w-full grid grid-cols-5 h-auto p-1">
            <TabsTrigger value="all" className="text-xs py-2">All</TabsTrigger>
            <TabsTrigger value="payment" className="text-xs py-2">Payment</TabsTrigger>
            <TabsTrigger value="receipt" className="text-xs py-2">Receipt</TabsTrigger>
            <TabsTrigger value="journal" className="text-xs py-2">Journal</TabsTrigger>
            <TabsTrigger value="contra" className="text-xs py-2">Contra</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, idx) => (
            <Card key={idx} className="p-3 border-orange-200 text-center">
              <div className={`inline-flex h-8 w-8 rounded-lg bg-gradient-to-br ${stat.color} items-center justify-center mb-2`}>
                <div className="h-4 w-4 rounded-full bg-white" />
              </div>
              <div className="text-sm">{stat.value}</div>
              <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Voucher List */}
        {vouchers.map((voucher) => {
          const Icon = voucher.icon;
          return (
            <Card key={voucher.id} className="p-4 border-orange-200">
              <div className="flex items-start gap-3">
                <div className={`h-12 w-12 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center shrink-0`}>
                  <Icon className={`h-6 w-6 ${voucher.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className={voucher.color}>{voucher.id}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300 text-xs">
                        {voucher.status}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(voucher)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handlePrint(voucher)}>
                            <Printer className="h-4 w-4 mr-2" />
                            Print
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(voucher)}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                  <div className="text-sm mb-2">{voucher.party}</div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                    <div>
                      <span className="text-gray-500">Date:</span> {new Date(voucher.date).toLocaleDateString('en-IN')}
                    </div>
                    <div>
                      <span className="text-gray-500">Mode:</span> {voucher.mode}
                    </div>
                  </div>
                  <div className={`mt-2 text-lg ${voucher.color}`}>
                    {voucher.type === 'Payment' ? '-' : voucher.type === 'Receipt' ? '+' : ''}
                    ₹{voucher.amount.toLocaleString()}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* FAB with Menu */}
      <div className="fixed bottom-20 right-4 z-30">
        <Button
          size="lg"
          className="h-14 w-14 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 shadow-xl"
          onClick={() => {
            setSelectedVoucher(null);
            setFormOpen(true);
          }}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      {/* Form Sheet */}
      <Sheet open={formOpen} onOpenChange={setFormOpen}>
        <SheetContent side="bottom" className="h-[90vh] p-0">
          <MobileVoucherForm
            onClose={() => {
              setFormOpen(false);
              setSelectedVoucher(null);
            }}
            onSave={handleSave}
            initialType="payment"
            initialData={selectedVoucher || undefined}
          />
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Voucher?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete voucher {selectedVoucher?.id}? This action cannot be undone.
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
