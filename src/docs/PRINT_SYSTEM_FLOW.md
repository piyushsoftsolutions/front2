# Print Template System - Complete Flow Diagram

## 🔄 End-to-End Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    STEP 1: CONFIGURE TEMPLATE                    │
│                        (Settings Page)                           │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    User opens Settings
                              │
                              ▼
                    Clicks "Print" tab
                              │
                              ▼
              Selects document type (Sales Invoice)
                              │
                              ▼
           Chooses template style (Classic/Modern/etc.)
                              │
                              ▼
                Configures options (Logo, Bank, etc.)
                              │
                              ▼
                   Selects color scheme (Blue)
                              │
                              ▼
                      Clicks "Save Template"
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│           localStorage['print-template-sales-invoice']           │
│                                                                  │
│  {                                                               │
│    "template": "classic",                                        │
│    "colorScheme": "blue",                                        │
│    "showLogo": true,                                             │
│    "showBankDetails": true,                                      │
│    "paperSize": "A4",                                            │
│    ...                                                           │
│  }                                                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 2: CREATE/VIEW INVOICE                     │
│                    (Sales Invoice Page)                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
              User creates/views Sales Invoice
                              │
                              ▼
                   Fills in customer details
                              │
                              ▼
                       Adds line items
                              │
                              ▼
                 Clicks "Print Invoice" button
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 3: PREPARE PRINT DATA                      │
│                   (preparePrintData function)                    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
           Transform invoice data to InvoiceData format
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  {                                                               │
│    documentType: 'sales-invoice',                               │
│    documentNumber: 'INV-2025-0001',                             │
│    documentDate: '2025-01-15',                                  │
│    billTo: { ... },                                             │
│    items: [...],                                                │
│    grandTotal: 129200                                           │
│  }                                                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                 STEP 4: RENDER PRINT DOCUMENT                    │
│                    (PrintDocument Component)                     │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
      getSavedTemplate('sales-invoice') from localStorage
                              │
                              ▼
               Loads template configuration ━━━┓
                              │                 │
                              ▼                 │
        Checks template.template value         │
              ┌───────┬───────┬────────┬───────┤
              │       │       │        │       │
              ▼       ▼       ▼        ▼       ▼
          Classic Modern Minimal Detailed Custom
              │       │       │        │       │
              └───────┴───────┴────────┴───────┘
                              │
                              ▼
              Renders invoice with selected template
                              │
                  ┌───────────┴───────────┐
                  │                       │
                  ▼                       ▼
        Uses template settings    Applies color scheme
        (Logo, Bank, etc.)         (Blue/Green/etc.)
                  │                       │
                  └───────────┬───────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                 STEP 5: DISPLAY & PRINT                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
           Rendered in hidden div with print:block
                              │
                              ▼
                     window.print() called
                              │
                              ▼
                 Browser print dialog opens
                              │
                              ▼
           User can print or save as PDF ━━━━━━┓
                              │                 │
                              │                 ▼
                              │        ┌─────────────────┐
                              │        │   PDF File      │
                              │        │   INV-2025.pdf  │
                              │        └─────────────────┘
                              ▼
                  ┌────────────────────┐
                  │  Physical Printer  │
                  │   📄 Invoice       │
                  └────────────────────┘
```

---

## 🎨 Template Rendering Decision Tree

```
PrintDocument receives data
         │
         ▼
   Load template from:
   localStorage['print-template-{documentType}']
         │
         ├─ Found? ─── YES ──→ Use saved settings
         │                         │
         └─ NO ─────────────→ Use defaults (Modern, Blue)
                                   │
                                   ▼
                    Check template.template value
                                   │
         ┌─────────────────────────┼─────────────────────────┐
         │                         │                         │
         ▼                         ▼                         ▼
    'classic'                 'modern'                'minimal'
         │                         │                         │
         ▼                         ▼                         ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Heavy borders   │    │ Clean gradients │    │ Ultra minimal   │
│ Times font      │    │ Modern cards    │    │ Lots of space   │
│ Black & white   │    │ Color accents   │    │ Thin lines      │
│ Traditional     │    │ Contemporary    │    │ Simple          │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                         │                         │
         └─────────────────────────┼─────────────────────────┘
                                   │
                                   ▼
                    Apply template.showLogo?
                         │         │
                    YES ─┤         ├─ NO
                         │         │
                         ▼         ▼
                   Show logo   Hide logo
                         │         │
                         └────┬────┘
                              │
                              ▼
                    Apply template.showBankDetails?
                         │         │
                    YES ─┤         ├─ NO
                         │         │
                         ▼         ▼
                Show bank info  Hide bank
                         │         │
                         └────┬────┘
                              │
                              ▼
                    Apply template.colorScheme
                              │
         ┌────────────────────┼────────────────────┐
         │                    │                    │
         ▼                    ▼                    ▼
      #3b82f6              #10b981              #f97316
       (Blue)               (Green)              (Orange)
         │                    │                    │
         └────────────────────┼────────────────────┘
                              │
                              ▼
                   Final Rendered Invoice
                   (With all settings applied)
```

---

## 🗂️ File Structure & Data Flow

```
Your App Structure:
═══════════════════

┌─ /pages/Settings/SettingsPage.tsx
│      │
│      ├─→ /components/Settings.tsx
│      │       │
│      │       └─→ PrintTemplateSettings.tsx ──┐
│      │                                        │
└──────┴────────────────────────────────────────┤
                                                 │
                                                 ▼
                                    ┌──────────────────────┐
                                    │    localStorage      │
                                    │ ┌──────────────────┐ │
                                    │ │ print-template-  │ │
                                    │ │ sales-invoice    │ │
                                    │ └──────────────────┘ │
                                    │ ┌──────────────────┐ │
                                    │ │ print-template-  │ │
                                    │ │ purchase-order   │ │
                                    │ └──────────────────┘ │
                                    │ ┌──────────────────┐ │
                                    │ │ print-template-  │ │
                                    │ │ quotation        │ │
                                    │ └──────────────────┘ │
                                    └──────────────────────┘
                                                 │
                                                 │
┌────────────────────────────────────────────────┘
│
│
│  ┌─ /pages/SalesInvoice/InvoiceViewPage.tsx
│  │      │
│  │      ├─→ preparePrintData() ───────────┐
│  │      │                                  │
│  │      └─→ <PrintDocument data={...} /> ─┤
│  │                                         │
│  └─────────────────────────────────────────┤
│                                            │
│                                            ▼
│                                 ┌─────────────────────┐
│                                 │  InvoiceData        │
│                                 │  {                  │
│                                 │    documentType,    │
│                                 │    billTo,          │
│                                 │    items,           │
│                                 │    grandTotal       │
│                                 │  }                  │
│                                 └─────────────────────┘
│                                            │
│                                            │
└────────────────────────────────────────────┤
                                             │
                                             ▼
                              ┌──────────────────────────┐
                              │ /components/             │
                              │ PrintDocument.tsx        │
                              │                          │
                              │  ┌────────────────────┐  │
                              │  │ getSavedTemplate() │  │
                              │  │        │           │  │
                              │  │        ▼           │  │
                              │  │  Render with       │  │
                              │  │  template style    │  │
                              │  └────────────────────┘  │
                              └──────────────────────────┘
                                             │
                                             │
                              ┌──────────────┴──────────────┐
                              │                             │
                              ▼                             ▼
                      ┌──────────────┐            ┌──────────────┐
                      │ /utils/      │            │ Browser      │
                      │ printTemplate│            │ Print Dialog │
                      │ Service.ts   │            └──────────────┘
                      │              │                     │
                      │ • formatCurrency()                 │
                      │ • numberToWords()                  ▼
                      │ • getCompanyDetails()      ┌──────────────┐
                      │ • getTermsAndConditions()  │ Printed      │
                      └──────────────┘             │ Invoice      │
                                                   └──────────────┘
```

---

## 💾 LocalStorage Schema

```json
{
  "print-template-sales-invoice": {
    "id": "sales-inv-1",
    "name": "Sales Invoice Template",
    "documentType": "sales-invoice",
    "template": "classic",
    "colorScheme": "blue",
    "showLogo": true,
    "showCompanyDetails": true,
    "showBankDetails": true,
    "showTermsConditions": true,
    "showSignature": true,
    "showQRCode": false,
    "paperSize": "A4",
    "orientation": "portrait",
    "fontSize": "medium",
    "fontFamily": "Arial",
    "marginTop": 10,
    "marginBottom": 10,
    "marginLeft": 10,
    "marginRight": 10
  },
  "print-template-purchase-order": {
    "template": "modern",
    "colorScheme": "green",
    ...
  },
  "print-template-quotation": {
    "template": "minimal",
    "colorScheme": "orange",
    ...
  }
}
```

---

## 🎯 Key Integration Points

### **1. Settings → Storage**
```typescript
// In PrintTemplateSettings.tsx
const handleSaveTemplate = () => {
  const key = `print-template-${selectedDocType}`;
  localStorage.setItem(key, JSON.stringify(currentTemplate));
};
```

### **2. Storage → Print Component**
```typescript
// In PrintDocument.tsx
const template = getSavedTemplate(data.documentType);
// getSavedTemplate reads from localStorage
```

### **3. Invoice Data → Print Data**
```typescript
// In your invoice page
const printData: InvoiceData = {
  documentType: 'sales-invoice', // <-- This determines which template to load
  documentNumber: invoice.number,
  billTo: { ...invoice.customer },
  items: invoice.items,
  grandTotal: invoice.total,
};
```

### **4. Print Trigger**
```typescript
// User clicks print button
<Button onClick={() => window.print()}>
  Print Invoice
</Button>

// Hidden print component
<div className="hidden print:block">
  <PrintDocument data={printData} />
</div>
```

---

## 🔍 Template Selection Logic

```javascript
function renderTemplate(data) {
  // 1. Get saved template
  const template = getSavedTemplate(data.documentType);
  //    └─→ Reads: localStorage['print-template-sales-invoice']
  
  // 2. Check template type
  if (template.template === 'classic') {
    return <ClassicTemplate {...template} {...data} />;
  }
  else if (template.template === 'modern') {
    return <ModernTemplate {...template} {...data} />;
  }
  else if (template.template === 'minimal') {
    return <MinimalTemplate {...template} {...data} />;
  }
  else if (template.template === 'detailed') {
    return <DetailedTemplate {...template} {...data} />;
  }
  
  // 3. Apply settings
  const color = getColorValue(template.colorScheme);
  const showLogo = template.showLogo;
  const showBank = template.showBankDetails;
  
  // 4. Render with all settings
  return renderWithSettings(template, data, color);
}
```

---

## ✨ Summary

**3 Simple Steps:**

1. **Configure** in Settings → Print tab
2. **Save** template per document type
3. **Print** automatically uses saved template

**No manual configuration needed at print time!** The system automatically loads the right template based on document type. 🎉
