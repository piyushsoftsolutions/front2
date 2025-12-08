export const featureCategories = [
  "Core Features",
  "Sales & Invoicing",
  "Purchase & Procurement",
  "Accounting & Finance",
  "Reports & Analytics",
  "Configuration",
];

export const features = [
  // Core Features
  {
    category: "Core Features",
    title: "Multi-Company & Multi-Division Management",
    description: "Manage multiple companies and divisions from a single platform",
    content: `• Create and manage multiple companies
• Set up divisions within each company
• Switch between companies and divisions seamlessly
• Division-wise data segregation and reporting
• Consolidated reporting across divisions
• Single-click selection with auto-navigation

Perfect for: Group companies, multiple branches, regional operations`,
  },
  {
    category: "Core Features",
    title: "Comprehensive Voucher System",
    description: "Traditional Indian accounting with all standard voucher types",
    content: `• Payment Voucher - Record cash/bank payments
• Receipt Voucher - Record cash/bank receipts
• Contra Voucher - Bank-to-bank or cash-to-bank transfers
• Journal Voucher - Adjustment and non-cash entries
• Sales Voucher - Customer sales transactions
• Purchase Voucher - Supplier purchase transactions
• Debit Note - Purchase returns and adjustments
• Credit Note - Sales returns and adjustments

Features:
• Multi-line accounting entries
• Auto-calculated debit/credit balancing
• Voucher series and numbering
• Date-wise posting with financial year lock
• Narration and reference support`,
  },
  {
    category: "Core Features",
    title: "Auto-Numbering System",
    description: "Intelligent document numbering with series management",
    content: `• Module-wise number series
• Book/series selection (e.g., INV-A, INV-B)
• Prefix/Suffix customization
• Starting number configuration
• Sequential number generation
• Year-wise reset option
• Series-wise reporting

Configurable for: Invoices, Purchase Orders, Vouchers, Sales Orders, Credit/Debit Notes, Quotations, Delivery Challans`,
  },
  {
    category: "Core Features",
    title: "Financial Year Lock",
    description: "Protect your finalized accounts from accidental changes",
    content: `• Set financial year start/end dates
• Lock previous financial years
• Prevent backdated entries
• Warning messages for locked dates
• Admin-only unlock capability
• Audit trail for all changes

Ensures data integrity and compliance with accounting standards.`,
  },
  {
    category: "Core Features",
    title: "Advanced Date Picker",
    description: "Keyboard-friendly date input with multiple format support",
    content: `6 date format support:
• DD/MM/YYYY → 25/01/2024
• DD-MM-YYYY → 25-01-2024
• DD.MM.YYYY → 25.01.2024
• DDMMYYYY → 25012024
• DDMMYY → 250124
• DMY → 25124

Keyboard shortcuts:
• 't' or 'T' - Today's date
• Arrow keys - Navigate dates
• Enter - Confirm selection

Also includes: Calendar picker, Clear button, Financial year validation, Auto-format on blur`,
  },

  // Sales & Invoicing
  {
    category: "Sales & Invoicing",
    title: "Invoice Management",
    description: "Complete sales invoice processing with GST compliance",
    content: `• GST-compliant invoice generation
• Domestic and Export invoice formats
• Multiple invoice series support
• Auto-numbering with prefix/suffix
• Line item management with product selection
• HSN/SAC codes, Quantity, Unit, Rate
• Discount (% and amount)
• GST/IGST automatic calculation
• Tax breakup display
• Customer selection with quick-add
• Salesperson and broker tracking (optional)
• Payment terms and due dates
• Professional print formats
• Invoice amendment and cancellation

Print Formats: Domestic Invoice (with GST), Export Invoice, Tax Invoice, Proforma Invoice`,
  },
  {
    category: "Sales & Invoicing",
    title: "Sales Order Management",
    description: "Track customer orders before invoicing",
    content: `• Sales order creation and tracking
• Convert to invoice with one click
• Partial invoicing support
• Order status tracking
• Expected delivery dates
• Customer PO reference
• Line items with product selection
• Price and stock validation
• Print and email orders

Workflow: Quotation → Sales Order → Delivery → Invoice → Payment`,
  },
  {
    category: "Sales & Invoicing",
    title: "Credit Note (Sales Return)",
    description: "Handle sales returns and adjustments",
    content: `• Record goods returned by customers
• Reference original invoice
• Return reason tracking
• Automatic stock updates
• Customer outstanding adjustment
• GST liability adjustment
• Refund or credit balance options
• Professional print format`,
  },

  // Purchase & Procurement
  {
    category: "Purchase & Procurement",
    title: "Purchase Order Management",
    description: "Manage supplier orders and procurement",
    content: `• Purchase order creation
• Supplier selection
• Expected delivery tracking
• Convert to purchase invoice
• Partial receipt support
• PO status tracking
• Print and email to suppliers

Benefits: Better inventory planning, price control, delivery tracking`,
  },
  {
    category: "Purchase & Procurement",
    title: "Purchase Invoice Recording",
    description: "Record supplier bills with GST and TDS",
    content: `• Record supplier invoices/bills
• Supplier bill number and date
• Line items with products
• GST input credit tracking
• TDS deduction support
• Additional charges (Freight, etc.)
• Automatic stock updates
• Purchase register
• Outstanding payables tracking`,
  },
  {
    category: "Purchase & Procurement",
    title: "Debit Note (Purchase Return)",
    description: "Handle purchase returns to suppliers",
    content: `• Record goods returned to suppliers
• Reference original purchase invoice
• Return reason tracking
• Automatic stock reduction
• Supplier outstanding adjustment
• GST input credit adjustment
• Professional print format`,
  },

  // Accounting & Finance
  {
    category: "Accounting & Finance",
    title: "Chart of Accounts",
    description: "Hierarchical account structure",
    content: `Standard Account Groups:
• Assets (Current, Fixed, Investments)
• Liabilities (Current, Long-term)
• Capital/Equity
• Income (Sales, Other Income)
• Expenses (Direct, Indirect, Operating)

Features:
• Multi-level account hierarchy
• Account codes and naming
• Opening balances
• Group-wise reporting
• Account ledger with drill-down`,
  },
  {
    category: "Accounting & Finance",
    title: "GST Management",
    description: "Complete GST compliance and reporting",
    content: `• GST registration number management
• GSTIN validation
• Multiple GST rates (0%, 5%, 12%, 18%, 28%)
• CGST + SGST for intra-state
• IGST for inter-state
• Input tax credit tracking
• GST reports: GSTR-1, GSTR-3B
• GST liability calculation

Automatic Calculations:
• Taxable value computation
• GST split (CGST/SGST/IGST)
• Reverse charge mechanism
• Composition scheme support`,
  },
  {
    category: "Accounting & Finance",
    title: "TDS Management",
    description: "TDS deduction and compliance",
    content: `• TDS rate master (Section-wise)
• Auto TDS calculation on payments
• TDS deduction on purchase
• TDS on salary
• Quarterly TDS returns (26Q, 24Q)
• Form 16/16A generation
• TDS certificate tracking
• Challan management`,
  },

  // Reports & Analytics
  {
    category: "Reports & Analytics",
    title: "Financial Reports",
    description: "Comprehensive financial reporting",
    content: `Standard Reports:
• Trial Balance - Account-wise balances
• Profit & Loss Statement - Income vs expenses
• Balance Sheet - Assets vs Liabilities
• Cash Flow Statement - Cash in/out analysis
• Trading Account - Gross profit calculation

Register Reports:
• Sales Register
• Purchase Register
• Receipt Register
• Payment Register
• Journal Register

Analysis Reports:
• Party Outstanding
• Aging Analysis
• Stock Summary
• Product-wise profitability
• Month-wise trends
• GST Reports`,
  },
  {
    category: "Reports & Analytics",
    title: "Outstanding Reports",
    description: "Track receivables and payables",
    content: `Customer Outstanding:
• Customer-wise pending amounts
• Aging analysis (0-30, 31-60, 61-90, 90+ days)
• Invoice-wise drill-down
• Collection priority
• Reminder emails

Supplier Outstanding:
• Supplier-wise pending bills
• Aging analysis
• Payment planning
• Bill-wise details`,
  },

  // Configuration
  {
    category: "Configuration",
    title: "Line Items Configuration",
    description: "Customize transaction line item fields",
    content: `Configurable Fields:
• Product Code
• HSN Code
• Quantity
• Unit
• Rate
• Discount
• Tax
• MOQ (Minimum Order Quantity)
• Packing
• Weight & Weight Unit
• Posting Account

Configuration Options:
• Show/Hide each field
• Make fields required/optional
• Separate settings for Purchase vs Sales
• Applied across all transaction forms

Location: Settings → Line Items Configuration`,
  },
  {
    category: "Configuration",
    title: "User Permissions",
    description: "Control user access at module and operation level",
    content: `Permission Levels:
• View - Read-only access
• Create - Add new records
• Edit - Modify existing records
• Delete - Remove records
• Print - Generate reports/prints
• Export - Download data

Module-Wise Control:
• Sales, Purchase, Inventory
• Accounts, Reports, Settings
• Masters, Vouchers

Each user can have different permissions for different modules.`,
  },
  {
    category: "Configuration",
    title: "Global Enter Key Navigation",
    description: "Speed up data entry with Enter key",
    content: `• Enter key moves to next field
• Works in all forms and screens
• Skip read-only and disabled fields
• Wrap to next row in tables
• Toggle on/off in settings

Perfect for: Fast data entry, keyboard-focused users, data entry operators

Enable: Settings → General → Enable Enter Key Navigation`,
  },
];
