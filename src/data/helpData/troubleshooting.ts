export const troubleshootingCategories = [
  "Login & Access",
  "Date Issues",
  "Voucher Errors",
  "Invoice & Sales",
  "Purchase Issues",
  "Stock & Inventory",
  "Reports & Calculations",
  "Performance",
];

export const troubleshooting = [
  // Login & Access
  {
    category: "Login & Access",
    error: "Invalid username or password",
    cause: "Incorrect credentials or account not activated",
    solutions: [
      "Check username and password spelling (case-sensitive)",
      "Ensure Caps Lock is OFF",
      "Try 'Forgot Password' link to reset",
      "Contact admin if account is not activated",
      "Clear browser cache: Ctrl+Shift+Delete",
    ],
  },
  {
    category: "Login & Access",
    error: "Session expired, please login again",
    cause: "Inactive for long period, security timeout",
    solutions: [
      "Simply login again",
      "Save work frequently to avoid data loss",
      "If happens frequently, check internet connection",
    ],
  },
  {
    category: "Login & Access",
    error: "You don't have permission to perform this action",
    cause: "User role doesn't have required permission",
    solutions: [
      "Contact admin/manager",
      "Request permission for: View, Create, Edit, Delete, Print/Export",
      "Admin: Settings → Users → Edit user → Grant permissions",
    ],
  },

  // Date Issues
  {
    category: "Date Issues",
    error: "Date is outside financial year",
    cause: "Trying to enter transaction for date outside configured FY",
    solutions: [
      "Check Settings → Financial Year dates",
      "Ensure transaction date is within FY (e.g., 01-Apr-2024 to 31-Mar-2025)",
      "If genuinely need different FY, update FY dates",
      "For backdated corrections, admin must unlock FY temporarily",
    ],
  },
  {
    category: "Date Issues",
    error: "Financial year is locked for this period",
    cause: "Previous FY locked to prevent changes",
    solutions: [
      "Contact admin to unlock (if genuinely needed)",
      "Admin: Settings → Financial Year → Unlock",
      "Make necessary correction",
      "Re-lock immediately after correction",
      "Better approach: Create adjustment entry in current FY",
    ],
  },
  {
    category: "Date Issues",
    error: "Date picker not accepting keyboard input",
    cause: "Wrong date format or invalid date",
    solutions: [
      "Use supported formats: DD/MM/YYYY, DD-MM-YYYY, DDMMYYYY, etc.",
      "Type 't' or 'T' for today's date",
      "Use arrow keys to navigate dates",
      "Tab out or press Enter to confirm",
      "Click calendar icon and select date visually",
      "Clear cache and retry",
    ],
  },

  // Voucher Errors
  {
    category: "Voucher Errors",
    error: "Total Debit and Credit must match",
    cause: "Unbalanced voucher - debit ≠ credit",
    solutions: [
      "Add all debit amounts",
      "Add all credit amounts",
      "Both must be equal",
      "Example: If Debit = ₹20,000, Credit must also = ₹20,000",
      "Use calculator to verify totals if multiple entries",
    ],
  },
  {
    category: "Voucher Errors",
    error: "Account is required",
    cause: "Trying to save voucher without selecting account",
    solutions: [
      "Ensure every debit/credit line has an account selected",
      "If account doesn't exist, create it first (Masters → Accounts)",
      "Use Quick-Add to create account on-the-fly",
    ],
  },
  {
    category: "Voucher Errors",
    error: "Amount must be greater than zero",
    cause: "Entered zero or negative amount",
    solutions: [
      "Enter positive amount in debit/credit fields",
      "For refunds/returns, use appropriate voucher type",
      "Check decimal separator (use . not ,)",
    ],
  },

  // Invoice & Sales
  {
    category: "Invoice & Sales",
    error: "Customer is required",
    cause: "Trying to save invoice without selecting customer",
    solutions: [
      "Select customer from dropdown",
      "If customer doesn't exist, click 'Add New Customer' in dropdown",
      "Fill minimal details and save",
    ],
  },
  {
    category: "Invoice & Sales",
    error: "GST calculation is wrong",
    cause: "Incorrect GST rate or customer state",
    solutions: [
      "Check product GST rate: Masters → Products → Edit product",
      "Verify customer state matches company state for CGST+SGST",
      "Different states = IGST (not CGST+SGST)",
      "Check tax type selection in line item",
      "Example: Your state: Maharashtra, Customer state: Maharashtra → CGST 9% + SGST 9%",
      "Example: Your state: Maharashtra, Customer state: Delhi → IGST 18%",
    ],
  },
  {
    category: "Invoice & Sales",
    error: "Invoice number already exists",
    cause: "Duplicate invoice number",
    solutions: [
      "Check if invoice already created",
      "Use different number or series",
      "Configure auto-numbering: Settings → Numbering Series",
      "Auto-numbering prevents duplicates",
    ],
  },
  {
    category: "Invoice & Sales",
    error: "Line item fields missing (HSN, Weight, etc.)",
    cause: "Fields hidden in configuration",
    solutions: [
      "Go to Settings → Line Items Configuration",
      "Select correct tab (Purchase or Sales)",
      "Enable visibility for needed fields",
      "Click 'Save Configuration'",
      "Refresh invoice page",
    ],
  },
  {
    category: "Invoice & Sales",
    error: "Quantity must be greater than zero",
    cause: "Zero or negative quantity entered",
    solutions: [
      "Enter positive quantity",
      "For returns, use Credit Note (not negative quantity)",
    ],
  },

  // Purchase Issues
  {
    category: "Purchase Issues",
    error: "Supplier is required",
    cause: "Trying to save purchase without supplier",
    solutions: [
      "Select supplier from dropdown",
      "If missing, add supplier: Masters → Suppliers → Add Supplier",
      "Or Quick-Add from dropdown",
    ],
  },
  {
    category: "Purchase Issues",
    error: "TDS calculation incorrect",
    cause: "Wrong TDS rate or base amount",
    solutions: [
      "Verify TDS rate in supplier master",
      "TDS calculates on taxable amount (before GST)",
      "Example: Purchase ₹10,000 + GST ₹1,800 = ₹11,800, TDS @ 2% = ₹200 (on ₹10,000)",
      "Check TDS section applicable",
      "Use TDS calculator online to verify",
    ],
  },
  {
    category: "Purchase Issues",
    error: "Bill number already exists for this supplier",
    cause: "Duplicate bill entry",
    solutions: [
      "Check if bill already recorded",
      "Search by supplier and bill number",
      "Use different bill number if genuinely new",
      "Edit existing entry if duplicate",
    ],
  },

  // Stock & Inventory
  {
    category: "Stock & Inventory",
    error: "Stock quantity is negative",
    cause: "More sales than stock available",
    solutions: [
      "Check product transaction history",
      "Verify all purchases recorded",
      "Check for missing purchase entries",
      "Do physical stock count",
      "Make stock adjustment entry if needed",
    ],
  },
  {
    category: "Stock & Inventory",
    error: "Stock value doesn't match",
    cause: "Valuation method or missed transactions",
    solutions: [
      "Verify all purchase invoices entered with correct rates",
      "Check for returns not recorded",
      "Do physical verification",
      "Generate Stock Valuation Report",
      "Reconcile with accounting books",
    ],
  },

  // Reports & Calculations
  {
    category: "Reports & Calculations",
    error: "No data found for selected period",
    cause: "No transactions in date range or wrong filters",
    solutions: [
      "Expand date range",
      "Check from/to dates are correct",
      "Remove filters (division, account group, etc.)",
      "Verify transactions exist in system",
    ],
  },
  {
    category: "Reports & Calculations",
    error: "Trial Balance not balancing",
    cause: "Unposted vouchers or data corruption - SERIOUS ISSUE",
    solutions: [
      "Check all vouchers are saved properly",
      "Run Trial Balance for smaller date ranges",
      "Look for vouchers with error status",
      "Check for partial saves or interrupted transactions",
      "CONTACT SUPPORT IMMEDIATELY if debit ≠ credit",
    ],
  },
  {
    category: "Reports & Calculations",
    error: "P&L shows wrong profit",
    cause: "Wrong account classification or missed entries",
    solutions: [
      "Verify all sales recorded under Income accounts",
      "Verify all expenses under Expense accounts",
      "Check account groups: Settings → Chart of Accounts",
      "Generate detailed P&L with drill-down",
      "Cross-verify with bank statements",
    ],
  },
  {
    category: "Reports & Calculations",
    error: "Outstanding report doesn't match",
    cause: "Payments not linked to invoices",
    solutions: [
      "Check if payments recorded with customer reference",
      "Verify receipt vouchers have customer account credited",
      "Check date filters in report",
      "Generate ledger report for customer",
      "Reconcile opening balance",
    ],
  },

  // Performance
  {
    category: "Performance",
    error: "Page loading very slowly",
    cause: "Internet connection, browser issues, or heavy data",
    solutions: [
      "Check internet speed (speedtest.net)",
      "Close unused browser tabs",
      "Clear browser cache: Ctrl+Shift+Delete",
      "Use latest browser (Chrome, Firefox, Edge)",
      "Disable browser extensions temporarily",
      "Restart browser",
      "Try incognito/private mode",
    ],
  },
  {
    category: "Performance",
    error: "Dropdown taking time to load",
    cause: "Large master data (many customers/products)",
    solutions: [
      "Use search/type-ahead instead of scrolling",
      "Type first few letters of name",
      "Wait 1-2 seconds for search results",
      "Archive old/inactive masters",
      "Contact support if >10,000 records",
    ],
  },
  {
    category: "Performance",
    error: "Report generation timing out",
    cause: "Very large date range or data volume",
    solutions: [
      "Reduce date range (try monthly instead of yearly)",
      "Apply filters (specific account, division, etc.)",
      "Export to Excel instead of viewing on screen",
      "Generate during off-peak hours",
      "Contact support for optimization",
    ],
  },
];
