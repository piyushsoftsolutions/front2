# Frequently Asked Questions (FAQ)

## General Questions

### Q1: What is this accounting ERP system?
**A:** This is a comprehensive accounting and business management software designed specifically for Indian businesses. It handles invoicing, inventory, purchase orders, voucher entries, GST compliance, TDS management, and complete financial reporting.

### Q2: Is this suitable for small businesses?
**A:** Yes! The system is designed for businesses of all sizes - from small shops to medium enterprises. You can start with basic features and scale up as your business grows.

### Q3: Do I need accounting knowledge to use this?
**A:** Basic accounting knowledge helps, but not mandatory. The system has intuitive workflows, tooltips, and this documentation to guide you. For complex accounting, we recommend consulting with a CA or accountant.

### Q4: Is my data secure?
**A:** Yes. Data is stored securely with:
- Encrypted connections (HTTPS)
- Supabase backend with enterprise-grade security
- Regular backups
- Role-based access control
- Audit trails for all transactions

### Q5: Can multiple users work simultaneously?
**A:** Yes, multiple users can work at the same time. The system supports:
- Multi-user access
- User-wise permissions
- Activity tracking
- Concurrent data entry

---

## Setup & Configuration

### Q6: How do I start using the system?
**A:** Follow these steps:
1. Login with your credentials
2. Create/select your Company
3. Create/select your Division
4. Configure Settings (Financial Year, Numbering, etc.)
5. Set up Chart of Accounts
6. Add Products, Customers, Suppliers
7. Start creating transactions!

See the **WORKFLOWS.md** document for detailed steps.

### Q7: What is Financial Year, and why do I need to set it?
**A:** Financial Year (FY) is your business's accounting period, typically April 1 to March 31 in India. Setting it helps:
- Organize accounts year-wise
- Generate annual reports
- Lock previous years to prevent changes
- GST and tax filing compliance

### Q8: How do I configure auto-numbering?
**A:**
1. Go to **Settings** → **Numbering Series** tab
2. For each module (Invoice, Purchase Order, etc.):
   - Set Prefix (e.g., "INV-")
   - Set Starting Number (e.g., 1001)
   - Add Suffix if needed (e.g., "-2024")
3. Create multiple series (books) if you need different numbering sequences
4. Save configuration

### Q9: What are Line Items Configuration?
**A:** This feature lets you customize which fields appear in transaction line items. You can:
- Show/hide fields (HSN Code, Weight, Packing, etc.)
- Make fields required or optional
- Set different configurations for Purchase vs Sales
- Go to Settings → Line Items Configuration to adjust

### Q10: Can I use this for multiple companies?
**A:** Yes! The system supports multiple companies. You can:
- Create unlimited companies
- Each company has separate data
- Switch between companies anytime
- Consolidated reporting across companies (if needed)

---

## Sales & Invoicing

### Q11: What's the difference between Sales Order and Invoice?
**A:**
- **Sales Order** - Customer's order confirmation, not a bill. Used for tracking orders before delivery.
- **Invoice** - Actual bill/tax invoice for payment. Created after goods are delivered or services rendered.

Workflow: Customer Order → Sales Order → Deliver Goods → Create Invoice → Receive Payment

### Q12: Can I create an invoice without a sales order?
**A:** Yes! You can create a direct invoice without a sales order. This is common for:
- Retail sales
- Cash sales
- Small orders
- Service billing

### Q13: How do I handle GST in invoices?
**A:** GST is automatic:
1. Set GST rate in Product Master (5%, 12%, 18%, 28%)
2. When you add product to invoice, GST auto-calculates
3. For intra-state (same state): CGST + SGST
4. For inter-state (different state): IGST
5. System shows GST breakup in invoice

### Q14: What if customer returns goods?
**A:** Create a **Credit Note**:
1. Go to Sales → Credit Notes
2. Create new Credit Note
3. Select customer and reference invoice
4. Add returned items with quantities
5. System will:
   - Reduce customer outstanding
   - Increase stock
   - Adjust GST liability

### Q15: How do I record a payment received from customer?
**A:** Two methods:

**Method 1 - Receipt Voucher:**
1. Go to Vouchers → Receipt Voucher
2. Debit: Bank/Cash Account
3. Credit: Customer Account
4. Enter amount and narration

**Method 2 - Quick Payment from Invoice:**
1. Open the invoice
2. Click "Record Payment"
3. Select payment method
4. Receipt voucher auto-creates

### Q16: Can I email invoices to customers?
**A:** Yes! After saving invoice:
1. Click "Print" button
2. Select "Email PDF"
3. PDF will be emailed to customer's registered email

### Q17: How do I give discount on invoice?
**A:** Two types of discounts:

**Line-Item Discount:**
- In each line item, enter Discount %
- Discount applies only to that item

**Overall Discount:**
- Add a discount adjustment line
- Select adjustment type "Discount"
- Enter discount amount (-)

---

## Purchase Management

### Q18: Do I need to create Purchase Order before recording purchase?
**A:** No, it's optional. Purchase Order workflow:
- **With PO:** Create PO → Receive Goods → Record Purchase Invoice
- **Without PO:** Directly Record Purchase Invoice

PO is recommended for:
- Large purchases
- Advance orders
- Tracking delivery schedules

### Q19: How do I record supplier bills?
**A:**
1. Go to Purchase → Purchases
2. Click "Create Purchase"
3. Enter supplier's bill number and bill date
4. Select supplier
5. Add items received
6. System calculates GST
7. If TDS applicable, check TDS and enter rate
8. Save - stock automatically increases

### Q20: What is TDS, and how does it work here?
**A:** TDS (Tax Deducted at Source) is tax you deduct when paying suppliers/vendors (as per Income Tax rules).

**In the system:**
1. Enable TDS in supplier master
2. Set TDS rate (1%, 2%, 10%, etc. - as per section)
3. When recording purchase:
   - Gross Amount: ₹10,000
   - GST: ₹1,800
   - TDS @ 2%: ₹200 (-)
   - Net Payable: ₹11,600
4. When making payment, pay net amount
5. File quarterly TDS returns (26Q)

### Q21: How do I handle purchase returns?
**A:** Create a **Debit Note**:
1. Go to Purchase → Debit Notes
2. Create new Debit Note
3. Select supplier and reference bill
4. Add returned items
5. System will:
   - Reduce supplier outstanding
   - Decrease stock
   - Adjust GST input credit

---

## Inventory & Products

### Q22: How does stock tracking work?
**A:** Automatic stock tracking:
- **Purchase** → Stock increases
- **Sales** → Stock decreases
- **Purchase Return** → Stock decreases
- **Sales Return** → Stock increases

View stock: Go to Masters → Products → See stock quantity

### Q23: What is reorder level?
**A:** Reorder level is the minimum stock quantity at which you should reorder. When stock falls below this:
- System shows "Low Stock" alert
- You get notification
- Time to raise purchase order

Example: If reorder level = 10, and stock = 8, you'll see alert.

### Q24: Can I track product-wise profit?
**A:** Yes! Go to Reports → Product Analysis:
- Product-wise sales
- Purchase cost vs sale price
- Profit margin
- Best-selling products
- Slow-moving items

### Q25: How to add products quickly during transaction?
**A:** Use Quick-Add:
1. In invoice line items, start typing product name
2. If not found, click "Add New Product" in dropdown
3. Fill minimal details in popup
4. Save - product immediately available
5. Complete full details later from Masters

---

## Vouchers & Accounting

### Q26: What are the different voucher types?
**A:**
- **Payment Voucher** - Money paid (expenses, supplier payments)
- **Receipt Voucher** - Money received (from customers, income)
- **Contra Voucher** - Bank-to-bank or cash-bank transfers
- **Journal Voucher** - Non-cash entries (adjustments, depreciation, accruals)
- **Sales Voucher** - Sales transactions
- **Purchase Voucher** - Purchase transactions

### Q27: How to record office rent payment?
**A:**
1. Go to Vouchers → Payment Voucher
2. Credit Entry: "Bank Account" - ₹20,000
3. Debit Entry: "Rent Expense" - ₹20,000
4. Narration: "Office rent paid for January 2024"
5. Save

### Q28: How to record salary payment?
**A:**
1. Go to Vouchers → Payment Voucher
2. Credit Entry: "Bank Account" - ₹1,50,000
3. Debit Entries:
   - "Salary Expense" - ₹1,50,000
   - (Or split by employee accounts)
4. Narration: "Salary paid for December 2024"
5. Save

### Q29: How to transfer money from one bank to another?
**A:** Use Contra Voucher:
1. Go to Vouchers → Contra Voucher
2. Debit Entry: "Bank A" (receiving bank) - ₹50,000
3. Credit Entry: "Bank B" (sending bank) - ₹50,000
4. Narration: "Transfer from HDFC to ICICI"
5. Save

### Q30: What is a Journal Voucher, when do I use it?
**A:** Journal Voucher is for non-cash entries:
- **Depreciation:** Debit Depreciation Expense, Credit Accumulated Depreciation
- **Bad Debts:** Debit Bad Debts Expense, Credit Customer Account
- **Accrued Expenses:** Debit Expense, Credit Accrued Expense Liability
- **Corrections:** Fix wrong postings

---

## Reports & Analysis

### Q31: What is Trial Balance?
**A:** Trial Balance lists all accounts with their debit and credit balances. It verifies:
- Total Debits = Total Credits
- All transactions are balanced
- No posting errors

Generate: Reports → Trial Balance → Select period

### Q32: How to check if business is profitable?
**A:** View Profit & Loss Statement:
1. Go to Reports → Profit & Loss
2. Select period (e.g., Apr-Dec 2024)
3. Report shows:
   - Total Income
   - Total Expenses
   - Net Profit (or Loss)

Positive = Profit, Negative = Loss

### Q33: How to check who owes me money?
**A:** Customer Outstanding Report:
1. Go to Reports → Receivables → Customer Outstanding
2. Shows each customer's pending payment
3. Aging: 0-30 days, 31-60 days, 60+ days
4. Follow up on overdue payments

### Q34: How to check whom I owe money?
**A:** Supplier Outstanding Report:
1. Go to Reports → Payables → Supplier Outstanding
2. Shows each supplier's pending bill
3. Aging breakdown
4. Plan your payments accordingly

### Q35: Can I export reports to Excel?
**A:** Yes! All reports have export options:
- Excel (.xlsx)
- PDF
- CSV
- Print

Click the "Export" button on any report.

---

## GST Compliance

### Q36: How to generate GSTR-1 report?
**A:**
1. Go to Reports → GST Reports → GSTR-1
2. Select month (e.g., January 2024)
3. Report shows all outward supplies (sales)
4. Export to Excel
5. Upload to GST portal

### Q37: How to generate GSTR-3B?
**A:**
1. Go to Reports → GST Reports → GSTR-3B
2. Select month
3. Report shows:
   - Outward supplies (sales)
   - Inward supplies (purchases)
   - ITC (Input Tax Credit) available
   - GST payable
4. File on GST portal

### Q38: What if GST calculation is wrong?
**A:** Check these:
1. **Product GST Rate** - Verify in product master
2. **Customer/Supplier State** - Correct state for CGST/SGST vs IGST
3. **Tax Type Selection** - Ensure correct tax type in line item
4. **HSN Code** - Verify correct HSN with correct GST rate

### Q39: How to handle export invoices (no GST)?
**A:**
1. Create invoice
2. Select "Export Invoice" type
3. GST rate = 0% or "Export"
4. Add shipping details
5. Print export invoice format

---

## Multi-Company & Divisions

### Q40: What's the difference between Company and Division?
**A:**
- **Company** - Separate legal entity (different PAN, GST)
- **Division** - Branch/department within company (same PAN)

Example:
- Company: "ABC Enterprises Pvt Ltd"
  - Division: "Mumbai Branch"
  - Division: "Delhi Branch"
  - Division: "Head Office"

### Q41: Can I see consolidated reports across divisions?
**A:** Yes! In most reports:
- Select "All Divisions" in filter
- Consolidated report generates
- Can also compare division-wise

### Q42: How do I switch between companies?
**A:**
1. Click on company name in header
2. Select different company from list
3. Redirects to that company
4. All data is company-specific

---

## Errors & Troubleshooting

### Q43: "Total Debit and Credit don't match" error
**A:** In vouchers, total debit must equal total credit.
- Add all debit amounts
- Add all credit amounts
- Ensure they're equal
- Example: If Debit = ₹10,000, Credit must also = ₹10,000

### Q44: "Date is outside financial year" error
**A:** You're trying to post entry for a date outside your configured financial year.
- Check Settings → Financial Year dates
- Ensure entry date is within FY
- Or adjust FY dates if genuinely needed

### Q45: "Financial year is locked" error
**A:** Previous financial year is locked to prevent changes.
- Contact admin to unlock temporarily
- Make correction
- Re-lock immediately
- Or create adjustment entry in current year

### Q46: Can't find a saved invoice/voucher
**A:** Check these:
1. **Date Filter** - Adjust date range in list view
2. **Status Filter** - Check if filtered to "Active" only
3. **Division Filter** - Ensure correct division selected
4. **Search** - Use search box with invoice/voucher number

### Q47: Stock is showing wrong quantity
**A:** Causes:
1. Manual stock adjustment made
2. Transaction posted in wrong direction
3. Return not recorded properly

Solution:
1. Check product transaction history
2. Identify incorrect transaction
3. Reverse or correct it
4. Or make stock adjustment entry

### Q48: GST report amounts don't match books
**A:** Check:
1. Date range - same period in both
2. Cancelled invoices - ensure excluded
3. Round-off differences - minor differences okay
4. Amendment entries - ensure included
5. Credit/Debit notes - ensure processed

---

## Performance & Data

### Q49: System is slow, what to do?
**A:**
1. **Clear browser cache** - Ctrl+Shift+Delete
2. **Use Chrome/Firefox** - Latest version
3. **Check internet** - Stable connection needed
4. **Too many tabs** - Close unused tabs
5. **Contact support** - If issue persists

### Q50: How to take backup of data?
**A:**
1. Go to Settings → Backup & Data
2. Click "Create Backup"
3. Download backup file
4. Store securely (multiple locations)
5. Take backups:
   - Daily (for active businesses)
   - Weekly (minimum)
   - Before year-end (mandatory)

### Q51: Can I import data from other software?
**A:** Yes, import options available:
1. Go to Settings → Import Data
2. Download sample Excel template
3. Fill your data in template format
4. Upload file
5. System validates and imports

Importable data:
- Products
- Customers
- Suppliers
- Accounts
- Opening balances

### Q52: How to restore from backup?
**A:**
1. Go to Settings → Backup & Data
2. Click "Restore Backup"
3. Select backup file
4. Confirm restore
5. **Warning:** Current data will be replaced!

---

## Keyboard Shortcuts & Productivity

### Q53: What keyboard shortcuts are available?
**A:**
- **Ctrl+S** - Save current form
- **Ctrl+N** - New entry
- **Ctrl+P** - Print
- **Ctrl+F** - Search
- **Esc** - Close modal/cancel
- **Enter** - Next field (if enabled)
- **Alt+N** - Quick-add new master

### Q54: What is "Enter Key Navigation"?
**A:** When enabled, pressing Enter moves to next field (like Tab key). Useful for fast data entry.

Enable: Settings → General → Enable Enter Key Navigation

### Q55: How to speed up data entry?
**A:** Tips:
1. **Enable Enter Navigation** - Use Enter instead of Tab
2. **Use Quick-Add** - Add masters on-the-fly
3. **Keyboard Shortcuts** - Learn Ctrl+S, Ctrl+N, etc.
4. **Save Templates** - For recurring transactions
5. **Auto-fill** - Products auto-fill rate, tax from master
6. **Copy Previous** - Duplicate similar transactions

---

## Advanced Features

### Q56: What is module-wise security?
**A:** Control what each user can access:
1. Go to Settings → Users & Permissions
2. For each user, set permissions:
   - Sales: View, Create, Edit, Delete
   - Purchase: View, Create, Edit, Delete
   - Reports: View, Export
   - Settings: Access denied
3. Users see only allowed modules

### Q57: Can I customize invoice print format?
**A:** Currently, standard formats available:
- Domestic Invoice (GST format)
- Export Invoice
- Tax Invoice

Custom formats: Contact support for customization.

### Q58: How does adjustment types work?
**A:** Add extra charges/deductions to invoices:
1. Settings → Adjustment Types → Add custom types
2. In invoice, add adjustment line items
3. Select type (Freight, Packing, Insurance, etc.)
4. Enter amount (+/-)
5. Included in invoice total

### Q59: What is posting account in line items?
**A:** For businesses using detailed accounting:
- Each line item can post to specific GL account
- Instead of generic "Sales Account", use:
  - "Sales - Electronics"
  - "Sales - Stationery"
  - "Sales - Services"
- Provides detailed revenue analysis

Enable: Settings → Line Items Configuration → Show Posting Account

---

## Support & Updates

### Q60: How do I get help?
**A:**
1. **Documentation** - Read this FAQ, Workflows, Troubleshooting
2. **In-App Help** - Tooltips and help text
3. **Support Email** - support@yourcompany.com
4. **Phone Support** - +91-XXXXXXXXXX
5. **Training** - Video tutorials available

### Q61: Are there any updates?
**A:** Yes, system is regularly updated:
- New features added
- Bug fixes
- Performance improvements
- Updates happen automatically
- Check "What's New" section

### Q62: Can I suggest new features?
**A:** Absolutely! We love feedback:
- Email: feedback@yourcompany.com
- Use "Send Feedback" in app
- We review all suggestions
- Most requested features are prioritized

---

## Best Practices

### Q63: What are some accounting best practices?
**A:**
1. **Daily Entry** - Enter transactions daily, not monthly
2. **Verify Entries** - Double-check amounts and accounts
3. **Regular Reconciliation** - Match bank statements monthly
4. **Backup** - Daily or weekly backups
5. **Reports Review** - Check Trial Balance monthly
6. **GST Compliance** - File returns on time
7. **Stock Verification** - Physical count quarterly
8. **Follow-up** - Chase overdue payments regularly
9. **Documentation** - Keep supporting documents scanned
10. **Training** - Train staff on system usage

### Q64: How often should I check reports?
**A:**
- **Daily:** Cash flow, bank balance
- **Weekly:** Sales summary, outstanding receivables
- **Monthly:** P&L, Balance Sheet, GST reports, Trial Balance
- **Quarterly:** Stock verification, TDS returns, detailed analysis
- **Yearly:** Annual accounts, audit preparation

### Q65: Tips for financial year closing?
**A:**
1. Complete all pending entries for the year
2. Do bank reconciliation
3. Physical stock verification
4. Adjust prepaid/accrued items
5. Record depreciation
6. Generate annual reports
7. Take full backup
8. Lock financial year
9. Start new year with opening balances
10. Prepare for audit

---

**Still have questions?** 
- Check **WORKFLOWS.md** for step-by-step guides
- See **TROUBLESHOOTING.md** for error solutions
- Refer **GLOSSARY.md** for accounting terms
- Contact support for personalized help

**Remember:** This system is designed to make accounting easier. Take time to explore, practice with sample data, and gradually you'll become efficient!
