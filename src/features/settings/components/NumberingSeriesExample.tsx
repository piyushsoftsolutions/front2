import React from 'react';
import {
  useGetNumberingSeriesQuery,
  useGetNextNumberQuery,
  useIncrementNumberMutation,
} from '../api/settingsApi';

/**
 * Example component showing how to use numbering series API
 * 
 * USAGE IN YOUR INVOICE/VOUCHER FORMS:
 * 
 * 1. Get the next number when form loads
 * 2. Display it in a disabled input
 * 3. When document is created, increment the number
 */
export function NumberingSeriesExample() {
  const voucherType = 'Sales Invoice';
  
  // Get next invoice number
  const { data: nextNumber, isLoading } = useGetNextNumberQuery(voucherType);
  
  // Get mutation to increment after creating invoice
  const [incrementNumber] = useIncrementNumberMutation();
  
  const handleCreateInvoice = async () => {
    try {
      // 1. Create your invoice with the nextNumber
      console.log('Creating invoice with number:', nextNumber);
      
      // 2. After successful creation, increment the series
      await incrementNumber(voucherType).unwrap();
      
      console.log('Invoice created and number incremented!');
    } catch (error) {
      console.error('Error creating invoice:', error);
    }
  };

  if (isLoading) return <div>Loading next number...</div>;

  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-medium mb-2">Auto-Generated Invoice Number</h3>
      <input
        type="text"
        value={nextNumber || ''}
        disabled
        className="w-full px-3 py-2 border rounded bg-gray-50"
      />
      <button
        onClick={handleCreateInvoice}
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Create Invoice (Will Auto-Increment)
      </button>
    </div>
  );
}

/**
 * Example: Get all numbering series and display in a list
 */
export function AllNumberingSeriesExample() {
  const { data: allSeries = [], isLoading } = useGetNumberingSeriesQuery();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-2">
      <h3 className="font-medium">All Numbering Series</h3>
      {allSeries.map((series) => (
        <div key={series.id} className="p-3 border rounded">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">{series.voucherType}</p>
              <p className="text-sm text-gray-500">
                Format: {series.prefix}/{new Date().getFullYear()}/
                {String(series.currentNumber).padStart(4, '0')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">
                Current: {series.currentNumber}
              </p>
              <p className="text-xs text-gray-500">
                Resets: {series.resetPeriod}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * HOW TO USE IN YOUR FORMS:
 * 
 * // In your InvoiceForm.tsx
 * import { useGetNextNumberQuery, useIncrementNumberMutation } from '../../features/settings';
 * 
 * function InvoiceForm() {
 *   const { data: invoiceNumber } = useGetNextNumberQuery('Sales Invoice');
 *   const [incrementNumber] = useIncrementNumberMutation();
 *   const [createInvoice] = useCreateInvoiceMutation();
 * 
 *   const handleSubmit = async (formData) => {
 *     // Create invoice
 *     await createInvoice({
 *       ...formData,
 *       invoiceNumber
 *     }).unwrap();
 * 
 *     // Increment numbering series
 *     await incrementNumber('Sales Invoice');
 *   };
 * 
 *   return (
 *     <form onSubmit={handleSubmit}>
 *       <Input label="Invoice Number" value={invoiceNumber} disabled />
 *       {/* Other form fields *\/}
 *     </form>
 *   );
 * }
 */
