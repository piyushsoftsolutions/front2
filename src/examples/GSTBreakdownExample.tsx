/**
 * COMPREHENSIVE GST BREAKDOWN INTEGRATION EXAMPLE
 * 
 * This file demonstrates how to integrate GST breakdown (CGST/SGST/IGST) 
 * into any invoice, voucher, or transaction form in your ERP system.
 * 
 * Use this as a reference when updating:
 * - Sales Invoice
 * - Purchase Invoice
 * - Sales Order
 * - Purchase Order
 * - Quotation
 * - Vouchers with GST
 * - Any GST Reports
 */

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Button } from "../components/ui/button";
import { GSTBreakdown, CompactGSTBreakdown, InlineGSTBreakdown } from "../components/GSTBreakdown";
import { calculateGSTBreakdown, calculateLineItemsGSTBreakdown } from "../utils/gstUtils";
import { INDIAN_STATES } from "../utils/constants";

export function GSTBreakdownExample() {
  // Example invoice data
  const [invoiceData, setInvoiceData] = useState({
    buyerState: "Maharashtra",
    sellerState: "Maharashtra",
    lineItems: [
      { description: "Product A", taxableAmount: 10000, gstRate: 18 },
      { description: "Product B", taxableAmount: 5000, gstRate: 12 },
      { description: "Service C", taxableAmount: 3000, gstRate: 18 },
    ],
    otherCharges: 500,
    discount: 200,
    roundOff: 0,
  });

  // Calculate GST breakdown
  const gstBreakdown = calculateLineItemsGSTBreakdown(
    invoiceData.lineItems,
    invoiceData.buyerState,
    invoiceData.sellerState
  );

  const subtotal = invoiceData.lineItems.reduce((sum, item) => sum + item.taxableAmount, 0);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">GST Breakdown Integration Example</h1>
        <p className="text-muted-foreground mt-2">
          This example shows how to display CGST, SGST, and IGST in your forms
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Form Inputs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Party States */}
          <Card>
            <CardHeader>
              <CardTitle>Party Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Seller State (Your Company)</Label>
                  <Select
                    value={invoiceData.sellerState}
                    onValueChange={(value) =>
                      setInvoiceData({ ...invoiceData, sellerState: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {INDIAN_STATES.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Buyer State (Customer)</Label>
                  <Select
                    value={invoiceData.buyerState}
                    onValueChange={(value) =>
                      setInvoiceData({ ...invoiceData, buyerState: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {INDIAN_STATES.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                💡 Change the states to see CGST+SGST (same state) vs IGST (different states)
              </p>
            </CardContent>
          </Card>

          {/* Line Items */}
          <Card>
            <CardHeader>
              <CardTitle>Line Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {invoiceData.lineItems.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 border rounded-lg space-y-2 bg-muted/30"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{item.description}</div>
                      <CompactGSTBreakdown
                        breakdown={calculateGSTBreakdown({
                          taxableAmount: item.taxableAmount,
                          gstRate: item.gstRate,
                          buyerState: invoiceData.buyerState,
                          sellerState: invoiceData.sellerState,
                        })}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Amount: </span>
                        <span className="font-medium">₹{item.taxableAmount.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">GST Rate: </span>
                        <span className="font-medium">{item.gstRate}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">GST: </span>
                        <span className="font-medium">
                          ₹{((item.taxableAmount * item.gstRate) / 100).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Additional Charges */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Charges</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Other Charges</Label>
                  <Input
                    type="number"
                    value={invoiceData.otherCharges}
                    onChange={(e) =>
                      setInvoiceData({
                        ...invoiceData,
                        otherCharges: parseFloat(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Discount</Label>
                  <Input
                    type="number"
                    value={invoiceData.discount}
                    onChange={(e) =>
                      setInvoiceData({
                        ...invoiceData,
                        discount: parseFloat(e.target.value) || 0,
                      })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Code Examples */}
          <Card className="bg-slate-50 dark:bg-slate-900">
            <CardHeader>
              <CardTitle>Integration Code Example</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Step 1: Import utilities</h4>
                <pre className="bg-slate-800 text-slate-100 p-3 rounded text-xs overflow-x-auto">
{`import { calculateLineItemsGSTBreakdown } from '../utils/gstUtils';
import { GSTBreakdown } from '../components/GSTBreakdown';`}
                </pre>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Step 2: Calculate GST breakdown</h4>
                <pre className="bg-slate-800 text-slate-100 p-3 rounded text-xs overflow-x-auto">
{`const gstBreakdown = calculateLineItemsGSTBreakdown(
  lineItems, // Array of { taxableAmount, gstRate }
  buyerState,  // e.g., "Maharashtra"
  sellerState  // e.g., "Gujarat"
);`}
                </pre>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Step 3: Display the breakdown</h4>
                <pre className="bg-slate-800 text-slate-100 p-3 rounded text-xs overflow-x-auto">
{`<GSTBreakdown
  breakdown={gstBreakdown}
  subtotal={subtotal}
  otherCharges={otherCharges}
  discount={discount}
  roundOff={roundOff}
/>`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: GST Summary */}
        <div className="space-y-6">
          {/* Full GST Breakdown Card */}
          <GSTBreakdown
            breakdown={gstBreakdown}
            subtotal={subtotal}
            otherCharges={invoiceData.otherCharges}
            discount={invoiceData.discount}
            roundOff={invoiceData.roundOff}
          />

          {/* Inline Example */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Inline Display Example</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-2">Perfect for table cells:</p>
              <InlineGSTBreakdown breakdown={gstBreakdown} />
            </CardContent>
          </Card>

          {/* Integration Checklist */}
          <Card className="border-primary">
            <CardHeader>
              <CardTitle className="text-base">Integration Checklist</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Get buyer and seller states from form data</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Calculate GST for each line item</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Use calculateLineItemsGSTBreakdown()</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Display GSTBreakdown component</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Show CGST+SGST or IGST based on states</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Include in print/PDF invoices</span>
              </div>
            </CardContent>
          </Card>

          {/* Where to Use */}
          <Card className="bg-orange-50 dark:bg-orange-950/20 border-orange-200">
            <CardHeader>
              <CardTitle className="text-base text-orange-900 dark:text-orange-100">
                Where to Use This
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm text-orange-900 dark:text-orange-200">
              <div>• Sales Invoice forms</div>
              <div>• Purchase Invoice forms</div>
              <div>• Sales Order forms</div>
              <div>• Purchase Order forms</div>
              <div>• Quotation forms</div>
              <div>• Voucher forms with GST</div>
              <div>• Invoice reports</div>
              <div>• GST reports</div>
              <div>• Print layouts</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom: Component Variants */}
      <Card>
        <CardHeader>
          <CardTitle>Component Variants</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Variant 1: Full Card */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">1. Full Card (Default)</h4>
              <p className="text-xs text-muted-foreground mb-2">
                Best for invoice summary section
              </p>
              <div className="border-2 border-dashed p-2 rounded">
                <GSTBreakdown
                  breakdown={gstBreakdown}
                  subtotal={subtotal}
                  showCard={true}
                />
              </div>
            </div>

            {/* Variant 2: Compact */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">2. Compact</h4>
              <p className="text-xs text-muted-foreground mb-2">
                Perfect for line items or smaller spaces
              </p>
              <div className="border-2 border-dashed p-4 rounded">
                <CompactGSTBreakdown breakdown={gstBreakdown} />
              </div>
            </div>

            {/* Variant 3: Inline */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">3. Inline</h4>
              <p className="text-xs text-muted-foreground mb-2">
                Best for tables and list views
              </p>
              <div className="border-2 border-dashed p-4 rounded">
                <InlineGSTBreakdown breakdown={gstBreakdown} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default GSTBreakdownExample;
