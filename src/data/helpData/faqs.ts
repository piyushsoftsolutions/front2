export const faqCategories = [
  "General",
  "Setup & Configuration",
  "Sales & Invoicing",
  "Purchase Management",
  "Vouchers & Accounting",
  "Reports",
  "GST Compliance",
  "Troubleshooting",
];

export const faqs = [
  // General
  {
    category: "General",
    question: "What is this accounting ERP system?",
    answer: "This is a comprehensive accounting and business management software designed specifically for Indian businesses. It handles invoicing, inventory, purchase orders, voucher entries, GST compliance, TDS management, and complete financial reporting.",
    relatedLinks: ["Features"],
  },
  {
    category: "General",
    question: "Do I need accounting knowledge to use this?",
    answer: "Basic accounting knowledge helps, but is not mandatory. The system has intuitive workflows, tooltips, and comprehensive documentation to guide you. For complex accounting matters, we recommend consulting with a CA or accountant.",
    relatedLinks: ["Workflows", "Glossary"],
  },
  {
    category: "General",
    question: "Can multiple users work simultaneously?",
    answer: "Yes, multiple users can work at the same time. The system supports multi-user access, user-wise permissions, activity tracking, and concurrent data entry.",
    relatedLinks: ["User Permissions"],
  },

  // Setup & Configuration
  {
    category: "Setup & Configuration",
    question: "How do I configure auto-numbering?",
    answer: "Go to Settings → Numbering Series tab. For each module (Invoice, Purchase Order, etc.), set a Prefix (e.g., 'INV-'), Starting Number (e.g., 1001), and optional Suffix. You can create multiple series (books) for different numbering sequences. Save the configuration and select the series when creating transactions.",
    relatedLinks: ["Auto-Numbering Workflow"],
  },
  {
    category: "Setup & Configuration",
    question: "What is Financial Year and why do I need to set it?",
    answer: "Financial Year (FY) is your business's accounting period, typically April 1 to March 31 in India. Setting it helps organize accounts year-wise, generate annual reports, lock previous years to prevent changes, and maintain GST and tax filing compliance.",
    relatedLinks: ["Settings", "Year-End Closing"],
  },
  {
    category: "Setup & Configuration",
    question: "What are Line Items Configuration?",
    answer: "This feature lets you customize which fields appear in transaction line items. You can show/hide fields (HSN Code, Weight, Packing, etc.), make fields required or optional, and set different configurations for Purchase vs Sales. Go to Settings → Line Items Configuration to adjust.",
    relatedLinks: ["Line Items Configuration Fix"],
  },

  // Sales & Invoicing
  {
    category: "Sales & Invoicing",
    question: "What's the difference between Sales Order and Invoice?",
    answer: "Sales Order is a customer's order confirmation, not a bill. It's used for tracking orders before delivery. Invoice is the actual bill/tax invoice for payment, created after goods are delivered or services rendered.\n\nWorkflow: Customer Order → Sales Order → Deliver Goods → Create Invoice → Receive Payment",
    relatedLinks: ["Create Sales Order", "Create Invoice"],
  },
  {
    category: "Sales & Invoicing",
    question: "How do I handle GST in invoices?",
    answer: "GST is automatic! Set the GST rate in Product Master (5%, 12%, 18%, 28%). When you add the product to an invoice, GST auto-calculates. For intra-state (same state): CGST + SGST. For inter-state (different state): IGST. The system shows GST breakup in the invoice.",
    relatedLinks: ["GST Configuration", "Create Invoice"],
  },
  {
    category: "Sales & Invoicing",
    question: "What if customer returns goods?",
    answer: "Create a Credit Note: Go to Sales → Credit Notes, create new, select customer and reference invoice, add returned items with quantities. The system will reduce customer outstanding, increase stock, and adjust GST liability.",
    relatedLinks: ["Process Sales Return"],
  },
  {
    category: "Sales & Invoicing",
    question: "How do I give discount on invoice?",
    answer: "Two types:\n\nLine-Item Discount: In each line item, enter Discount %. Discount applies only to that item.\n\nOverall Discount: Add a discount adjustment line, select adjustment type 'Discount', enter discount amount (-).",
    relatedLinks: ["Create Invoice", "Adjustment Types"],
  },

  // Purchase Management
  {
    category: "Purchase Management",
    question: "Do I need Purchase Order before recording purchase?",
    answer: "No, it's optional. With PO: Create PO → Receive Goods → Record Purchase Invoice. Without PO: Directly Record Purchase Invoice.\n\nPO is recommended for large purchases, advance orders, and tracking delivery schedules.",
    relatedLinks: ["Create Purchase Order", "Record Purchase"],
  },
  {
    category: "Purchase Management",
    question: "What is TDS and how does it work?",
    answer: "TDS (Tax Deducted at Source) is tax you deduct when paying suppliers as per Income Tax rules.\n\nIn the system: Enable TDS in supplier master, set TDS rate (1%, 2%, 10%, etc.). When recording purchase, if Gross Amount is ₹10,000, GST is ₹1,800, and TDS @ 2% is ₹200, then Net Payable is ₹11,600. Pay net amount and file quarterly TDS returns (26Q).",
    relatedLinks: ["TDS Management", "Record Purchase"],
  },

  // Vouchers & Accounting
  {
    category: "Vouchers & Accounting",
    question: "What are the different voucher types?",
    answer: "Payment Voucher: Money paid (expenses, supplier payments)\nReceipt Voucher: Money received (from customers, income)\nContra Voucher: Bank-to-bank or cash-bank transfers\nJournal Voucher: Non-cash entries (adjustments, depreciation, accruals)\nSales Voucher: Sales transactions\nPurchase Voucher: Purchase transactions",
    relatedLinks: ["Voucher Entry Workflows"],
  },
  {
    category: "Vouchers & Accounting",
    question: "How to record office rent payment?",
    answer: "Go to Vouchers → Payment Voucher\nCredit Entry: 'Bank Account' - ₹20,000\nDebit Entry: 'Rent Expense' - ₹20,000\nNarration: 'Office rent paid for January 2024'\nSave",
    relatedLinks: ["Create Payment Voucher"],
  },

  // Reports
  {
    category: "Reports",
    question: "What is Trial Balance?",
    answer: "Trial Balance lists all accounts with their debit and credit balances. It verifies that Total Debits = Total Credits, all transactions are balanced, and there are no posting errors.\n\nGenerate: Reports → Trial Balance → Select period",
    relatedLinks: ["Generate Trial Balance"],
  },
  {
    category: "Reports",
    question: "How to check if business is profitable?",
    answer: "View Profit & Loss Statement: Go to Reports → Profit & Loss, select period (e.g., Apr-Dec 2024). Report shows Total Income, Total Expenses, and Net Profit (or Loss). Positive = Profit, Negative = Loss.",
    relatedLinks: ["View P&L Statement"],
  },
  {
    category: "Reports",
    question: "Can I export reports to Excel?",
    answer: "Yes! All reports have export options: Excel (.xlsx), PDF, CSV, and Print. Click the 'Export' button on any report.",
    relatedLinks: ["Reports"],
  },

  // GST Compliance
  {
    category: "GST Compliance",
    question: "How to generate GSTR-1 report?",
    answer: "Go to Reports → GST Reports → GSTR-1, select month (e.g., January 2024). Report shows all outward supplies (sales). Export to Excel and upload to GST portal.",
    relatedLinks: ["GST Reports"],
  },
  {
    category: "GST Compliance",
    question: "What if GST calculation is wrong?",
    answer: "Check these:\n1. Product GST Rate - Verify in product master\n2. Customer/Supplier State - Correct state for CGST/SGST vs IGST\n3. Tax Type Selection - Ensure correct tax type in line item\n4. HSN Code - Verify correct HSN with correct GST rate",
    relatedLinks: ["Troubleshooting GST"],
  },

  // Troubleshooting
  {
    category: "Troubleshooting",
    question: "\"Total Debit and Credit don't match\" error - what to do?",
    answer: "In vouchers, total debit must equal total credit. Add all debit amounts, add all credit amounts, ensure they're equal. Example: If Debit = ₹10,000, Credit must also = ₹10,000.",
    relatedLinks: ["Voucher Entry Errors"],
  },
  {
    category: "Troubleshooting",
    question: "\"Financial year is locked\" error - how to fix?",
    answer: "Previous financial year is locked to prevent changes. Contact admin to unlock temporarily, make correction, and re-lock immediately. Better approach: Create adjustment entry in current FY instead.",
    relatedLinks: ["Financial Year Lock", "Unlock FY"],
  },
  {
    category: "Troubleshooting",
    question: "Line item fields missing (HSN, Weight, etc.) - how to show them?",
    answer: "Go to Settings → Line Items Configuration, select correct tab (Purchase or Sales), enable visibility for needed fields (HSN Code, Weight, etc.), click 'Save Configuration', and refresh the page.",
    relatedLinks: ["Line Items Configuration"],
  },
];
