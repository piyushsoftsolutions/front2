# Troubleshooting Guide - Accounting ERP System

## Common Errors & Solutions

### 1. Login & Access Issues

#### Error: "Invalid username or password"
**Cause:** Incorrect credentials or account not activated.

**Solutions:**
1. ✅ Check username and password spelling (case-sensitive)
2. ✅ Ensure Caps Lock is OFF
3. ✅ Try "Forgot Password" link to reset
4. ✅ Contact admin if account is not activated
5. ✅ Clear browser cache: Ctrl+Shift+Delete

#### Error: "Session expired, please login again"
**Cause:** Inactive for long period, security timeout.

**Solutions:**
1. ✅ Simply login again
2. ✅ Save work frequently to avoid data loss
3. ✅ If happens frequently, check internet connection

#### Problem: Can't access certain modules
**Cause:** User permissions not granted.

**Solutions:**
1. ✅ Contact admin/manager
2. ✅ Admin: Go to Settings → Users → Edit user → Grant permissions
3. ✅ Verify user role has required access

---

### 2. Company & Division Selection

#### Problem: Company list is empty
**Cause:** No companies created yet.

**Solutions:**
1. ✅ Click "Create Company" button
2. ✅ Fill company details and save
3. ✅ If you should have access, contact admin

#### Problem: Division list is empty after selecting company
**Cause:** No divisions created for this company.

**Solutions:**
1. ✅ Click "Create Division" button
2. ✅ Enter division details and save
3. ✅ System may auto-create "Main" division

#### Error: "You don't have access to this company"
**Cause:** User not assigned to this company.

**Solutions:**
1. ✅ Contact admin to grant access
2. ✅ Admin: Settings → Users → Select user → Assign companies

---

### 3. Date Picker Issues

#### Error: "Date is outside financial year"
**Cause:** Trying to enter transaction for date outside configured FY.

**Solutions:**
1. ✅ Check Settings → Financial Year dates
2. ✅ Ensure transaction date is within FY (e.g., 01-Apr-2024 to 31-Mar-2025)
3. ✅ If genuinely need different FY, update FY dates
4. ✅ For backdated corrections, admin must unlock FY temporarily

#### Error: "Financial year is locked for this period"
**Cause:** Previous FY locked to prevent changes.

**Solutions:**
1. ✅ Contact admin to unlock (if genuinely needed)
2. ✅ Admin: Settings → Financial Year → Unlock
3. ✅ Make necessary correction
4. ✅ **Important:** Re-lock immediately after correction
5. ✅ Better approach: Create adjustment entry in current FY

#### Problem: Date picker not accepting keyboard input
**Cause:** Wrong date format or invalid date.

**Solutions:**
✅ **Supported formats:**
- DD/MM/YYYY → 25/01/2024
- DD-MM-YYYY → 25-01-2024
- DD.MM.YYYY → 25.01.2024
- DDMMYYYY → 25012024
- DDMMYY → 250124
- DMY → 25124 (1-digit day/month)

✅ **Shortcuts:**
- Type `t` or `T` for today
- Use arrow keys to navigate dates
- Tab out or press Enter to confirm

✅ If still issues:
- Click calendar icon
- Select date visually
- Clear cache and retry

---

### 4. Voucher Entry Errors

#### Error: "Total Debit and Credit must match"
**Cause:** Unbalanced voucher - debit ≠ credit.

**Solutions:**
1. ✅ Add all debit amounts
2. ✅ Add all credit amounts
3. ✅ Both must be equal
4. ✅ Example:
   ```
   Debit:  Rent Expense     ₹20,000
   Credit: Bank Account     ₹20,000
   ✓ Balanced
   ```
5. ✅ If multiple entries, use calculator to verify totals

#### Error: "Account is required"
**Cause:** Trying to save voucher without selecting account.

**Solutions:**
1. ✅ Ensure every debit/credit line has an account selected
2. ✅ If account doesn't exist, create it first (Masters → Accounts)
3. ✅ Use Quick-Add to create account on-the-fly

#### Problem: Can't find account in dropdown
**Cause:** Account not created or wrong search term.

**Solutions:**
1. ✅ Type more of account name (autocomplete)
2. ✅ Check account exists: Masters → Accounts
3. ✅ Create account if missing
4. ✅ Check spelling/typos
5. ✅ Ensure account is active (not disabled)

#### Error: "Amount must be greater than zero"
**Cause:** Entered zero or negative amount.

**Solutions:**
1. ✅ Enter positive amount in debit/credit fields
2. ✅ For refunds/returns, use appropriate voucher type
3. ✅ Check decimal separator (use . not ,)

---

### 5. Invoice & Sales Issues

#### Error: "Customer is required"
**Cause:** Trying to save invoice without selecting customer.

**Solutions:**
1. ✅ Select customer from dropdown
2. ✅ If customer doesn't exist:
   - Click "Add New Customer" in dropdown
   - Fill minimal details
   - Save and select

#### Problem: GST calculation is wrong
**Cause:** Incorrect GST rate or customer state.

**Solutions:**
1. ✅ Check product GST rate: Masters → Products → Edit product
2. ✅ Verify customer state matches company state for CGST+SGST
3. ✅ Different states = IGST (not CGST+SGST)
4. ✅ Check tax type selection in line item
5. ✅ Example:
   - Your state: Maharashtra
   - Customer state: Maharashtra → CGST 9% + SGST 9%
   - Customer state: Delhi → IGST 18%

#### Error: "Invoice number already exists"
**Cause:** Duplicate invoice number.

**Solutions:**
1. ✅ Check if invoice already created
2. ✅ Use different number or series
3. ✅ Configure auto-numbering: Settings → Numbering Series
4. ✅ Auto-numbering prevents duplicates

#### Problem: Product not showing in line items
**Cause:** Product doesn't exist or inactive.

**Solutions:**
1. ✅ Check Masters → Products
2. ✅ Verify product is Active
3. ✅ Create product if missing
4. ✅ Use Quick-Add in line items dropdown
5. ✅ Refresh page if recently added

#### Problem: Line items fields missing (HSN, Weight, etc.)
**Cause:** Fields hidden in configuration.

**Solutions:**
1. ✅ Go to Settings → Line Items Configuration
2. ✅ Select correct tab (Purchase or Sales)
3. ✅ Enable visibility for needed fields (HSN Code, Weight, etc.)
4. ✅ Click "Save Configuration"
5. ✅ Refresh invoice page

#### Error: "Quantity must be greater than zero"
**Cause:** Zero or negative quantity entered.

**Solutions:**
1. ✅ Enter positive quantity
2. ✅ For returns, use Credit Note (not negative quantity)

---

### 6. Purchase & Supplier Issues

#### Error: "Supplier is required"
**Cause:** Trying to save purchase without supplier.

**Solutions:**
1. ✅ Select supplier from dropdown
2. ✅ If missing, add supplier:
   - Masters → Suppliers → Add Supplier
   - Or Quick-Add from dropdown

#### Problem: TDS calculation incorrect
**Cause:** Wrong TDS rate or base amount.

**Solutions:**
1. ✅ Verify TDS rate in supplier master
2. ✅ TDS calculates on taxable amount (before GST)
3. ✅ Example:
   ```
   Purchase Amount: ₹10,000
   GST @ 18%:       ₹1,800
   Gross:           ₹11,800
   TDS @ 2%:        ₹200 (on ₹10,000, not ₹11,800)
   Net Payable:     ₹11,600
   ```
4. ✅ Check TDS section applicable
5. ✅ Use TDS calculator online to verify

#### Error: "Bill number already exists for this supplier"
**Cause:** Duplicate bill entry.

**Solutions:**
1. ✅ Check if bill already recorded
2. ✅ Search by supplier and bill number
3. ✅ Use different bill number if genuinely new
4. ✅ Edit existing entry if duplicate

---

### 7. Stock & Inventory Issues

#### Problem: Stock quantity is negative
**Cause:** More sales than stock available.

**Solutions:**
1. ✅ Check product transaction history
2. ✅ Verify all purchases recorded
3. ✅ Check for missing purchase entries
4. ✅ Do physical stock count
5. ✅ Make stock adjustment entry if needed

#### Problem: Stock value doesn't match
**Cause:** Valuation method or missed transactions.

**Solutions:**
1. ✅ Verify all purchase invoices entered with correct rates
2. ✅ Check for returns not recorded
3. ✅ Do physical verification
4. ✅ Generate Stock Valuation Report
5. ✅ Reconcile with accounting books

#### Problem: Low stock alert not showing
**Cause:** Reorder level not set or stock above reorder level.

**Solutions:**
1. ✅ Masters → Products → Edit product
2. ✅ Set "Reorder Level" (e.g., 10)
3. ✅ Alert shows when stock < reorder level
4. ✅ Check if alert dismissed accidentally

---

### 8. Reports & Calculations

#### Error: "No data found for selected period"
**Cause:** No transactions in date range or wrong filters.

**Solutions:**
1. ✅ Expand date range
2. ✅ Check from/to dates are correct
3. ✅ Remove filters (division, account group, etc.)
4. ✅ Verify transactions exist in system

#### Problem: Trial Balance not balancing
**Cause:** Unposted vouchers or data corruption.

**Serious Issue - Contact Support!**

**First aid:**
1. ✅ Check all vouchers are saved properly
2. ✅ Run Trial Balance for smaller date ranges
3. ✅ Look for vouchers with error status
4. ✅ Check for partial saves or interrupted transactions
5. ✅ Contact support immediately if debit ≠ credit

#### Problem: P&L shows wrong profit
**Cause:** Wrong account classification or missed entries.

**Solutions:**
1. ✅ Verify all sales recorded under Income accounts
2. ✅ Verify all expenses under Expense accounts
3. ✅ Check account groups: Settings → Chart of Accounts
4. ✅ Generate detailed P&L with drill-down
5. ✅ Cross-verify with bank statements

#### Problem: Outstanding report doesn't match
**Cause:** Payments not linked to invoices.

**Solutions:**
1. ✅ Check if payments recorded with customer reference
2. ✅ Verify receipt vouchers have customer account credited
3. ✅ Check date filters in report
4. ✅ Generate ledger report for customer
5. ✅ Reconcile opening balance

#### Problem: GST report shows different amount than books
**Cause:** Different date ranges or cancelled invoices.

**Solutions:**
1. ✅ Ensure same date range in both
2. ✅ Check if cancelled invoices included/excluded
3. ✅ Credit/debit notes processed?
4. ✅ Round-off differences (₹1-2) are normal
5. ✅ Generate detailed GST report with invoice listing
6. ✅ Cross-verify invoice by invoice

---

### 9. Auto-Numbering Issues

#### Problem: Number not auto-generating
**Cause:** Auto-numbering not configured or series not selected.

**Solutions:**
1. ✅ Settings → Numbering Series
2. ✅ Configure for the module (Invoice, PO, etc.)
3. ✅ Set prefix, starting number
4. ✅ Save configuration
5. ✅ In transaction form, select series from dropdown
6. ✅ Number auto-generates

#### Problem: Getting duplicate numbers
**Cause:** Multiple series or manual numbering enabled.

**Solutions:**
1. ✅ Use auto-numbering consistently
2. ✅ Don't manually change auto-generated numbers
3. ✅ If multiple series needed, configure distinct prefixes:
   - Series A: INV-A-001, INV-A-002
   - Series B: INV-B-001, INV-B-002

#### Problem: Series not showing in dropdown
**Cause:** Series not created for this module.

**Solutions:**
1. ✅ Settings → Numbering Series
2. ✅ Click "Add Series" for the module
3. ✅ Configure and save
4. ✅ Refresh transaction page

---

### 10. Performance Issues

#### Problem: Page loading very slowly
**Cause:** Internet connection, browser issues, or heavy data.

**Solutions:**
1. ✅ Check internet speed (speedtest.net)
2. ✅ Close unused browser tabs
3. ✅ Clear browser cache:
   - Chrome: Ctrl+Shift+Delete
   - Select "Cached images and files"
   - Clear
4. ✅ Use latest browser (Chrome, Firefox, Edge)
5. ✅ Disable browser extensions temporarily
6. ✅ Restart browser
7. ✅ Try incognito/private mode

#### Problem: Dropdown taking time to load
**Cause:** Large master data (many customers/products).

**Solutions:**
1. ✅ Use search/type-ahead instead of scrolling
2. ✅ Type first few letters of name
3. ✅ Wait 1-2 seconds for search results
4. ✅ Archive old/inactive masters
5. ✅ Contact support if >10,000 records

#### Problem: Report generation timing out
**Cause:** Very large date range or data volume.

**Solutions:**
1. ✅ Reduce date range (try monthly instead of yearly)
2. ✅ Apply filters (specific account, division, etc.)
3. ✅ Export to Excel instead of viewing on screen
4. ✅ Generate during off-peak hours
5. ✅ Contact support for optimization

---

### 11. Print & Export Issues

#### Problem: Print button not working
**Cause:** Popup blocked or browser issue.

**Solutions:**
1. ✅ Check if popup blocker is blocking
2. ✅ Allow popups for this site
3. ✅ Try different browser
4. ✅ Clear cache and retry
5. ✅ Try "Download PDF" instead

#### Problem: PDF showing incorrect data
**Cause:** Old cached version.

**Solutions:**
1. ✅ Hard refresh: Ctrl+Shift+R
2. ✅ Clear browser cache
3. ✅ Generate PDF again
4. ✅ Check if data is correct in system first

#### Problem: Excel export not downloading
**Cause:** Browser download settings or popup blocker.

**Solutions:**
1. ✅ Check browser downloads (Ctrl+J in Chrome)
2. ✅ Allow downloads from this site
3. ✅ Disable download managers temporarily
4. ✅ Try different browser
5. ✅ Check if file in Downloads folder

---

### 12. Data Entry Issues

#### Problem: Can't move to next field with Enter
**Cause:** Enter key navigation not enabled.

**Solutions:**
1. ✅ Settings → General → Enable Enter Key Navigation
2. ✅ Toggle on
3. ✅ Save settings
4. ✅ Refresh page

#### Problem: Form not saving
**Cause:** Validation errors or missing required fields.

**Solutions:**
1. ✅ Look for red error messages below fields
2. ✅ Fields marked with * are required
3. ✅ Fill all required fields
4. ✅ Check date formats
5. ✅ Ensure amounts are valid numbers
6. ✅ Check internet connection
7. ✅ Try Ctrl+S to save

#### Error: "This field is required"
**Cause:** Required field left empty.

**Solutions:**
1. ✅ Fill the highlighted field
2. ✅ All fields with * are mandatory
3. ✅ Dropdown fields must have selection
4. ✅ Numeric fields need valid numbers

---

### 13. Search & Filter Issues

#### Problem: Search not finding records
**Cause:** Wrong search term, filters applied, or typo.

**Solutions:**
1. ✅ Check spelling
2. ✅ Try partial search (first few letters)
3. ✅ Remove date filters
4. ✅ Remove status filters (show all, not just active)
5. ✅ Search by different field (code, name, number)
6. ✅ Check if record is in different division

#### Problem: List showing old/deleted items
**Cause:** Showing inactive or all status.

**Solutions:**
1. ✅ Check status filter dropdown
2. ✅ Select "Active" to hide deleted items
3. ✅ Select "All" to see everything
4. ✅ Date filter might be too broad

---

### 14. User Permission Issues

#### Problem: "You don't have permission to perform this action"
**Cause:** User role doesn't have required permission.

**Solutions:**
1. ✅ Contact admin/manager
2. ✅ Request permission for:
   - View (to see data)
   - Create (to add new)
   - Edit (to modify)
   - Delete (to remove)
   - Print/Export
3. ✅ Admin: Settings → Users → Edit user → Grant permissions

#### Problem: Can see module but can't create
**Cause:** View permission granted but not Create permission.

**Solutions:**
1. ✅ Admin needs to grant "Create" permission
2. ✅ Settings → Users → User → Module permissions → Enable "Create"

---

### 15. Backup & Data Issues

#### Error: "Backup failed"
**Cause:** Large database, timeout, or connectivity issue.

**Solutions:**
1. ✅ Check internet connection
2. ✅ Retry after some time
3. ✅ Contact support if fails repeatedly
4. ✅ Admin may need to trigger server-side backup

#### Problem: Can't restore backup
**Cause:** Corrupt file or wrong file format.

**Solutions:**
1. ✅ Verify backup file is not corrupted
2. ✅ File should be .sql or .backup format
3. ✅ Try downloading fresh backup
4. ✅ Contact support for assistance
5. ✅ **Warning:** Restore overwrites current data!

---

## Browser Compatibility

### Recommended Browsers:
✅ **Google Chrome** (latest) - Recommended
✅ **Mozilla Firefox** (latest) - Recommended
✅ **Microsoft Edge** (latest) - Recommended
✅ **Safari** (latest) - Supported

❌ **Internet Explorer** - Not supported

### Browser Settings:
1. ✅ Enable JavaScript
2. ✅ Enable Cookies
3. ✅ Allow Popups for this site
4. ✅ Enable Local Storage
5. ✅ Latest browser version

---

## Emergency Procedures

### Critical: System Not Responding
1. ✅ Wait 30 seconds (may be processing)
2. ✅ Check internet connection
3. ✅ Hard refresh: Ctrl+Shift+R
4. ✅ Close and reopen browser
5. ✅ Restart computer
6. ✅ Try different device
7. ✅ Contact support immediately

### Critical: Data Appears Lost
1. ✅ **DON'T PANIC!** Data is on server, not your device
2. ✅ Refresh page
3. ✅ Check date filters
4. ✅ Check division selection
5. ✅ Check status filters
6. ✅ Contact support - they can recover
7. ✅ DON'T attempt restore unless absolutely sure

### Critical: Wrong Entry Posted
1. ✅ **DON'T DELETE** unless absolutely sure
2. ✅ If just saved, can edit immediately
3. ✅ If finalized:
   - Option 1: Create reverse entry (recommended)
   - Option 2: Request admin to unlock and edit
   - Option 3: Adjustment entry in current period
4. ✅ Document the correction
5. ✅ Inform accountant/CA if material

---

## Contact Support

### When to Contact Support:
- Trial Balance not balancing
- Data corruption suspected
- Critical functionality not working
- Need training or guidance
- Feature requests
- Report errors

### Information to Provide:
1. Your username
2. Company/Division name
3. Module and screen where issue occurs
4. Exact error message (screenshot)
5. Steps to reproduce issue
6. Date/time of occurrence
7. Browser and version
8. What you were trying to do

### Support Channels:
- **Email:** support@yourcompany.com
- **Phone:** +91-XXXXXXXXXX (Mon-Sat, 10 AM - 6 PM)
- **In-App:** Click "Help" → "Contact Support"

---

## Preventive Measures

### To Avoid Issues:
1. ✅ **Regular backups** - Daily or weekly
2. ✅ **Test entries** - Use test company for practice
3. ✅ **User training** - Train all users properly
4. ✅ **Documentation** - Keep this guide handy
5. ✅ **Double-check** - Verify before saving
6. ✅ **Reconcile regularly** - Monthly bank reconciliation
7. ✅ **Update browser** - Keep browser updated
8. ✅ **Stable internet** - Use reliable connection
9. ✅ **Access control** - Grant appropriate permissions
10. ✅ **Audit trail** - Review activity logs periodically

---

## Still Stuck?

If you've tried the solutions above and still facing issues:
1. Document the problem in detail
2. Take screenshots of errors
3. Note down steps to reproduce
4. Contact support immediately
5. Meanwhile, use backup workflow (manual register)

**Remember:** The support team is here to help. Don't hesitate to reach out!
