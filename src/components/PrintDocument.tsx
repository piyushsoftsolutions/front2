import { forwardRef } from 'react';
import { 
  getSavedTemplate, 
  getColorValue, 
  formatCurrency, 
  numberToWords,
  getCompanyDetails,
  getTermsAndConditions,
  getFontSize
} from '../utils/printTemplateService';
import { Image as ImageIcon } from 'lucide-react';

interface LineItem {
  id?: string;
  productCode?: string;
  productName: string;
  description?: string;
  hsnCode?: string;
  quantity: number;
  unit?: string;
  rate: number;
  discount?: number;
  discountPercent?: number;
  taxRate?: number;
  taxAmount?: number;
  amount: number;
}

interface Address {
  name: string;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  pincode?: string;
  phone?: string;
  email?: string;
  gstin?: string;
  pan?: string;
}

export interface InvoiceData {
  documentType: 'sales-invoice' | 'export-invoice' | 'purchase-order' | 'purchase-invoice' | 'quotation' | 'delivery-challan' | 'receipt-voucher' | 'payment-voucher' | 'credit-note' | 'debit-note';
  documentNumber: string;
  documentDate: string;
  dueDate?: string;
  poNumber?: string;
  poDate?: string;
  deliveryNote?: string;
  transport?: string;
  billTo: Address;
  shipTo?: Address;
  items: LineItem[];
  subtotal: number;
  discount?: number;
  taxAmount: number;
  otherCharges?: number;
  roundOff?: number;
  grandTotal: number;
  notes?: string;
}

interface PrintDocumentProps {
  data: InvoiceData;
}

export const PrintDocument = forwardRef<HTMLDivElement, PrintDocumentProps>(({ data }, ref) => {
  const template = getSavedTemplate(data.documentType);
  const color = getColorValue(template.colorScheme);
  const company = getCompanyDetails();
  const terms = getTermsAndConditions();
  const fontSize = getFontSize(template.fontSize);

  const documentNames: Record<string, string> = {
    'sales-invoice': 'TAX INVOICE',
    'export-invoice': 'EXPORT INVOICE',
    'purchase-order': 'PURCHASE ORDER',
    'purchase-invoice': 'PURCHASE INVOICE',
    'quotation': 'QUOTATION',
    'delivery-challan': 'DELIVERY CHALLAN',
    'receipt-voucher': 'RECEIPT VOUCHER',
    'payment-voucher': 'PAYMENT VOUCHER',
    'credit-note': 'CREDIT NOTE',
    'debit-note': 'DEBIT NOTE',
  };

  const docName = documentNames[data.documentType] || 'DOCUMENT';

  // CLASSIC TEMPLATE
  if (template.template === 'classic') {
    return (
      <div ref={ref} className="print-content">
        <style>{`
          @media print {
            @page {
              size: ${template.paperSize} ${template.orientation};
              margin: ${template.marginTop}mm ${template.marginRight}mm ${template.marginBottom}mm ${template.marginLeft}mm;
            }
            body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
            .no-print { display: none !important; }
          }
        `}</style>
        
        <div style={{ fontFamily: template.fontFamily, fontSize }}>
          {/* Classic Header */}
          <div style={{ border: '4px double #000', padding: '1.5rem', marginBottom: '1.5rem' }}>
            {template.showLogo && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <div style={{ width: '96px', height: '96px', border: '2px solid #000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ImageIcon style={{ width: '64px', height: '64px', color: '#999' }} />
                </div>
                {template.showCompanyDetails && (
                  <div style={{ textAlign: 'right' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', borderBottom: '2px solid #000', paddingBottom: '0.5rem', fontFamily: 'Times' }}>
                      {company.name}
                    </h2>
                    <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>{company.address1}</p>
                    <p style={{ fontSize: '0.875rem' }}>{company.address2}</p>
                    <p style={{ fontSize: '0.875rem' }}>Tel: {company.phone}</p>
                    <p style={{ fontSize: '0.875rem' }}>Email: {company.email}</p>
                    <p style={{ fontSize: '0.875rem', fontWeight: 'bold', marginTop: '0.25rem' }}>GSTIN: {company.gstin}</p>
                  </div>
                )}
              </div>
            )}

            <div style={{ textAlign: 'center', border: '2px solid #000', padding: '0.75rem', backgroundColor: '#f3f4f6' }}>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', letterSpacing: '0.1em', fontFamily: 'Times' }}>
                {docName}
              </h1>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem', fontSize: '0.875rem' }}>
              <div>
                <p><strong>Invoice No:</strong> {data.documentNumber}</p>
                <p><strong>Date:</strong> {new Date(data.documentDate).toLocaleDateString()}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                {data.dueDate && <p><strong>Due Date:</strong> {new Date(data.dueDate).toLocaleDateString()}</p>}
                {data.poNumber && <p><strong>PO Number:</strong> {data.poNumber}</p>}
              </div>
            </div>
          </div>

          {/* Customer Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ border: '2px solid #000', padding: '1rem' }}>
              <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem', marginBottom: '0.5rem', borderBottom: '1px solid #000' }}>BILL TO:</h3>
              <p style={{ fontWeight: 'bold' }}>{data.billTo.name}</p>
              <p style={{ fontSize: '0.875rem' }}>{data.billTo.address1}</p>
              <p style={{ fontSize: '0.875rem' }}>{data.billTo.address2}</p>
              <p style={{ fontSize: '0.875rem' }}>{data.billTo.city}, {data.billTo.state} - {data.billTo.pincode}</p>
              {data.billTo.gstin && <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}><strong>GSTIN:</strong> {data.billTo.gstin}</p>}
            </div>
            {data.shipTo && (
              <div style={{ border: '2px solid #000', padding: '1rem' }}>
                <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem', marginBottom: '0.5rem', borderBottom: '1px solid #000' }}>SHIP TO:</h3>
                <p style={{ fontWeight: 'bold' }}>{data.shipTo.name}</p>
                <p style={{ fontSize: '0.875rem' }}>{data.shipTo.address1}</p>
                <p style={{ fontSize: '0.875rem' }}>{data.shipTo.address2}</p>
                <p style={{ fontSize: '0.875rem' }}>{data.shipTo.city}, {data.shipTo.state} - {data.shipTo.pincode}</p>
              </div>
            )}
          </div>

          {/* Items Table */}
          <table style={{ width: '100%', marginBottom: '1.5rem', border: '2px solid #000', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#000', color: '#fff' }}>
                <th style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'left' }}>S.No</th>
                <th style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'left' }}>Description</th>
                <th style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'center' }}>HSN</th>
                <th style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>Qty</th>
                <th style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>Rate</th>
                <th style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, index) => (
                <tr key={item.id || index}>
                  <td style={{ border: '2px solid #000', padding: '0.5rem' }}>{index + 1}</td>
                  <td style={{ border: '2px solid #000', padding: '0.5rem' }}>{item.productName}</td>
                  <td style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'center' }}>{item.hsnCode || '-'}</td>
                  <td style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>{item.quantity} {item.unit || ''}</td>
                  <td style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>{formatCurrency(item.rate)}</td>
                  <td style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>{formatCurrency(item.amount)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={5} style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right', fontWeight: 'bold' }}>Subtotal</td>
                <td style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right', fontWeight: 'bold' }}>{formatCurrency(data.subtotal)}</td>
              </tr>
              <tr>
                <td colSpan={5} style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>Tax Amount</td>
                <td style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>{formatCurrency(data.taxAmount)}</td>
              </tr>
              <tr style={{ backgroundColor: '#000', color: '#fff', fontWeight: 'bold', fontSize: '1.125rem' }}>
                <td colSpan={5} style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>GRAND TOTAL</td>
                <td style={{ border: '2px solid #000', padding: '0.5rem', textAlign: 'right' }}>{formatCurrency(data.grandTotal)}</td>
              </tr>
            </tbody>
          </table>

          <div style={{ border: '2px solid #000', padding: '0.75rem', marginBottom: '1rem', backgroundColor: '#f9fafb' }}>
            <p style={{ fontWeight: 'bold' }}>Amount in Words:</p>
            <p style={{ fontStyle: 'italic' }}>{numberToWords(data.grandTotal)}</p>
          </div>

          {/* Bank Details */}
          {template.showBankDetails && (
            <div style={{ border: '2px solid #000', padding: '1rem', marginBottom: '1rem' }}>
              <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem', borderBottom: '1px solid #000' }}>BANK DETAILS</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.875rem' }}>
                <div><strong>Bank Name:</strong> {company.bankName}</div>
                <div><strong>Account No:</strong> {company.accountNumber}</div>
                <div><strong>IFSC Code:</strong> {company.ifscCode}</div>
                <div><strong>Branch:</strong> {company.branch}</div>
              </div>
            </div>
          )}

          {/* Terms & Signature */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
            {template.showTermsConditions && (
              <div style={{ border: '2px solid #000', padding: '1rem', fontSize: '0.875rem' }}>
                <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Terms & Conditions:</h4>
                <ol style={{ listStylePosition: 'inside', paddingLeft: 0 }}>
                  {terms.slice(0, 4).map((term, i) => (
                    <li key={i} style={{ marginBottom: '0.25rem' }}>{term}</li>
                  ))}
                </ol>
              </div>
            )}
            {template.showSignature && (
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 'bold', marginBottom: '1rem' }}>For {company.name}</p>
                <div style={{ width: '192px', border: '2px solid #000', height: '64px', marginLeft: 'auto', marginBottom: '0.5rem' }}></div>
                <div style={{ width: '192px', borderTop: '2px solid #000', paddingTop: '0.25rem', marginLeft: 'auto' }}>
                  <p style={{ textAlign: 'center', fontWeight: 'bold' }}>Authorized Signatory</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // MODERN TEMPLATE
  if (template.template === 'modern') {
    return (
      <div ref={ref} className="print-content">
        <style>{`
          @media print {
            @page {
              size: ${template.paperSize} ${template.orientation};
              margin: ${template.marginTop}mm ${template.marginRight}mm ${template.marginBottom}mm ${template.marginLeft}mm;
            }
            body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
            .no-print { display: none !important; }
          }
        `}</style>

        <div style={{ fontFamily: template.fontFamily }}>
          {/* Modern Header */}
          <div style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`, color: '#fff', padding: '2rem' }}>
            {template.showLogo && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '80px', height: '80px', backgroundColor: '#fff', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <ImageIcon style={{ width: '48px', height: '48px', color }} />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', margin: 0 }}>{company.name.split(' ')[0]}</h2>
                    <p style={{ fontSize: '0.875rem', opacity: 0.9, margin: 0 }}>Smart Business Solutions</p>
                  </div>
                </div>
                {template.showQRCode && (
                  <div style={{ width: '96px', height: '96px', backgroundColor: '#fff', borderRadius: '0.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}></div>
                )}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, marginBottom: '0.5rem' }}>{docName}</h1>
                <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem' }}>
                  <div>
                    <p style={{ opacity: 0.75, margin: 0 }}>Invoice Number</p>
                    <p style={{ fontWeight: 'bold', fontSize: '1.125rem', margin: 0 }}>{data.documentNumber}</p>
                  </div>
                  <div>
                    <p style={{ opacity: 0.75, margin: 0 }}>Date</p>
                    <p style={{ fontWeight: 'bold', fontSize: '1.125rem', margin: 0 }}>{new Date(data.documentDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
              {template.showCompanyDetails && (
                <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>
                  <p style={{ margin: '0.125rem 0' }}>{company.address1}</p>
                  <p style={{ margin: '0.125rem 0' }}>{company.address2}</p>
                  <p style={{ margin: '0.125rem 0' }}>{company.phone} | {company.email}</p>
                  <p style={{ fontWeight: 'bold', marginTop: '0.25rem' }}>GSTIN: {company.gstin}</p>
                </div>
              )}
            </div>
          </div>

          <div style={{ padding: '2rem' }}>
            {/* Customer Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ backgroundColor: '#f9fafb', borderRadius: '0.5rem', padding: '1.5rem', borderLeft: `4px solid ${color}` }}>
                <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem', marginBottom: '0.75rem', color }}>Bill To</h3>
                <p style={{ fontWeight: 'bold', color: '#111827', margin: '0.25rem 0' }}>{data.billTo.name}</p>
                <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: '0.125rem 0' }}>{data.billTo.address1}</p>
                <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: '0.125rem 0' }}>{data.billTo.city}, {data.billTo.state} - {data.billTo.pincode}</p>
                {data.billTo.gstin && <p style={{ fontSize: '0.875rem', color: '#374151', marginTop: '0.5rem' }}><strong>GSTIN:</strong> {data.billTo.gstin}</p>}
                {data.billTo.phone && <p style={{ fontSize: '0.875rem', color: '#374151' }}><strong>Phone:</strong> {data.billTo.phone}</p>}
              </div>
              {data.shipTo && (
                <div style={{ backgroundColor: '#f9fafb', borderRadius: '0.5rem', padding: '1.5rem', borderLeft: `4px solid ${color}` }}>
                  <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem', marginBottom: '0.75rem', color }}>Ship To</h3>
                  <p style={{ fontWeight: 'bold', color: '#111827', margin: '0.25rem 0' }}>{data.shipTo.name}</p>
                  <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: '0.125rem 0' }}>{data.shipTo.address1}</p>
                  <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: '0.125rem 0' }}>{data.shipTo.city}, {data.shipTo.state} - {data.shipTo.pincode}</p>
                </div>
              )}
            </div>

            {/* Modern Table */}
            <div style={{ border: '1px solid #e5e7eb', borderRadius: '0.5rem', overflow: 'hidden', marginBottom: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize }}>
                <thead>
                  <tr style={{ backgroundColor: `${color}15` }}>
                    <th style={{ padding: '1rem', textAlign: 'left', color }}>Item</th>
                    <th style={{ padding: '1rem', textAlign: 'left', color }}>Description</th>
                    <th style={{ padding: '1rem', textAlign: 'center', color }}>HSN</th>
                    <th style={{ padding: '1rem', textAlign: 'right', color }}>Qty</th>
                    <th style={{ padding: '1rem', textAlign: 'right', color }}>Rate</th>
                    <th style={{ padding: '1rem', textAlign: 'right', color }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item, index) => (
                    <tr key={item.id || index} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '1rem' }}>{index + 1}</td>
                      <td style={{ padding: '1rem' }}>
                        <p style={{ fontWeight: '500', margin: 0 }}>{item.productName}</p>
                        {item.description && <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '0.25rem 0 0 0' }}>{item.description}</p>}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center', color: '#4b5563' }}>{item.hsnCode || '-'}</td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>{item.quantity} {item.unit || ''}</td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>{formatCurrency(item.rate)}</td>
                      <td style={{ padding: '1rem', textAlign: 'right', fontWeight: '500' }}>{formatCurrency(item.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Modern Totals */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
              <div style={{ width: '384px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#6b7280' }}>Subtotal</span>
                  <span style={{ fontWeight: '500' }}>{formatCurrency(data.subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#6b7280' }}>Tax Amount</span>
                  <span style={{ fontWeight: '500' }}>{formatCurrency(data.taxAmount)}</span>
                </div>
                <div style={{ height: '1px', backgroundColor: '#d1d5db', margin: '0.75rem 0' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.125rem', fontWeight: 'bold', padding: '1rem', borderRadius: '0.5rem', backgroundColor: `${color}15`, color }}>
                  <span>Total Amount</span>
                  <span>{formatCurrency(data.grandTotal)}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#6b7280', fontStyle: 'italic', marginTop: '0.5rem' }}>
                  Amount in Words: {numberToWords(data.grandTotal)}
                </p>
              </div>
            </div>

            {/* Bank Details */}
            {template.showBankDetails && (
              <div style={{ background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)', borderRadius: '0.5rem', padding: '1.5rem', marginBottom: '1.5rem' }}>
                <h3 style={{ fontWeight: 'bold', marginBottom: '1rem', color }}>Bank Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#6b7280' }}>Bank Name:</span>
                    <span style={{ fontWeight: '500' }}>{company.bankName}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#6b7280' }}>Account Number:</span>
                    <span style={{ fontWeight: '500' }}>{company.accountNumber}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#6b7280' }}>IFSC Code:</span>
                    <span style={{ fontWeight: '500' }}>{company.ifscCode}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#6b7280' }}>Branch:</span>
                    <span style={{ fontWeight: '500' }}>{company.branch}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Footer */}
            <div style={{ display: 'grid', gridTemplateColumns: template.showTermsConditions && template.showSignature ? '1fr 1fr' : '1fr', gap: '2rem', marginTop: '2rem' }}>
              {template.showTermsConditions && (
                <div>
                  <h4 style={{ fontWeight: 'bold', marginBottom: '0.75rem', color }}>Terms & Conditions</h4>
                  <ul style={{ fontSize: '0.75rem', color: '#4b5563', paddingLeft: '1.25rem', margin: 0 }}>
                    {terms.slice(0, 3).map((term, i) => (
                      <li key={i} style={{ marginBottom: '0.25rem' }}>{term}</li>
                    ))}
                  </ul>
                </div>
              )}
              {template.showSignature && (
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '3rem' }}>For {company.name.split(' ')[0]}</p>
                  <div style={{ display: 'inline-block' }}>
                    <div style={{ width: '192px', height: '2px', backgroundColor: '#d1d5db', marginBottom: '0.5rem' }}></div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '500' }}>Authorized Signatory</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer Bar */}
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#6b7280', padding: '1rem', borderTop: '1px solid #e5e7eb' }}>
            <p>Thank you for your business! | Visit us at {company.website}</p>
          </div>
        </div>
      </div>
    );
  }

  // MINIMAL TEMPLATE
  if (template.template === 'minimal') {
    return (
      <div ref={ref} className="print-content">
        <style>{`
          @media print {
            @page {
              size: ${template.paperSize} ${template.orientation};
              margin: ${template.marginTop}mm ${template.marginRight}mm ${template.marginBottom}mm ${template.marginLeft}mm;
            }
            body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
            .no-print { display: none !important; }
          }
        `}</style>

        <div style={{ fontFamily: template.fontFamily, fontSize, padding: '3rem' }}>
          {/* Minimal Header */}
          <div style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
              {template.showLogo && (
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '300', letterSpacing: '0.05em', color: '#1f2937', margin: 0 }}>
                    {company.name.split(' ')[0].toUpperCase()}
                  </h2>
                  <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>Business Solutions</p>
                </div>
              )}
              {template.showCompanyDetails && (
                <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#4b5563' }}>
                  <p style={{ margin: '0.125rem 0' }}>{company.address1}</p>
                  <p style={{ margin: '0.125rem 0' }}>{company.address2}</p>
                  <p style={{ margin: '0.125rem 0' }}>{company.phone}</p>
                </div>
              )}
            </div>

            <div style={{ height: '1px', backgroundColor: '#d1d5db', marginBottom: '2rem' }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h1 style={{ fontSize: '2rem', fontWeight: '300', letterSpacing: '0.1em', color: '#1f2937', margin: 0 }}>{docName}</h1>
              <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>
                <p style={{ color: '#6b7280', margin: '0.125rem 0' }}>No. <span style={{ color: '#1f2937', fontWeight: '500' }}>{data.documentNumber}</span></p>
                <p style={{ color: '#6b7280', margin: '0.125rem 0' }}>Date <span style={{ color: '#1f2937', fontWeight: '500' }}>{new Date(data.documentDate).toLocaleDateString()}</span></p>
              </div>
            </div>
          </div>

          {/* Minimal Customer */}
          <div style={{ marginBottom: '3rem' }}>
            <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem' }}>BILL TO</p>
            <p style={{ fontWeight: '500', color: '#1f2937', margin: '0.25rem 0' }}>{data.billTo.name}</p>
            <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: '0.125rem 0' }}>{data.billTo.address1}, {data.billTo.city} {data.billTo.pincode}</p>
            {data.billTo.gstin && <p style={{ fontSize: '0.875rem', color: '#4b5563', marginTop: '0.25rem' }}>GSTIN: {data.billTo.gstin}</p>}
          </div>

          {/* Minimal Table */}
          <table style={{ width: '100%', marginBottom: '3rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #d1d5db' }}>
                <th style={{ padding: '0.75rem 0', textAlign: 'left', fontSize: '0.75rem', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Item</th>
                <th style={{ padding: '0.75rem 0', textAlign: 'right', fontSize: '0.75rem', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Quantity</th>
                <th style={{ padding: '0.75rem 0', textAlign: 'right', fontSize: '0.75rem', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Rate</th>
                <th style={{ padding: '0.75rem 0', textAlign: 'right', fontSize: '0.75rem', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Amount</th>
              </tr>
            </thead>
            <tbody style={{ fontSize: '0.875rem' }}>
              {data.items.map((item, index) => (
                <tr key={item.id || index} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '1rem 0' }}>
                    <p style={{ fontWeight: '500', color: '#1f2937', margin: 0 }}>{item.productName}</p>
                    {item.description && <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>{item.description}</p>}
                  </td>
                  <td style={{ padding: '1rem 0', textAlign: 'right', color: '#4b5563' }}>{item.quantity} {item.unit || ''}</td>
                  <td style={{ padding: '1rem 0', textAlign: 'right', color: '#4b5563' }}>{formatCurrency(item.rate)}</td>
                  <td style={{ padding: '1rem 0', textAlign: 'right', color: '#1f2937' }}>{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Minimal Totals */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '3rem' }}>
            <div style={{ width: '320px', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0' }}>
                <span style={{ color: '#6b7280' }}>Subtotal</span>
                <span style={{ color: '#1f2937' }}>{formatCurrency(data.subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0' }}>
                <span style={{ color: '#6b7280' }}>Tax (18%)</span>
                <span style={{ color: '#1f2937' }}>{formatCurrency(data.taxAmount)}</span>
              </div>
              <div style={{ height: '1px', backgroundColor: '#d1d5db', margin: '0.75rem 0' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.125rem' }}>
                <span style={{ fontWeight: '500', color: '#1f2937' }}>Total</span>
                <span style={{ fontWeight: '500', color: '#1f2937' }}>{formatCurrency(data.grandTotal)}</span>
              </div>
            </div>
          </div>

          {/* Minimal Bank */}
          {template.showBankDetails && (
            <div style={{ marginBottom: '3rem', paddingBottom: '2rem', borderBottom: '1px solid #e5e7eb' }}>
              <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.75rem' }}>PAYMENT INFORMATION</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.75rem' }}>
                <div style={{ display: 'flex' }}>
                  <span style={{ color: '#6b7280', width: '128px' }}>Bank</span>
                  <span style={{ color: '#1f2937' }}>{company.bankName}</span>
                </div>
                <div style={{ display: 'flex' }}>
                  <span style={{ color: '#6b7280', width: '128px' }}>Account</span>
                  <span style={{ color: '#1f2937' }}>{company.accountNumber}</span>
                </div>
                <div style={{ display: 'flex' }}>
                  <span style={{ color: '#6b7280', width: '128px' }}>IFSC</span>
                  <span style={{ color: '#1f2937' }}>{company.ifscCode}</span>
                </div>
                <div style={{ display: 'flex' }}>
                  <span style={{ color: '#6b7280', width: '128px' }}>Branch</span>
                  <span style={{ color: '#1f2937' }}>{company.branch}</span>
                </div>
              </div>
            </div>
          )}

          {/* Minimal Signature */}
          {template.showSignature && (
            <div style={{ textAlign: 'right', marginTop: '4rem' }}>
              <div style={{ display: 'inline-block' }}>
                <div style={{ width: '192px', height: '1px', backgroundColor: '#d1d5db', marginBottom: '0.5rem' }}></div>
                <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>Authorized Signature</p>
              </div>
            </div>
          )}

          {/* Minimal Footer */}
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#9ca3af', marginTop: '4rem' }}>
            <p>Thank you for your business</p>
          </div>
        </div>
      </div>
    );
  }

  // Default fallback (Modern template)
  return null;
});

PrintDocument.displayName = 'PrintDocument';
