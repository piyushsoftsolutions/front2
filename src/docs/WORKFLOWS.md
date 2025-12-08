# Step-by-Step Workflows - Accounting ERP System

## Getting Started Workflows

### 1. Initial System Setup

#### Step 1: Create Company
1. After login, you'll see the company selection screen
2. If no companies exist, click **"Create Company"**
3. Fill in company details:
   - Company Name *
   - Registration Number
   - GST Number (if registered)
   - PAN Number
   - Address
   - Contact details (Phone, Email)
4. Click **"Save"**
5. Company is created and auto-selected

#### Step 2: Set Up Divisions
1. From company selection screen, click on your company
2. You'll see division selection screen
3. Click **"Create Division"** (or a default "Main" division exists)
4. Fill in division details:
   - Division Name (e.g., "Head Office", "Mumbai Branch")
   - Code
   - Address
5. Click **"Save"**
6. Division is created and auto-selected
7. You're now in the main application

#### Step 3: Configure Settings
1. Go to **Settings** from the sidebar
2. Navigate through tabs:
   - **General Settings:**
     - Set Financial Year (Start: 1 Apr, End: 31 Mar)
     - Enable/Disable features (Salesperson, Broker, etc.)
     - Set date format preferences
   - **Numbering Series:**
     - Configure auto-numbering for each module
     - Set prefix (e.g., "INV-", "PO-")
     - Set starting number
     - Create multiple series (books) if needed
   - **Line Items Configuration:**
     - Choose which fields show in Purchase transactions
     - Choose which fields show in Sales transactions
     - Mark fields as required or optional
   - **Adjustment Types:**
     - Add custom adjustment types (Freight, Insurance, etc.)
3. Click **"Save"** for each section

#### Step 4: Set Up Chart of Accounts
1. Go to **Accounts** → **Chart of Accounts**
2. Review default account groups (Assets, Liabilities, Capital, Income, Expenses)
3. Add your specific accounts:
   - Click **"Add Account"**
   - Select parent group
   - Enter account name (e.g., "HDFC Current Account")
   - Enter account code (optional)
   - Set opening balance (if migrating)
   - Click **"Save"**
4. Repeat for all main accounts:
   - Bank accounts
   - Cash accounts
   - Loan accounts
   - Capital accounts
   - Income accounts (Sales, Other Income)
   - Expense accounts (Rent, Salary, Utilities, etc.)

---

## Master Data Setup Workflows

### 2. Add Products/Items

#### Step-by-Step:
1. Go to **Masters** → **Products**
2. Click **"Add Product"** button
3. Fill in product details:
   - **Basic Info:**
     - Product Code * (e.g., "PROD-001")
     - Product Name * (e.g., "Wireless Mouse")
     - Description (detailed description)
     - Category (Electronics, Stationery, etc.)
   - **Pricing:**
     - Purchase Rate (cost price)
     - Sale Rate (selling price)
     - MRP (maximum retail price)
   - **Tax & Compliance:**
     - HSN/SAC Code (e.g., "8471" for computers)
     - GST Rate (0%, 5%, 12%, 18%, or 28%)
   - **Inventory:**
     - Unit (Pieces, Kg, Liters, etc.)
     - Opening Stock Quantity
     - Reorder Level (for low stock alerts)
   - **Additional Info:**
     - Weight & Weight Unit
     - Packing Unit (Box, Carton, etc.)
     - MOQ (Minimum Order Quantity)
     - Barcode
     - Supplier Name
4. Click **"Save Product"**
5. Product is now available in all transactions

**Quick-Add from Transactions:**
- When creating invoice/PO, start typing product name in line items
- If not found, click **"Add New Product"** in dropdown
- Fill essential details in popup
- Click Save - product is immediately available for selection

---

### 3. Add Customers

#### Step-by-Step:
1. Go to **Masters** → **Customers**
2. Click **"Add Customer"** button
3. Fill in customer details:
   - **Basic Info:**
     - Customer Code * (e.g., "CUST-001")
     - Customer Name * (e.g., "ABC Enterprises")
     - Contact Person
     - Mobile Number
     - Email Address
   - **Business Details:**
     - Customer Group (Retail, Wholesale, Corporate)
     - GST Number (if registered)
     - PAN Number
   - **Credit Terms:**
     - Credit Limit (₹)
     - Payment Terms (Net 30, Net 45, COD, etc.)
   - **Address:**
     - Billing Address
     - Shipping Address (if different)
     - City, State, PIN Code
4. Click **"Save Customer"**

**Quick-Add from Sales Transactions:**
- In Invoice/Sales Order, click customer dropdown
- Click **"Add New Customer"**
- Fill minimal details in popup
- Complete profile later from Masters

---

### 4. Add Suppliers

#### Step-by-Step:
1. Go to **Masters** → **Suppliers**
2. Click **"Add Supplier"** button
3. Fill in supplier details:
   - **Basic Info:**
     - Supplier Code * (e.g., "SUPP-001")
     - Supplier Name * (e.g., "XYZ Distributors")
     - Contact Person
     - Mobile Number
     - Email Address
   - **Business Details:**
     - Supplier Group
     - GST Number
     - PAN Number
     - TDS Applicable (Yes/No)
     - TDS Rate (if applicable)
   - **Payment Terms:**
     - Payment Terms (Net 30, Net 60, Advance, etc.)
   - **Address:**
     - Address, City, State, PIN Code
4. Click **"Save Supplier"**

---

## Sales Workflows

### 5. Create Sales Quotation (Optional)

#### Step-by-Step:
1. Go to **Sales** → **Quotations**
2. Click **"Create Quotation"**
3. **Header Information:**
   - Quotation Number (auto-generated)
   - Quotation Date (defaults to today)
   - Valid Until Date
   - Select Customer from dropdown
   - Add Reference Number (if any)
4. **Add Line Items:**
   - Click **"Add Item"**
   - Search and select Product
   - Enter Quantity
   - Rate auto-fills from product master (editable)
   - Select Tax Type (GST 18%, etc.)
   - Enter Discount % (if applicable)
   - Amount auto-calculates
   - Add more items as needed
5. **Additional Details:**
   - Payment Terms
   - Delivery Terms
   - Notes/Special Instructions
6. **Review Totals:**
   - Subtotal
   - Total Discount
   - Total Tax
   - Grand Total
7. Click **"Save Quotation"**
8. **Actions:**
   - **Print** - Generate PDF
   - **Email** - Send to customer
   - **Convert to Sales Order** - When customer approves

---

### 6. Create Sales Order

#### Step-by-Step:
1. Go to **Sales** → **Sales Orders**
2. Click **"Create Sales Order"**
3. **Series Selection:**
   - Select numbering series (if multiple books configured)
   - Order Number auto-generates
4. **Header Information:**
   - Order Date (defaults to today)
   - Expected Delivery Date
   - Select Customer * (required)
   - Select Salesperson (if enabled)
   - Select Broker (if enabled)
   - PO Number (customer's PO reference)
5. **Add Line Items:**
   - For each item:
     - Select Product (or enter description manually)
     - Quantity *
     - Unit (auto-fills)
     - Rate *
     - Discount % (optional)
     - Tax Type (auto-fills from product GST rate)
     - Amount (auto-calculated)
   - Fields visible/required based on Line Items Configuration
6. **Adjustments (Optional):**
   - Add adjustment line items:
     - Freight charges
     - Packing charges
     - Insurance, etc.
7. **Payment & Delivery:**
   - Payment Terms (Net 30, Advance, etc.)
   - Delivery Terms
   - Special Instructions
8. **Review Totals:**
   - Line items total: ₹XX,XXX
   - Total Discount: ₹XXX
   - Subtotal: ₹XX,XXX
   - CGST @ 9%: ₹X,XXX
   - SGST @ 9%: ₹X,XXX
   - Grand Total: ₹XX,XXX
9. Click **"Save Sales Order"** (top-right)
10. **Post-Save Actions:**
    - **Print** - Generate sales order PDF
    - **Convert to Invoice** - When ready to bill
    - **Edit** - Modify if needed
    - **Cancel** - Mark as cancelled

---

### 7. Create Invoice from Sales Order

#### Step-by-Step:
1. Go to **Sales** → **Sales Orders**
2. Find and open the sales order
3. Click **"Convert to Invoice"** button
4. Invoice form opens with pre-filled data:
   - Customer details auto-filled
   - Line items copied from sales order
   - Rates and quantities pre-populated
5. **Modify if needed:**
   - Adjust quantities (for partial invoicing)
   - Update rates
   - Change delivery date
6. **Select Invoice Type:**
   - Domestic Invoice (for Indian customers)
   - Export Invoice (for overseas customers)
7. **Invoice Details:**
   - Invoice Number (auto-generated)
   - Invoice Date
   - Due Date (based on payment terms)
   - Place of Supply (for GST)
8. **Review and confirm:**
   - Check all details
   - Verify tax calculations
   - Ensure totals match
9. Click **"Save Invoice"**
10. **Print Options:**
    - **Print Domestic** - GST invoice format
    - **Print Export** - Export invoice format
    - **Email** - Send to customer
    - **Download PDF**

---

### 8. Create Direct Invoice (Without Sales Order)

#### Step-by-Step:
1. Go to **Sales** → **Invoices**
2. Click **"Create Invoice"**
3. **Series Selection:**
   - Choose numbering series (INV-A, INV-B, etc.)
4. **Header:**
   - Invoice Date (defaults to today - financial year lock applies)
   - Due Date
   - Select Customer *
   - Reference Number (optional)
5. **Add Line Items:**
   - Click **"Add Item"**
   - Select Product or enter description
   - Enter Quantity, Rate
   - Tax auto-calculates
   - Discount (if applicable)
6. **Shipping & Billing:**
   - Verify/update customer addresses
   - Place of Supply
7. **Payment Details:**
   - Payment Terms
   - Payment Method (Cash, Credit, etc.)
8. Click **"Save Invoice"**
9. **Print and deliver:**
   - Print domestic/export format
   - Email to customer
   - Record payment (if received)

---

### 9. Record Sales Payment (Receipt)

#### Step-by-Step:
1. Go to **Vouchers** → **Receipt Voucher**
2. Click **"Create Receipt"**
3. **Voucher Details:**
   - Receipt Number (auto-generated)
   - Receipt Date
   - Receipt Mode (Cash, Cheque, NEFT, UPI, etc.)
4. **Debit Entry (Cash/Bank receives money):**
   - Select Account: "Cash Account" or "HDFC Bank"
   - Amount: ₹10,000
5. **Credit Entry (Customer account):**
   - Select Account: Customer name
   - Amount: ₹10,000
   - Reference: Invoice number
6. **Narration:**
   - "Received payment for Invoice INV-001 from ABC Enterprises"
7. **Verify:**
   - Total Debit = Total Credit = ₹10,000
8. Click **"Save Receipt Voucher"**

**Alternative - Quick Payment from Invoice:**
1. Open invoice
2. Click **"Record Payment"** button
3. Select payment method and date
4. Receipt voucher auto-creates

---

### 10. Process Sales Return (Credit Note)

#### Step-by-Step:
1. Go to **Sales** → **Credit Notes**
2. Click **"Create Credit Note"**
3. **Credit Note Details:**
   - Credit Note Number (auto-generated)
   - Date
   - Select Customer *
   - Reference Invoice (optional)
4. **Return Reason:**
   - Enter reason for return (Damaged, Wrong Item, Quality Issue, etc.)
5. **Return Items:**
   - Add line items being returned
   - Enter return quantity
   - Rate auto-fills from original invoice
   - Tax calculated
6. **Review Totals:**
   - Return amount calculated
7. **Settlement:**
   - Refund to customer (Cash/Bank)
   - Adjust against other invoices
   - Credit balance for future
8. Click **"Save Credit Note"**
9. **Post Credit Note:**
   - Update stock (items return to inventory)
   - Adjust customer outstanding
   - Update GST liability

---

## Purchase Workflows

### 11. Create Purchase Order

#### Step-by-Step:
1. Go to **Purchase** → **Purchase Orders**
2. Click **"Create Purchase Order"**
3. **Series Selection:**
   - Choose numbering series
4. **Header Information:**
   - PO Number (auto-generated)
   - PO Date
   - Expected Delivery Date
   - Select Supplier *
   - Reference Number
5. **Add Line Items:**
   - For each item:
     - Select Product
     - Quantity *
     - Unit
     - Rate *
     - Discount
     - Tax Type
   - Fields based on Purchase Line Items Configuration
6. **Terms:**
   - Payment Terms
   - Delivery Terms
   - Special Instructions
7. **Review Totals:**
   - Subtotal
   - GST (CGST + SGST or IGST)
   - Total
8. Click **"Save Purchase Order"**
9. **Actions:**
   - **Print** - Send PO to supplier
   - **Email** - Email PO
   - **Convert to Purchase Invoice** - When goods received

---

### 12. Record Purchase Invoice

#### Step-by-Step:
1. Go to **Purchase** → **Purchases**
2. Click **"Create Purchase"**
3. **Series Selection:**
   - Choose series
4. **Invoice Details:**
   - Bill Number * (supplier's invoice number)
   - Bill Date * (supplier's invoice date)
   - Entry Date (our system date)
   - Select Supplier *
5. **Add Line Items:**
   - Add products received
   - Quantities
   - Rates from supplier invoice
   - Tax as per supplier invoice
6. **Additional Charges:**
   - Freight
   - Loading/Unloading
   - Insurance
7. **TDS Deduction (if applicable):**
   - Check "TDS Applicable"
   - TDS % (as per section)
   - TDS Amount auto-calculates
8. **Review:**
   - Gross Amount
   - GST
   - TDS (-)
   - Net Payable
9. Click **"Save Purchase"**
10. **Stock Updates:**
    - Inventory automatically updated
    - Stock quantity increases
    - Stock value recalculated

---

### 13. Make Supplier Payment

#### Step-by-Step:
1. Go to **Vouchers** → **Payment Voucher**
2. Click **"Create Payment"**
3. **Payment Details:**
   - Payment Number (auto-generated)
   - Payment Date
   - Payment Mode (Cash, Cheque, NEFT, RTGS, UPI)
4. **Credit Entry (Cash/Bank pays money):**
   - Select Account: "HDFC Bank Account"
   - Amount: ₹50,000
5. **Debit Entry (Supplier account):**
   - Select Account: Supplier name
   - Amount: ₹50,000
   - Reference: Bill/Invoice number
6. **Narration:**
   - "Payment made to XYZ Suppliers against Bill No. SUPP-INV-123"
7. **Cheque Details (if cheque):**
   - Cheque Number
   - Cheque Date
   - Bank Name
8. **Verify:**
   - Total Debit = Total Credit
9. Click **"Save Payment Voucher"**

---

### 14. Process Purchase Return (Debit Note)

#### Step-by-Step:
1. Go to **Purchase** → **Debit Notes**
2. Click **"Create Debit Note"**
3. **Debit Note Details:**
   - Debit Note Number (auto-generated)
   - Date
   - Select Supplier *
   - Reference Purchase Invoice
4. **Return Reason:**
   - Enter reason (Defective, Expired, Wrong Item, etc.)
5. **Return Items:**
   - Add items being returned
   - Return quantity
   - Rate
   - Tax
6. **Review:**
   - Return amount
7. **Settlement:**
   - Refund from supplier
   - Adjust against pending bills
8. Click **"Save Debit Note"**
9. **Post Debit Note:**
   - Reduce stock
   - Adjust supplier outstanding
   - Adjust GST input credit

---

## Voucher Entry Workflows

### 15. Journal Voucher (Non-Cash Entries)

#### When to Use:
- Depreciation entry
- Accrued expenses
- Prepaid adjustments
- Error corrections
- Period-end adjustments

#### Step-by-Step:
1. Go to **Vouchers** → **Journal Voucher**
2. Click **"Create Journal Entry"**
3. **Voucher Details:**
   - Journal Number (auto-generated)
   - Date
   - Voucher Type: Journal
4. **Add Multiple Entries:**
   
   **Example: Depreciation Entry**
   - **Debit:**
     - Account: "Depreciation Expense"
     - Amount: ₹5,000
   - **Credit:**
     - Account: "Accumulated Depreciation"
     - Amount: ₹5,000
   
5. **Narration:**
   - "Monthly depreciation on machinery for January 2024"
6. **Verify:**
   - Total Debits = Total Credits
7. Click **"Save Journal Voucher"**

---

### 16. Contra Voucher (Bank/Cash Transfers)

#### When to Use:
- Bank to bank transfer
- Cash deposit to bank
- Cash withdrawal from bank

#### Step-by-Step:
1. Go to **Vouchers** → **Contra Voucher**
2. Click **"Create Contra"**
3. **Voucher Details:**
   - Contra Number (auto-generated)
   - Date
   - Voucher Type: Contra

**Example: Cash Deposit to Bank**
4. **Debit Entry (Bank receives):**
   - Account: "HDFC Bank Account"
   - Amount: ₹25,000
5. **Credit Entry (Cash pays):**
   - Account: "Cash Account"
   - Amount: ₹25,000
6. **Narration:**
   - "Cash deposited to HDFC Bank"
7. Click **"Save Contra Voucher"**

---

## Reporting Workflows

### 17. Generate Trial Balance

#### Step-by-Step:
1. Go to **Reports** → **Trial Balance**
2. **Select Period:**
   - From Date: 01/04/2024
   - To Date: 31/03/2025
3. **Filters (Optional):**
   - Account Group
   - Division
   - Show zero balance accounts
4. Click **"Generate Report"**
5. **Review:**
   - Account-wise opening balance
   - Debit transactions
   - Credit transactions
   - Closing balance
   - Total Debits = Total Credits
6. **Export Options:**
   - Print PDF
   - Export to Excel
   - Email report

---

### 18. View Profit & Loss Statement

#### Step-by-Step:
1. Go to **Reports** → **Profit & Loss**
2. **Select Period:**
   - From Date: 01/04/2024 (FY start)
   - To Date: 31/12/2024 (current date)
3. **Filter By:**
   - Division
   - Project (if applicable)
4. Click **"Generate Report"**
5. **P&L Structure:**
   ```
   Income:
     Sales Revenue          ₹10,00,000
     Other Income              ₹20,000
   Total Income                        ₹10,20,000
   
   Less: Expenses
     Direct Expenses:
       Purchase              ₹6,00,000
       Direct Labour         ₹1,00,000
     Indirect Expenses:
       Rent                    ₹60,000
       Salary                ₹1,50,000
       Utilities               ₹30,000
   Total Expenses                       ₹9,40,000
   
   Net Profit                             ₹80,000
   ```
6. **Actions:**
   - Print PDF
   - Export to Excel
   - Drill-down to account ledgers
   - Compare with previous period

---

### 19. Generate Balance Sheet

#### Step-by-Step:
1. Go to **Reports** → **Balance Sheet**
2. **As on Date:**
   - Select date: 31/03/2024
3. Click **"Generate Report"**
4. **Balance Sheet Structure:**
   ```
   LIABILITIES:
     Capital Account        ₹5,00,000
     Profit & Loss          ₹1,50,000
     Loans                  ₹2,00,000
     Sundry Creditors       ₹3,00,000
   Total Liabilities                   ₹11,50,000
   
   ASSETS:
     Fixed Assets           ₹4,00,000
     Cash & Bank            ₹1,50,000
     Sundry Debtors         ₹4,00,000
     Stock                  ₹2,00,000
   Total Assets                        ₹11,50,000
   ```
5. **Verify:**
   - Total Assets = Total Liabilities
6. **Export/Print**

---

### 20. Check Outstanding Reports

#### Customer Outstanding:
1. Go to **Reports** → **Receivables** → **Customer Outstanding**
2. **Filters:**
   - As on Date
   - Customer Group
   - Specific Customer
3. Click **"Generate"**
4. **Report Shows:**
   - Customer Name
   - Total Outstanding Amount
   - 0-30 days
   - 31-60 days
   - 61-90 days
   - 90+ days (overdue)
5. **Actions:**
   - Follow-up on overdue
   - Send reminder emails
   - Drill-down to invoice details

#### Supplier Outstanding:
1. Go to **Reports** → **Payables** → **Supplier Outstanding**
2. Similar to customer outstanding
3. **Plan Payments:**
   - Identify due payments
   - Prioritize by due date
   - Check available cash

---

## Month-End / Year-End Workflows

### 21. Month-End Closing

#### Checklist:
1. **Verify All Entries:**
   - Check all vouchers posted
   - Verify dates are correct
   - No pending entries

2. **Reconcile Bank Accounts:**
   - Match bank statement with books
   - Mark cleared cheques
   - Identify outstanding items

3. **Stock Verification:**
   - Physical stock count
   - Match with system stock
   - Adjust differences

4. **Outstanding Review:**
   - Review receivables aging
   - Follow up on overdues
   - Review payables

5. **Adjustments:**
   - Accrued expenses
   - Prepaid adjustments
   - Depreciation
   - Provisions

6. **Generate Reports:**
   - Trial Balance
   - P&L Statement
   - Balance Sheet
   - GST Reports
   - TDS Reports

7. **GST Filing:**
   - GSTR-1 (Outward supplies)
   - GSTR-3B (Summary return)
   - File by due date (11th/13th of next month)

8. **TDS Filing:**
   - Quarterly TDS return
   - Generate Form 26AS
   - File by due date

---

### 22. Financial Year-End Closing

#### Step-by-Step:
1. **Complete Month-End:**
   - Finish March month-end closing

2. **Year-End Adjustments:**
   - Final depreciation
   - Provision for bad debts
   - Income tax provision
   - Closing stock adjustment

3. **Final Accounts:**
   - Trading Account
   - Profit & Loss Account
   - Balance Sheet

4. **Stock Valuation:**
   - Physical stock verification
   - Valuation at cost or market (lower)
   - Stock adjustment entries

5. **Audit Preparation:**
   - Generate all reports
   - Prepare vouchers and supporting
   - Account reconciliation statements

6. **Opening Balances:**
   - Carry forward closing balances
   - New financial year opening entries

7. **Lock Financial Year:**
   - Go to Settings → Financial Year
   - Lock previous year
   - Prevent backdated entries

8. **Backup:**
   - Take full system backup
   - Download and store securely

---

## Troubleshooting Workflows

### 23. Fix Wrong Entry

#### If Entry Not Yet Saved:
1. Simply cancel the form
2. Start fresh

#### If Entry Already Saved:
1. **Option 1 - Reverse Entry:**
   - Create a reverse voucher
   - Debit becomes Credit, Credit becomes Debit
   - Same amounts
   - Narration: "Reverse of wrong entry JV-123"
   
2. **Option 2 - Delete Entry (if allowed):**
   - Open the voucher
   - Click "Delete"
   - Confirm deletion
   - Note: May not be allowed if FY is locked

3. **Option 3 - Amendment Entry:**
   - Create correction journal voucher
   - Adjust the difference
   - Reference original entry

---

### 24. Unlock Financial Year (Admin Only)

#### Step-by-Step:
1. Go to **Settings** → **Financial Year**
2. Current locked period shows
3. Click **"Unlock Year"** (admin only)
4. Confirm unlock
5. Make necessary corrections
6. **Important:** Re-lock immediately after corrections

---

This comprehensive workflow guide covers all major business processes in your accounting ERP system. Each workflow is designed to be followed step-by-step by users with minimal accounting knowledge.
