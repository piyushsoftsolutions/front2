# TDS/GST Master Integration - Quick Start Guide

## ✅ What's Working Now

### 1. Master Data Management
You can now create and manage TDS and GST masters:

**TDS Masters:**
- Navigate to: **Masters → TDS**
- Create new TDS sections with rates and thresholds
- Example: "Section 194C - 1%", "Section 194J - 10%"

**GST Masters:**
- Navigate to: **Masters → GST**
- Create GST configurations with CGST, SGST, IGST rates
- Example: "GST 18% (CGST: 9%, SGST: 9%)", "GST 28%"

### 2. Voucher Integration

#### Option A: TDS/GST Vouchers
1. Navigate to: **Vouchers → New Voucher**
2. Select voucher type: **"TDS & GST Voucher"**
3. You'll see additional columns in the line items table:
   - **TDS Master** (dropdown to select TDS section)
   - **TDS Amount** (auto-calculated)
   - **GST Master** (dropdown to select GST configuration)
   - **GST Amount** (auto-calculated)

#### Option B: Payment Vouchers
1. Navigate to: **Vouchers → New Payment Voucher**
2. Fill in basic payment details
3. Toggle the **"Enable TDS/GST"** switch
4. Additional fields appear for each line item:
   - Select TDS Master → Amount calculates automatically
   - Select GST Master → Amount calculates automatically

## 🎯 How Auto-Calculation Works

### Example Scenario:
```
Payment Amount: ₹10,000
Selected TDS: Section 194C (1%)
Selected GST: GST 18%

Automatic Calculations:
- TDS Amount: ₹100 (10,000 × 1%)
- GST Amount: ₹1,800 (10,000 × 18%)
```

### Real-time Updates:
- Change the payment amount → TDS/GST amounts update automatically
- Change the TDS master → New rate applies instantly
- Change the GST master → New rate applies instantly

## 📋 Step-by-Step: Creating a Payment with TDS

### Step 1: Create TDS Master (One-time setup)
1. Go to **Masters → TDS**
2. Click **"+ New TDS"**
3. Fill in:
   - Section: "194C"
   - Description: "Contractors"
   - Rate: 1
   - Threshold: 30000
4. Click **"Save"**

### Step 2: Create Payment Voucher
1. Go to **Vouchers → New Payment Voucher**
2. Fill in voucher details:
   - Voucher Number: Auto-generated
   - Payment Date: Select date
   - Payment Mode: Cash/Cheque/Online
3. Enter payment line:
   - Payee Name: "ABC Contractors"
   - Amount: 50000
4. Toggle **"Enable TDS/GST"** switch
5. Select TDS Master: "Section 194C (1%)"
6. **TDS Amount auto-fills: ₹500**
7. Click **"Save Voucher"**

## 🔍 Verification

### Check the calculations:
```
Payment to Contractor: ₹50,000
TDS @ 1%: ₹500
Net Payment: ₹49,500
```

The system automatically:
- Stores the link to TDS master
- Saves the rate used (for audit)
- Calculates the exact amount
- Prevents manual calculation errors

## 🎨 UI Features

### Visual Indicators:
- **Read-only fields** (gray background) = Auto-calculated amounts
- **Toggle switch** = Enable/disable TDS/GST functionality
- **Autocomplete dropdowns** = Search and select masters easily
- **Add/Remove buttons** = Manage multiple line items

### Responsive Design:
- Desktop: All fields visible in grid layout
- Mobile: Fields stack vertically for easy viewing
- Tablet: Optimized 2-column layout

## 🔧 Technical Details

### APIs Used:
- `useGetTDSOptionsQuery()` - Fetches active TDS masters
- `useGetGSTOptionsQuery()` - Fetches active GST masters

### Calculation Formula:
```typescript
TDS Amount = (Base Amount × TDS Rate) / 100
GST Amount = (Base Amount × GST Rate) / 100
```

### Auto-recalculation Triggers:
- Amount field changes
- TDS master selection changes
- GST master selection changes

## ⚠️ Important Notes

### Before Using:
1. **Create master data first** - Add TDS and GST masters before creating vouchers
2. **Activate masters** - Ensure masters are marked as "Active"
3. **Verify rates** - Double-check rates match compliance requirements

### Best Practices:
- Use descriptive names for masters (e.g., "Section 194C - Contractors")
- Set threshold amounts for TDS compliance
- Regularly update rates when tax laws change
- Review calculated amounts before saving

## 📊 Benefits Summary

| Feature | Before | After |
|---------|--------|-------|
| **Rate Entry** | Manual entry every time | Select from dropdown |
| **Calculation** | Manual calculation | Automatic |
| **Accuracy** | Error-prone | Error-free |
| **Consistency** | Rates may vary | Consistent across system |
| **Maintenance** | Update each voucher | Update master once |
| **Audit Trail** | No link to source | Linked to master record |

## 🚀 Next Steps

1. **Create Masters**: Add your TDS sections and GST configurations
2. **Test Voucher**: Create a test voucher with TDS/GST
3. **Verify Calculation**: Check that amounts calculate correctly
4. **Train Users**: Show team how to use new features
5. **Go Live**: Start using for actual transactions

## 💡 Tips & Tricks

### Tip 1: Batch Master Creation
Create common TDS sections upfront:
- 194C (Contractors) - 1%
- 194J (Professional Services) - 10%
- 194H (Commission) - 5%
- 194I (Rent) - 10%

### Tip 2: GST Configurations
Set up standard GST rates:
- GST 5% (CGST: 2.5%, SGST: 2.5%)
- GST 12% (CGST: 6%, SGST: 6%)
- GST 18% (CGST: 9%, SGST: 9%)
- GST 28% (CGST: 14%, SGST: 14%)

### Tip 3: Quick Selection
Use keyboard shortcuts:
- Tab to navigate fields
- Type to search in dropdowns
- Enter to select

## ❓ FAQ

**Q: Can I change the rate after selecting a master?**
A: No, rates are auto-filled from masters and read-only to ensure consistency.

**Q: What if I need a different rate for one transaction?**
A: Create a new TDS/GST master with the specific rate needed.

**Q: Will amounts recalculate if I change the base amount?**
A: Yes! The system automatically recalculates when you change the amount.

**Q: Can I use TDS and GST together on the same line?**
A: Yes, you can select both TDS and GST masters on the same line item.

**Q: What happens to old vouchers if I update a master rate?**
A: Old vouchers retain their original rates (stored in the voucher). Only new vouchers use the updated rate.

## 📞 Support

For questions or issues:
1. Check the full documentation: `TDS_GST_MASTER_INTEGRATION_GUIDE.md`
2. Review example scenarios above
3. Test in a development environment first

---

**Last Updated:** November 7, 2024
**Version:** 1.0.0
**Status:** ✅ Fully Implemented and Working
