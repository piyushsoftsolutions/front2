import { useState, useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { DatePicker } from "../../../components/ui/date-picker";
import { EnhancedLineItems, EnhancedLineItem } from "../../../components/EnhancedLineItems";
import { getLineItemsConfig } from "../../../utils/lineItemsConfig";
import { 
  Save, 
  FileText,
  PlusCircle,
  AlertCircle
} from "lucide-react";
import { Alert, AlertDescription } from "../../../components/ui/alert";
import { Badge } from "../../../components/ui/badge";

interface CreditNoteFormProps {
  onSave: (creditNote: any) => void;
  creditNote?: any;
  customers?: any[];
  products?: any[];
}

export function CreditNoteForm({ onSave, creditNote, customers = [], products = [] }: CreditNoteFormProps) {
  const [noteDate, setNoteDate] = useState<Date>(new Date());
  const [selectedCustomer, setSelectedCustomer] = useState<string>("");
  
  // Numbering Series Support
  const [numberingType, setNumberingType] = useState<"auto" | "manual">("auto");
  const [noteNumber, setNoteNumber] = useState("");
  const [numberPrefix, setNumberPrefix] = useState("CN");
  const [numberSuffix, setNumberSuffix] = useState("");
  
  const [referenceNumber, setReferenceNumber] = useState("");
  const [noteType, setNoteType] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [fieldConfig, setFieldConfig] = useState(getLineItemsConfig());
  
  const [lineItems, setLineItems] = useState<EnhancedLineItem[]>([
    { 
      id: "1", 
      description: "", 
      quantity: 1, 
      unit: "pcs",
      rate: 0, 
      amount: 0,
      taxType: "gst_18",
      taxRate: 18,
      taxAmount: 0,
      discountPercent: 0,
      discountAmount: 0,
      moq: 1,
      packing: "",
      weight: 0,
      weightUnit: "kg",
      postingAccount: "",
      hsnCode: "",
      productCode: ""
    }
  ]);

  useEffect(() => {
    setFieldConfig(getLineItemsConfig('sales'));
    
    // Generate auto number if needed
    if (numberingType === "auto" && !noteNumber) {
      const timestamp = Date.now().toString().slice(-6);
      setNoteNumber(`${numberPrefix}-${timestamp}${numberSuffix}`);
    }
  }, [numberingType, numberPrefix, numberSuffix]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateSubtotal = () => {
    return lineItems.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  };

  const calculateTotalDiscount = () => {
    return lineItems.reduce((sum, item) => sum + item.discountAmount, 0);
  };

  const calculateTotalTax = () => {
    return lineItems.reduce((sum, item) => sum + item.taxAmount, 0);
  };

  const calculateTotal = () => {
    return lineItems.reduce((sum, item) => sum + item.amount, 0);
  };

  const handleProductSelect = (product: any, itemId: string) => {
    setLineItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          description: product.name,
          productCode: product.code,
          hsnCode: product.hsnCode,
          unit: product.unit,
          rate: product.saleRate,
          taxRate: product.gstRate,
          taxType: `gst_${product.gstRate}`,
          amount: item.quantity * product.saleRate,
          taxAmount: (item.quantity * product.saleRate * product.gstRate) / 100
        };
      }
      return item;
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!noteNumber) {
      alert("Please enter a credit note number");
      return;
    }
    
    const customer = customers.find(c => c.id === selectedCustomer);
    
    const creditNoteData = {
      number: noteNumber,
      customer,
      date: noteDate,
      referenceNumber,
      noteType,
      reason,
      lineItems,
      notes,
      subtotal: calculateSubtotal(),
      discount: calculateTotalDiscount(),
      tax: calculateTotalTax(),
      total: calculateTotal(),
      type: 'credit_note',
      status: 'issued'
    };
    
    onSave(creditNoteData);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-lg bg-green-600 text-white">
          <PlusCircle className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-2xl font-medium">
            {creditNote ? 'Edit Credit Note' : 'Create Credit Note'}
          </h2>
          <p className="text-muted-foreground">
            Issue credit note to customer for adjustments
          </p>
        </div>
      </div>

      <Alert className="border-green-200 bg-green-50">
        <AlertCircle className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-green-800">
          A Credit Note decreases the amount receivable from customer. Typically issued for sales returns, price adjustments, or service credits.
        </AlertDescription>
      </Alert>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Note Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <FileText className="h-4 w-4 text-primary" />
              <h3 className="font-medium">Credit Note Details</h3>
            </div>
            
            <div className="space-y-4">
              {/* Numbering Series */}
              <div className="space-y-2">
                <Label>Numbering Type</Label>
                <Select value={numberingType} onValueChange={(val: "auto" | "manual") => setNumberingType(val)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">Auto Generate</SelectItem>
                    <SelectItem value="manual">Manual Entry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {numberingType === "auto" ? (
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-2">
                    <Label>Prefix</Label>
                    <Input
                      value={numberPrefix}
                      onChange={(e) => setNumberPrefix(e.target.value)}
                      placeholder="CN"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Number</Label>
                    <Input
                      value={noteNumber.split('-')[1]?.split(/[A-Za-z]/)[0] || ''}
                      disabled
                      className="bg-muted"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Suffix</Label>
                    <Input
                      value={numberSuffix}
                      onChange={(e) => setNumberSuffix(e.target.value)}
                      placeholder=""
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="noteNumber">Credit Note Number *</Label>
                  <Input
                    id="noteNumber"
                    value={noteNumber}
                    onChange={(e) => setNoteNumber(e.target.value)}
                    placeholder="Enter note number"
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label>Note Date</Label>
                <DatePicker
                  date={noteDate}
                  onDateChange={(date) => date && setNoteDate(date)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer">Customer *</Label>
                <Select value={selectedCustomer} onValueChange={setSelectedCustomer} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select customer" />
                  </SelectTrigger>
                  <SelectContent>
                    {customers.map(customer => (
                      <SelectItem key={customer.id} value={customer.id}>
                        {customer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="referenceNumber">
                  <div className="flex items-center space-x-2">
                    <span>Reference Number</span>
                    <Badge variant="outline" className="text-xs">Optional</Badge>
                  </div>
                </Label>
                <Input
                  id="referenceNumber"
                  value={referenceNumber}
                  onChange={(e) => setReferenceNumber(e.target.value)}
                  placeholder="Invoice or sales order number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="noteType">Note Type *</Label>
                <Select value={noteType} onValueChange={setNoteType} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales_return">Sales Return</SelectItem>
                    <SelectItem value="price_discount">Price Discount</SelectItem>
                    <SelectItem value="shortage">Shortage Adjustment</SelectItem>
                    <SelectItem value="quality_issue">Quality Issue Credit</SelectItem>
                    <SelectItem value="service_credit">Service Credit</SelectItem>
                    <SelectItem value="promotional">Promotional Credit</SelectItem>
                    <SelectItem value="adjustment">General Adjustment</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason *</Label>
                <Textarea
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Describe the reason for this credit note..."
                  rows={3}
                  required
                />
              </div>
            </div>
          </Card>

          {/* Right Column - Summary */}
          <Card className="p-6">
            <h3 className="font-medium mb-4">Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Discount:</span>
                <span>-₹{calculateTotalDiscount().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (GST):</span>
                <span>₹{calculateTotalTax().toFixed(2)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-medium">
                  <span>Total:</span>
                  <span>₹{calculateTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any additional notes..."
                rows={4}
              />
            </div>
          </Card>
        </div>

        {/* Line Items */}
        <Card className="p-6">
          <h3 className="font-medium mb-4">Line Items</h3>
          <EnhancedLineItems
            items={lineItems}
            onChange={setLineItems}
            products={products}
            onProductSelect={handleProductSelect}
            config={fieldConfig}
          />
        </Card>

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <Button type="submit" className="flex items-center space-x-2">
            <Save className="h-4 w-4" />
            <span>Save Credit Note</span>
          </Button>
        </div>
      </form>
    </div>
  );
}