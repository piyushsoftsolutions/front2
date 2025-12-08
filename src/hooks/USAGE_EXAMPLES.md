# Custom Hooks - Usage Examples

This document provides practical examples for using the custom hooks in the ERP system.

---

## 📤 useExport Hook

Export data to CSV, Excel, PDF, or JSON formats with Indian formatting.

### Basic Usage

```tsx
import { useExport } from '../hooks';

function CustomersPage() {
  const { data: customers } = useGetCustomersQuery();
  const { exportData, isExporting } = useExport();

  const handleExport = (format: 'csv' | 'excel' | 'pdf' | 'json') => {
    exportData(customers || [], format, {
      filename: 'customers-export',
      headers: ['Code', 'Name', 'Mobile', 'Email', 'Balance'],
      fields: ['code', 'name', 'mobile', 'email', 'balance'],
      useIndianFormat: true,
      title: 'Customer Master List',
      metadata: {
        company: 'ABC Company Ltd',
        division: 'Head Office',
        reportDate: formatDate(new Date()),
        financialYear: '2024-25'
      }
    });
  };

  return (
    <div>
      <Button onClick={() => handleExport('csv')} disabled={isExporting}>
        Export to CSV
      </Button>
      <Button onClick={() => handleExport('excel')} disabled={isExporting}>
        Export to Excel
      </Button>
      <Button onClick={() => handleExport('pdf')} disabled={isExporting}>
        Export to PDF
      </Button>
    </div>
  );
}
```

### Export with Custom Options

```tsx
// Export invoices with totals
const handleExportInvoices = () => {
  const { exportToExcel } = useExport();
  
  exportToExcel(invoices, {
    filename: `invoices-${formatDate(new Date())}`,
    title: 'Sales Invoice Register',
    headers: ['Invoice No', 'Date', 'Customer', 'Amount', 'GST', 'Total'],
    fields: ['invoiceNo', 'date', 'customerName', 'amount', 'gst', 'total'],
    useIndianFormat: true,
    metadata: {
      company: companyName,
      division: divisionName,
      reportDate: formatDate(new Date()),
      financialYear: getCurrentFinancialYear()
    }
  });
};
```

---

## 🖨️ usePrint Hook

Print business documents like invoices, vouchers, etc.

### Print Invoice

```tsx
import { usePrint } from '../hooks';

function InvoiceView() {
  const { printDocument, isPrinting } = usePrint();
  const invoice = useGetInvoiceQuery(invoiceId);

  const handlePrint = () => {
    printDocument('invoice', {
      documentNo: invoice.invoiceNo,
      date: invoice.date,
      refNo: invoice.refNo,
      lineItems: invoice.items.map((item, index) => ({
        srNo: index + 1,
        description: item.productName,
        hsn: item.hsnCode,
        quantity: item.quantity,
        uom: item.uom,
        rate: item.rate,
        discount: item.discount,
        taxableAmount: item.taxableAmount,
        cgst: item.cgst,
        sgst: item.sgst,
        igst: item.igst,
        amount: item.amount
      })),
      totals: {
        subtotal: invoice.subtotal,
        discount: invoice.totalDiscount,
        taxableAmount: invoice.taxableAmount,
        cgst: invoice.totalCgst,
        sgst: invoice.totalSgst,
        igst: invoice.totalIgst,
        roundOff: invoice.roundOff,
        total: invoice.grandTotal
      },
      amountInWords: convertToWords(invoice.grandTotal),
      narration: invoice.narration
    }, {
      title: 'TAX INVOICE',
      company: {
        name: company.name,
        address: company.address,
        gstin: company.gstin,
        pan: company.pan,
        phone: company.phone,
        email: company.email,
        logo: company.logo
      },
      party: {
        name: invoice.customerName,
        address: invoice.customerAddress,
        gstin: invoice.customerGstin,
        mobile: invoice.customerMobile
      },
      watermark: 'ORIGINAL',
      copies: 3, // Will print ORIGINAL, DUPLICATE, OFFICE COPY
      showSignature: true,
      showTerms: true,
      showBankDetails: true,
      bankDetails: {
        bankName: 'HDFC Bank',
        accountNumber: '1234567890',
        ifscCode: 'HDFC0001234',
        branch: 'Mumbai Main'
      }
    });
  };

  return (
    <Button onClick={handlePrint} disabled={isPrinting}>
      Print Invoice
    </Button>
  );
}
```

### Print Voucher

```tsx
function VoucherView() {
  const { printDocument } = usePrint();
  const voucher = useGetVoucherQuery(voucherId);

  const handlePrintVoucher = () => {
    printDocument('voucher', {
      documentNo: voucher.voucherNo,
      date: voucher.date,
      lineItems: voucher.entries.map((entry, index) => ({
        srNo: index + 1,
        description: entry.accountName,
        amount: entry.amount
      })),
      totals: {
        total: voucher.totalAmount
      },
      amountInWords: convertToWords(voucher.totalAmount),
      narration: voucher.narration
    }, {
      title: `${voucher.voucherType} VOUCHER`,
      company: companyDetails,
      watermark: 'ORIGINAL',
      showSignature: true
    });
  };

  return <Button onClick={handlePrintVoucher}>Print Voucher</Button>;
}
```

### Quick Print

```tsx
// Simple print with minimal data
const { quickPrint } = usePrint();

quickPrint('INV/2024-25/001', new Date(), 125000, {
  company: companyDetails,
  party: customerDetails,
  watermark: 'DUPLICATE'
});
```

---

## 🔐 usePermissions Hook

Role-based access control for modules and features.

### Basic Permission Checks

```tsx
import { usePermissions, PermissionGuard } from '../hooks';

function CustomersPage() {
  const { hasPermission, can, canAccessModule } = usePermissions();

  // Check if user can access the module
  if (!canAccessModule('customers')) {
    return <div>Access Denied</div>;
  }

  return (
    <div>
      <h1>Customers</h1>
      
      {/* Show create button only if user has permission */}
      {hasPermission('customers', 'create') && (
        <Button onClick={handleCreate}>Create Customer</Button>
      )}
      
      {/* Alternative syntax */}
      {can('edit', 'customers') && (
        <Button onClick={handleEdit}>Edit</Button>
      )}
      
      {/* Export button */}
      {hasPermission('customers', 'export') && (
        <Button onClick={handleExport}>Export</Button>
      )}
    </div>
  );
}
```

### Permission Guard Components

```tsx
import { PermissionGuard, MultiPermissionGuard } from '../hooks';

function CustomerActions({ customer }) {
  return (
    <div className="flex gap-2">
      {/* Show edit button only if has permission */}
      <PermissionGuard module="customers" action="edit">
        <Button onClick={() => handleEdit(customer)}>Edit</Button>
      </PermissionGuard>
      
      {/* Show delete button with fallback */}
      <PermissionGuard 
        module="customers" 
        action="delete"
        fallback={<span className="text-gray-400">Delete (No Permission)</span>}
      >
        <Button variant="destructive" onClick={() => handleDelete(customer)}>
          Delete
        </Button>
      </PermissionGuard>
      
      {/* Show action menu if has any permission (edit OR delete) */}
      <MultiPermissionGuard 
        module="customers" 
        actions={['edit', 'delete']}
        requireAll={false}
      >
        <DropdownMenu>
          <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>More Options</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </MultiPermissionGuard>
      
      {/* Show approve button only if has ALL permissions */}
      <MultiPermissionGuard 
        module="invoices" 
        actions={['approve', 'edit']}
        requireAll={true}
      >
        <Button onClick={handleApprove}>Approve</Button>
      </MultiPermissionGuard>
    </div>
  );
}
```

### Advanced Permission Usage

```tsx
function Dashboard() {
  const {
    userRole,
    isAdmin,
    isSuperAdmin,
    hasElevatedPrivileges,
    accessibleModules,
    getModulePermissions,
    hasAnyPermission,
    hasAllPermissions
  } = usePermissions();

  // Get all permissions for a module
  const invoicePermissions = getModulePermissions('invoices');
  console.log(invoicePermissions);
  // { view: true, create: true, edit: true, delete: false, ... }

  // Check role
  if (isSuperAdmin) {
    return <SuperAdminDashboard />;
  }

  if (isAdmin) {
    return <AdminDashboard />;
  }

  // Check if user has elevated privileges
  if (hasElevatedPrivileges) {
    return <ManagerDashboard />;
  }

  // Check multiple permissions (OR logic)
  const canManageInvoices = hasAnyPermission('invoices', ['create', 'edit', 'delete']);

  // Check multiple permissions (AND logic)
  const canFullyManageCustomers = hasAllPermissions('customers', ['view', 'create', 'edit', 'delete']);

  // Display only accessible modules
  return (
    <div>
      <h2>Welcome, {userRole}</h2>
      <p>You have access to:</p>
      <ul>
        {accessibleModules.map(module => (
          <li key={module}>{module}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Conditional Navigation

```tsx
function Sidebar() {
  const { canAccessModule } = usePermissions();

  return (
    <nav>
      {canAccessModule('dashboard') && <NavLink to="/dashboard">Dashboard</NavLink>}
      {canAccessModule('customers') && <NavLink to="/customers">Customers</NavLink>}
      {canAccessModule('products') && <NavLink to="/products">Products</NavLink>}
      {canAccessModule('invoices') && <NavLink to="/invoices">Invoices</NavLink>}
      {canAccessModule('purchases') && <NavLink to="/purchases">Purchases</NavLink>}
      {canAccessModule('reports') && <NavLink to="/reports">Reports</NavLink>}
      {canAccessModule('settings') && <NavLink to="/settings">Settings</NavLink>}
    </nav>
  );
}
```

### Table Actions with Permissions

```tsx
function CustomersTable() {
  const { hasPermission } = usePermissions();

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Name' },
    { key: 'mobile', label: 'Mobile' },
    {
      key: 'actions',
      label: 'Actions',
      render: (customer) => (
        <div className="flex gap-2">
          {hasPermission('customers', 'view') && (
            <Button size="sm" onClick={() => viewCustomer(customer)}>View</Button>
          )}
          {hasPermission('customers', 'edit') && (
            <Button size="sm" onClick={() => editCustomer(customer)}>Edit</Button>
          )}
          {hasPermission('customers', 'delete') && (
            <Button size="sm" variant="destructive" onClick={() => deleteCustomer(customer)}>
              Delete
            </Button>
          )}
        </div>
      )
    }
  ];

  return <AdvancedDataTable columns={columns} data={customers} />;
}
```

### Form Submission with Permissions

```tsx
function CustomerForm({ customer, mode }) {
  const { hasPermission } = usePermissions();
  const canCreate = hasPermission('customers', 'create');
  const canEdit = hasPermission('customers', 'edit');

  const onSubmit = (data) => {
    if (mode === 'create' && !canCreate) {
      toast.error('You do not have permission to create customers');
      return;
    }

    if (mode === 'edit' && !canEdit) {
      toast.error('You do not have permission to edit customers');
      return;
    }

    // Proceed with submission
    saveCustomer(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
      <Button 
        type="submit" 
        disabled={
          (mode === 'create' && !canCreate) || 
          (mode === 'edit' && !canEdit)
        }
      >
        {mode === 'create' ? 'Create' : 'Update'}
      </Button>
    </form>
  );
}
```

---

## 🔄 Combined Usage

Combine all three hooks for complete functionality:

```tsx
function InvoicesPage() {
  const { data: invoices } = useGetInvoicesQuery();
  const { exportData, isExporting } = useExport();
  const { printDocument, isPrinting } = usePrint();
  const { hasPermission, can } = usePermissions();

  // Check access
  if (!can('view', 'invoices')) {
    return <AccessDenied />;
  }

  const handleExport = () => {
    if (!hasPermission('invoices', 'export')) {
      toast.error('No export permission');
      return;
    }

    exportData(invoices || [], 'excel', {
      filename: 'invoices-export',
      title: 'Sales Invoice Register',
      useIndianFormat: true
    });
  };

  const handlePrint = (invoice) => {
    if (!hasPermission('invoices', 'print')) {
      toast.error('No print permission');
      return;
    }

    printDocument('invoice', {
      documentNo: invoice.invoiceNo,
      date: invoice.date,
      lineItems: invoice.items,
      totals: invoice.totals,
      amountInWords: invoice.amountInWords
    }, {
      company: companyDetails,
      party: invoice.customer,
      watermark: 'ORIGINAL',
      copies: 3
    });
  };

  return (
    <div>
      <div className="flex gap-2">
        {hasPermission('invoices', 'create') && (
          <Button onClick={handleCreate}>Create Invoice</Button>
        )}
        {hasPermission('invoices', 'export') && (
          <Button onClick={handleExport} disabled={isExporting}>
            Export
          </Button>
        )}
      </div>

      <AdvancedDataTable
        data={invoices}
        columns={[
          { key: 'invoiceNo', label: 'Invoice No' },
          { key: 'date', label: 'Date' },
          { key: 'customer', label: 'Customer' },
          { key: 'total', label: 'Total' },
          {
            key: 'actions',
            label: 'Actions',
            render: (invoice) => (
              <div className="flex gap-2">
                <PermissionGuard module="invoices" action="print">
                  <Button 
                    size="sm" 
                    onClick={() => handlePrint(invoice)}
                    disabled={isPrinting}
                  >
                    Print
                  </Button>
                </PermissionGuard>
                <PermissionGuard module="invoices" action="edit">
                  <Button size="sm" onClick={() => handleEdit(invoice)}>
                    Edit
                  </Button>
                </PermissionGuard>
              </div>
            )
          }
        ]}
      />
    </div>
  );
}
```

---

## 📝 Notes

1. **useExport** automatically handles Indian number formatting when `useIndianFormat: true`
2. **usePrint** supports multiple copies with automatic watermarking (ORIGINAL, DUPLICATE, OFFICE COPY)
3. **usePermissions** uses Redux state, so ensure user is logged in and role is set
4. All hooks provide loading states (`isExporting`, `isPrinting`) for better UX
5. All hooks show toast notifications for user feedback

---

## 🎯 Best Practices

1. Always check permissions before showing UI elements
2. Use PermissionGuard components for cleaner code
3. Combine export and print with permission checks
4. Use loading states to disable buttons during operations
5. Provide proper metadata for exports and prints
6. Handle errors gracefully with toast notifications
