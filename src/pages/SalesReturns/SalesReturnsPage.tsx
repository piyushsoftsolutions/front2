import { SalesReturns } from '../../features/sales-returns';

export function SalesReturnsPage() {
  // Mock data - replace with actual API call when ready
  const mockSalesReturns = [
    {
      id: '1',
      returnNo: 'SR001',
      date: '2024-10-20',
      invoiceNo: 'INV-2024-001',
      customerName: 'ABC Enterprises',
      customerCode: 'CUST001',
      totalAmount: 25000,
      status: 'Pending' as const,
      reason: 'Damaged goods',
    },
    {
      id: '2',
      returnNo: 'SR002',
      date: '2024-10-21',
      invoiceNo: 'INV-2024-005',
      customerName: 'XYZ Corporation',
      customerCode: 'CUST002',
      totalAmount: 15000,
      status: 'Approved' as const,
      reason: 'Wrong item delivered',
    },
  ];

  return <SalesReturns salesReturns={mockSalesReturns} />;
}
