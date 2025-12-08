# 🚀 Data Migration Quick Start Guide

## ⚡ Get Started in 5 Minutes!

---

## Step 1: Install Dependencies (2 minutes)

```bash
# Install XLSX library for Excel support
npm install xlsx

# Or with yarn
yarn add xlsx
```

**That's it!** All other dependencies are already in your React project.

---

## Step 2: Add Route to Your App (1 minute)

Open your routes file (e.g., `/routes/AppRoutes.tsx` or `/App.tsx`):

```tsx
import { DataMigrationPage } from './features/data-migration/DataMigrationPage';

// Add this route
<Route path="/data-migration" element={<DataMigrationPage />} />
```

**Full example:**
```tsx
import { Routes, Route } from 'react-router-dom';
import { DataMigrationPage } from './features/data-migration/DataMigrationPage';

export function AppRoutes() {
  return (
    <Routes>
      {/* Your existing routes */}
      <Route path="/" element={<Dashboard />} />
      <Route path="/invoices" element={<InvoicesPage />} />
      
      {/* NEW: Data Migration route */}
      <Route path="/data-migration" element={<DataMigrationPage />} />
    </Routes>
  );
}
```

---

## Step 3: Add Navigation Link (1 minute)

Add a link to your navigation menu:

```tsx
import { ArrowLeftRight } from 'lucide-react';

// In your navigation component
<NavLink to="/data-migration">
  <ArrowLeftRight className="h-5 w-5" />
  Data Migration
</NavLink>
```

**Example for sidebar:**
```tsx
const menuItems = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/invoices', icon: FileText, label: 'Invoices' },
  { path: '/expenses', icon: DollarSign, label: 'Expenses' },
  // NEW: Add this
  { path: '/data-migration', icon: ArrowLeftRight, label: 'Import/Export' },
];
```

---

## Step 4: Test It! (1 minute)

1. **Start your dev server:**
   ```bash
   npm run dev
   ```

2. **Navigate to:** `http://localhost:5173/data-migration`

3. **You should see:**
   - Import/Export tabs
   - Data type cards (Customers, Products, etc.)
   - Template download buttons

---

## 🎯 Quick Usage Examples

### **Example 1: Import Customers**

**Step-by-step:**

1. Click **Templates** tab
2. Find "Customers Template"
3. Click **Excel** to download template
4. Open `customers_import_template.xlsx`
5. Replace sample data with your customers
6. Save the file
7. Click **Import Data** tab
8. Click **Import Customers** button
9. Upload your file
10. Review auto-mapped fields
11. Preview data
12. Click **Import**
13. ✅ Done!

**What happens:**
- All customers are validated
- Errors are highlighted
- Valid records are imported
- You see a success summary

---

### **Example 2: Export Invoices**

**Step-by-step:**

1. Click **Export Data** tab
2. Click **Export Invoices** button
3. Choose format (Excel, CSV, JSON, XML)
4. Set date range (optional)
5. Click **Export**
6. ✅ File downloads automatically!

---

## 📋 Sample Data for Testing

### **Customers Sample (CSV format):**

Save as `test_customers.csv`:
```csv
name,email,phone,gstNumber,city,state
Acme Corporation,acme@example.com,9876543210,27AABCU9603R1ZM,Mumbai,Maharashtra
Tech Solutions,tech@example.com,9988776655,29AABCT1234L1Z5,Bangalore,Karnataka
Global Traders,global@example.com,9123456789,07AABCG9876K1Z2,Delhi,Delhi
```

### **Products Sample (CSV format):**

Save as `test_products.csv`:
```csv
name,code,category,price,taxRate,hsnCode
Laptop Computer,LP001,Electronics,55000,18,8471
Office Chair,CH001,Furniture,8500,18,9401
Wireless Mouse,MS001,Electronics,1200,18,8471
Desk Lamp,DL001,Furniture,2500,18,9405
```

### **Expenses Sample (CSV format):**

Save as `test_expenses.csv`:
```csv
date,category,vendor,description,amount
2024-11-26,Office Supplies,Office Depot,Monthly stationery,5000
2024-11-25,Utilities,BSES,Electricity bill,8500
2024-11-24,Travel,Uber,Client visit,1200
```

---

## 🔧 Troubleshooting

### **Problem: "Cannot find module 'xlsx'"**

**Solution:**
```bash
npm install xlsx
```

Make sure you run this in your project root directory.

---

### **Problem: Import wizard not showing**

**Check:**
1. Route is added correctly
2. No console errors
3. File path is correct: `./features/data-migration/DataMigrationPage`

---

### **Problem: "Invalid file format" error**

**Check:**
- File extension is `.csv`, `.xlsx`, `.xls`, `.json`, or `.xml`
- File is not empty
- CSV has at least header row + 1 data row
- JSON is valid (use jsonlint.com to check)

---

### **Problem: "Required fields not mapped"**

**Solution:**
- In Field Mapping step, ensure all fields with red asterisk (*) are mapped
- Use the dropdown to select source field for each target field

---

### **Problem: Validation errors**

**Common Issues:**

**GST Number:**
- Must be exactly 15 characters
- Format: `27AABCU9603R1ZM`
- First 2 digits: State code
- Next 10 characters: PAN
- 13th character: Entity number
- 14th character: Z (default)
- 15th character: Check digit

**PAN Number:**
- Must be exactly 10 characters
- Format: `AABCU9603R`
- All uppercase

**Email:**
- Must have @ symbol
- Must have domain (e.g., `.com`)
- Format: `user@domain.com`

**Phone:**
- 10-15 digits
- Can include country code: `+91 9876543210`

**Date:**
- Format: `YYYY-MM-DD` (e.g., `2024-11-26`)
- Or: `DD/MM/YYYY` (e.g., `26/11/2024`)

---

## 🎓 Pro Tips

### **Tip 1: Use Templates**
Always start with the provided templates. They have:
- ✅ Correct field names
- ✅ Sample data showing format
- ✅ All required fields
- ✅ Validation hints

### **Tip 2: Test with Small Files First**
- Import 5-10 records first
- Verify they import correctly
- Then import full dataset

### **Tip 3: Keep Backups**
- Export your data regularly
- Keep multiple versions
- Store in cloud (Google Drive, Dropbox)

### **Tip 4: Fix Errors in Batches**
If you have 100 errors:
1. Download error log
2. Fix errors in source file
3. Re-import
4. Repeat until clean

### **Tip 5: Use Excel for Data Cleanup**
Excel has great features:
- Find & Replace
- Data validation
- Remove duplicates
- Sort & filter

---

## 📊 What Each Format is Best For

### **Excel (.xlsx) - Best for:**
- ✅ Manual data entry
- ✅ Visual review
- ✅ Complex formatting
- ✅ Sharing with non-technical users
- ✅ Pivot tables & analysis

### **CSV (.csv) - Best for:**
- ✅ Large datasets (faster)
- ✅ Version control (Git)
- ✅ Cross-platform compatibility
- ✅ Simple data structure
- ✅ Scripting & automation

### **JSON (.json) - Best for:**
- ✅ API integration
- ✅ Nested data (line items)
- ✅ Web applications
- ✅ Modern tech stack
- ✅ Data transformation

### **XML (.xml) - Best for:**
- ✅ Enterprise systems
- ✅ Legacy software
- ✅ Hierarchical data
- ✅ Government systems
- ✅ Standard compliance

---

## 🚀 Advanced Features

### **Batch Import Multiple Entities**

```
1. Import Customers first
2. Then import Products
3. Then import Invoices
4. Invoices will link to customers & products automatically
```

### **Scheduled Exports (Future)**

```typescript
// Coming soon!
scheduleExport({
  entity: 'invoices',
  frequency: 'daily',
  format: 'xlsx',
  destination: 'email@example.com'
});
```

### **Incremental Import**

```
Import Strategy:
- First import: Create all records
- Second import: Update existing, create new
- Check for duplicates by unique field (email, GST, invoice number)
```

---

## 📞 Need Help?

### **Documentation:**
- 📖 Full Guide: `/DATA_MIGRATION_COMPLETE.md`
- 🎯 This Guide: `/DATA_MIGRATION_QUICK_START.md`

### **Code Examples:**
- Check `/features/data-migration/components/` for examples
- Read type definitions in `/features/data-migration/types.ts`

### **Video Tutorials:** (Create these)
- "5 Minute Data Import Tutorial"
- "Migrating from Excel to SmartKhata"
- "Bulk Import Best Practices"

---

## ✅ Checklist: You're Ready When...

- [ ] `npm install xlsx` completed successfully
- [ ] Route added to your app
- [ ] Navigation link added
- [ ] Page loads without errors
- [ ] Can download templates
- [ ] Can upload a test CSV file
- [ ] Field mapping works
- [ ] Preview shows your data
- [ ] Test import succeeds
- [ ] Can export data
- [ ] Downloaded file opens correctly

---

## 🎉 That's It!

You now have a **production-ready data migration system**!

**What you can do:**
✅ Import customers, products, invoices  
✅ Export to Excel, CSV, JSON, XML  
✅ Validate data automatically  
✅ Preview before importing  
✅ Handle errors gracefully  
✅ Download sample templates  

**Time to complete setup:** ~5 minutes  
**Time to first import:** ~2 minutes  
**Time to master:** ~30 minutes  

---

## 🏆 Next Steps

**Immediate:**
1. ✅ Test with sample data
2. ✅ Import your real data
3. ✅ Export and verify

**This Week:**
1. Train your team
2. Create custom templates
3. Set up backup schedule

**This Month:**
1. Integrate with QuickBooks/Tally (if needed)
2. Add custom validations
3. Automate regular exports

---

**Happy Importing! 🚀**

**Questions?** Check the full documentation in `/DATA_MIGRATION_COMPLETE.md`
