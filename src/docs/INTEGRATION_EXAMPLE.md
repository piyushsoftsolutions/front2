# Integration Example - Adding Help to Invoice Form

## Before Integration (Current Code)

```tsx
// InvoiceForm.tsx - Header section (BEFORE)

<div className="flex items-center justify-between mb-6">
  <div className="flex items-center gap-4">
    <Button type="button" variant="ghost" size="icon" onClick={onCancel}>
      <ArrowLeft className="h-5 w-5" />
    </Button>
    <div>
      <h2>{invoiceId ? "Edit Invoice" : "Create New Invoice"}</h2>
      <p className="text-muted-foreground">
        {invoiceId ? `Edit invoice ${watch("invoiceNumber")}` : "Generate GST-compliant invoice for customer"}
      </p>
    </div>
  </div>
  <div className="flex gap-2">
    <Button type="button" variant="outline" onClick={onCancel}>
      Cancel
    </Button>
    <Button type="submit" disabled={isSubmitting}>
      <Save className="mr-2 h-4 w-4" />
      {isSubmitting ? "Saving..." : "Save Invoice"}
    </Button>
  </div>
</div>
```

---

## After Integration (With Help Button)

### Step 1: Import ContextualHelp

```tsx
// InvoiceForm.tsx - Add this import at the top

import { ContextualHelp } from "../../../components/ContextualHelp";
```

### Step 2: Add Help Button to Header

```tsx
// InvoiceForm.tsx - Header section (AFTER)

<div className="flex items-center justify-between mb-6">
  <div className="flex items-center gap-4">
    <Button type="button" variant="ghost" size="icon" onClick={onCancel}>
      <ArrowLeft className="h-5 w-5" />
    </Button>
    <div>
      <h2>{invoiceId ? "Edit Invoice" : "Create New Invoice"}</h2>
      <p className="text-muted-foreground">
        {invoiceId ? `Edit invoice ${watch("invoiceNumber")}` : "Generate GST-compliant invoice for customer"}
      </p>
    </div>
  </div>
  <div className="flex gap-2 items-center">
    {/* 🎉 NEW: Add contextual help button */}
    <ContextualHelp module="invoice" variant="icon" />
    
    <Button type="button" variant="outline" onClick={onCancel}>
      Cancel
    </Button>
    <Button type="submit" disabled={isSubmitting}>
      <Save className="mr-2 h-4 w-4" />
      {isSubmitting ? "Saving..." : "Save Invoice"}
    </Button>
  </div>
</div>
```

**That's it!** Just 2 lines of code:
1. Import the component
2. Add `<ContextualHelp module="invoice" variant="icon" />`

---

## Visual Result

### Before:
```
┌─────────────────────────────────────────────────────┐
│ [←]  Create New Invoice             [Cancel] [Save] │
└─────────────────────────────────────────────────────┘
```

### After:
```
┌─────────────────────────────────────────────────────┐
│ [←]  Create New Invoice         [?] [Cancel] [Save] │ ← Help icon added
└─────────────────────────────────────────────────────┘
```

### When User Clicks [?]:
```
┌─────────────────┬──────────────────────────────────┐
│                 │  ✕  Invoice Help                 │
│  Invoice Form   │  Creating and managing invoices  │
│                 │                                   │
│  Customer: []   │  💡 Quick Tips                   │
│  Date: []       │  ✓ Use auto-numbering           │
│                 │  ✓ Press Enter to move fields   │
│  Line Items:    │  ✓ GST calculates automatically │
│  [Product]      │  ✓ Add customer on-the-fly      │
│  [Qty] [Rate]   │                                   │
│                 │  ⚠️ Common Issues                │
│                 │  ❌ GST calculation wrong        │
│  [Save]         │  ✅ Verify product GST rate      │
│                 │     and customer state           │
│                 │                                   │
│                 │  ❌ Customer not found           │
│                 │  ✅ Click 'Add New Customer'     │
│                 │     in dropdown                  │
│                 │                                   │
│                 │  ❌ Line item fields missing     │
│                 │  ✅ Go to Settings → Line Items │
│                 │                                   │
│                 │  📋 Step-by-Step Workflows       │
│                 │  → Create Invoice                │
│                 │  → Record Payment                │
│                 │  → Process Returns               │
│                 │                                   │
│                 │  ❓ FAQs                         │
│                 │  • How to handle GST?            │
│                 │  • Can I create without SO?      │
│                 │  • How to give discount?         │
│                 │                                   │
│                 │  📚 Need More Help?              │
│                 │  [Open Help Center]              │
└─────────────────┴──────────────────────────────────┘
```

---

## Complete Integration - All Modules

### Invoice Form
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";

<ContextualHelp module="invoice" variant="icon" />
```

### Purchase Form
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";

<ContextualHelp module="purchase" variant="icon" />
```

### Voucher Form (Payment/Receipt/Journal/Contra)
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";

<ContextualHelp module="voucher" variant="icon" />
```

### Sales Order Form
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";

<ContextualHelp module="salesOrder" variant="icon" />
```

### Product Master
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";

<ContextualHelp module="products" variant="icon" />
```

### Customer Master
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";

<ContextualHelp module="customers" variant="icon" />
```

### Reports Page
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";

<ContextualHelp module="reports" variant="icon" />
```

### Settings Page
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";

<ContextualHelp module="settings" variant="icon" />
```

---

## Alternative: Button Variant

If you prefer a button with text instead of just an icon:

```tsx
<ContextualHelp module="invoice" variant="button" />
```

Result:
```
[Cancel] [? Help] [Save Invoice]
```

---

## List Page Integration

For list/index pages (e.g., Invoice List):

```tsx
// InvoiceList.tsx

import { ContextualHelp } from "../../components/ContextualHelp";

<div className="flex items-center justify-between mb-6">
  <div>
    <h2>Sales Invoices</h2>
    <p className="text-muted-foreground">
      Manage all customer invoices
    </p>
  </div>
  <div className="flex gap-2">
    {/* Add help button */}
    <ContextualHelp module="invoice" variant="button" />
    
    <Button onClick={() => navigate('/invoices/create')}>
      <Plus className="mr-2 h-4 w-4" />
      Create Invoice
    </Button>
  </div>
</div>
```

Result:
```
Sales Invoices                    [? Help] [+ Create Invoice]
Manage all customer invoices
```

---

## Global Help in Header/Navbar

Add a global help icon to your main header:

```tsx
// Header.tsx or Navbar.tsx

import { HelpCircle } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

export function Header() {
  const navigate = useNavigate();
  
  return (
    <header className="border-b bg-white">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6">
          <img src="/logo.png" alt="Logo" className="h-8" />
          <nav className="flex gap-4">
            <a href="/dashboard">Dashboard</a>
            <a href="/sales">Sales</a>
            <a href="/purchase">Purchase</a>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Global help button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/help')}
            title="Help Center (F1)"
          >
            <HelpCircle className="h-5 w-5 text-orange-600" />
          </Button>
          
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
```

Result:
```
┌────────────────────────────────────────────────────┐
│ [Logo] Dashboard  Sales  Purchase      [?] [User▼] │
└────────────────────────────────────────────────────┘
                                           ▲
                                           │
                                    Click opens Help Center
```

---

## Help Link in Sidebar

Add "Help Center" to your sidebar navigation:

```tsx
// Sidebar.tsx

import { HelpCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function Sidebar() {
  const location = useLocation();
  
  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: Home },
    { path: "/sales", label: "Sales", icon: ShoppingCart },
    { path: "/purchase", label: "Purchase", icon: Package },
    { path: "/reports", label: "Reports", icon: BarChart },
    // Add help link
    { path: "/help", label: "Help Center", icon: HelpCircle, highlight: true },
  ];
  
  return (
    <aside className="w-64 border-r bg-white">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`
              flex items-center gap-3 px-3 py-2 rounded-lg
              ${location.pathname === item.path 
                ? "bg-orange-100 text-orange-700" 
                : "hover:bg-gray-100"
              }
              ${item.highlight ? "text-orange-600 font-medium" : ""}
            `}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
```

Result:
```
┌────────────────┐
│ Dashboard      │
│ Sales          │
│ Purchase       │
│ Reports        │
│                │
│ ? Help Center  │ ← Highlighted
└────────────────┘
```

---

## Testing the Integration

### 1. Test Help Center Page
```bash
# Navigate to /help
# Should see:
✓ Search bar working
✓ Quick access cards
✓ All tabs (FAQs, Troubleshooting, Workflows, Glossary, Features)
✓ Search returns results
✓ Content displays correctly
```

### 2. Test Contextual Help
```bash
# Go to Invoice Form
# Click [?] icon
# Should see:
✓ Sidebar opens from right
✓ Shows Invoice-specific content
✓ Quick tips listed
✓ Common issues listed
✓ Related workflows clickable
✓ FAQs clickable
✓ "Open Help Center" button works
```

### 3. Test Search
```bash
# In Help Center, type "GST"
# Should see:
✓ FAQs about GST
✓ Troubleshooting GST errors
✓ Workflows mentioning GST
✓ Glossary terms (GST, CGST, SGST, IGST)
✓ Features about GST management
```

### 4. Test Navigation
```bash
# From contextual help
# Click a workflow link
# Should:
✓ Open Help Center
✓ Navigate to Workflows tab
✓ Highlight relevant workflow
✓ Scroll to workflow
```

### 5. Test Mobile
```bash
# Open on mobile device
# Should:
✓ Help icon visible and tappable
✓ Sidebar opens full width
✓ Search works with mobile keyboard
✓ Scroll works smoothly
✓ All buttons accessible
```

---

## Summary

### To Add Help System:

**1 minute:** Add route
```tsx
<Route path="/help" element={<HelpCenter />} />
```

**1 minute:** Add to navigation
```tsx
<Link to="/help">Help Center</Link>
```

**2 minutes per form:** Add contextual help
```tsx
import { ContextualHelp } from "../../../components/ContextualHelp";
<ContextualHelp module="invoice" variant="icon" />
```

**1 minute:** Add global help icon
```tsx
<Button onClick={() => navigate('/help')}>
  <HelpCircle className="h-5 w-5" />
</Button>
```

**Total:** ~15-30 minutes for complete integration! 🚀

---

## What Users Get

✅ **Instant Help** - [?] icon in every module
✅ **Smart Search** - Find any answer in seconds
✅ **Quick Tips** - Context-specific guidance
✅ **Error Solutions** - Fix issues immediately
✅ **Step-by-Step** - Learn any workflow
✅ **Glossary** - Understand terms on-demand
✅ **Always Available** - F1 key or help icon

**Result:** Happy, productive users who rarely need support! 🎉
