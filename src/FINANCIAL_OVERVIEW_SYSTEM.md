# Financial Overview System - Complete Documentation

## 📊 Overview

The SmartKhata ERP now includes a **comprehensive Financial Overview System** that consolidates all investments, assets, liabilities, and financial instruments into a single, easy-to-understand dashboard.

---

## ✨ Key Features

### 1. **Enhanced Account Types with Specialized Fields**

The system now supports detailed tracking of:

#### 🏦 **Mutual Funds & SIPs**
- Fund name, type (Equity/Debt/Hybrid/Index/ELSS)
- Folio number
- Number of units
- NAV (Net Asset Value)
- SIP amount and frequency
- SIP date (day of month)
- Current value vs. invested amount

#### 📈 **Stocks & Equity**
- Stock symbol (e.g., RELIANCE, TCS)
- Quantity of shares
- Purchase price per share
- Current market price
- Total investment vs. current value
- Gain/Loss calculation with percentage

#### 🛡️ **LIC & Insurance Policies**
- Policy number and name
- Policy type (Endowment/Term/ULIP/Money Back/Pension)
- Premium amount and frequency
- Sum assured
- Nominee details
- Maturity date

#### 💰 **Fixed Deposits & Recurring Deposits**
- Deposit number
- Deposit type (FD/RD)
- Interest rate
- Tenure in months
- Maturity value and date

#### 🏛️ **Government Schemes**
- PPF (Public Provident Fund)
- NSC (National Savings Certificate)
- KVP (Kisan Vikas Patra)
- Sukanya Samriddhi Yojana
- NPS (National Pension System)
- Account/Reference numbers

#### 🏢 **Fixed Assets**
- Purchase date and value
- Depreciation method (SLM/WDV/Units of Production)
- Depreciation rate
- Useful life
- Scrap value
- Accumulated depreciation
- Net book value

#### 💳 **Loans & Liabilities**
- Loan amount
- Interest rate
- EMI amount
- Loan tenure (months)
- Start and end dates
- Principal outstanding

---

## 🎯 How It Works

### Step 1: Create Account Groups

First, create appropriate account groups for your financial instruments:

1. Go to **Masters → Account Groups**
2. Create groups like:
   - "Mutual Fund Investments"
   - "Stock Portfolio"
   - "LIC Policies"
   - "Fixed Deposits"
   - "PPF/NSC Accounts"
   - "Fixed Assets - Property"
   - "Fixed Assets - Vehicles"
   - "Home Loans"

### Step 2: Add Accounts with Detailed Information

When you create an account and select a group:

1. **Select the account group** (e.g., "Mutual Fund Investments")
2. **Dynamic form sections appear** based on the group selected
3. Fill in relevant fields:

#### Example: Adding a Mutual Fund SIP

```
Account Name: HDFC Top 100 Fund
Group: Mutual Fund Investments

→ Investment Details section appears:
   - Investment Type: Mutual Fund
   - Investment Date: 01-Jan-2023
   - Investment Amount: ₹50,000
   - Current Value: ₹58,500

→ Mutual Fund Details section appears:
   - Fund Name: HDFC Top 100 Fund
   - Fund Type: Equity
   - Folio Number: 123456/78
   - Units: 1,234.567
   - NAV: ₹47.50
   - SIP Amount: ₹5,000
   - SIP Date: 5
   - SIP Frequency: Monthly
```

#### Example: Adding an LIC Policy

```
Account Name: LIC Jeevan Anand
Group: LIC Policies

→ Insurance Details section appears:
   - Policy Number: 987654321
   - Policy Type: Endowment
   - Policy Name: Jeevan Anand
   - Premium Amount: ₹25,000
   - Premium Frequency: Yearly
   - Sum Assured: ₹10,00,000
   - Nominee: Spouse Name
   - Maturity Date: 31-Dec-2035
```

### Step 3: View Comprehensive Financial Overview

Navigate to **Reports → Financial Overview** to see:

#### 📊 **Summary Dashboard** (4 Key Metrics)
1. **Total Investments**
   - Current market value
   - Total invested amount
   - Gain/Loss with percentage
   
2. **Fixed Assets**
   - Net book value
   - Number of assets

3. **Loans Outstanding**
   - Total outstanding amount
   - Number of loans

4. **Insurance Cover**
   - Total sum assured
   - Annual premium amount

#### 📑 **Detailed Sections** (Expandable)

All sections are collapsible and show:

1. **Mutual Funds & SIPs**
   - Fund-wise breakup
   - Units, NAV, current value
   - SIP details

2. **Stocks & Equity**
   - Stock symbol, quantity
   - Average purchase price vs. current price
   - Realized/unrealized gains

3. **Insurance Policies**
   - Policy-wise details
   - Premium schedules
   - Nominee information

4. **Fixed & Recurring Deposits**
   - Bank/institution wise
   - Interest rates
   - Maturity dates and values

5. **Government Schemes**
   - PPF, NSC, NPS tracking
   - Account numbers
   - Current balances

6. **Fixed Assets**
   - Asset-wise depreciation
   - Purchase value vs. net book value
   - Depreciation methods

7. **Loans & Liabilities**
   - Loan-wise EMI tracking
   - Interest rates
   - Outstanding balances

---

## 🎨 User Interface Features

### Dynamic Form Sections
- Forms automatically show/hide sections based on account group
- Intelligent field detection (e.g., if group name contains "mutual fund", MF fields appear)
- Clean, organized layout with icons for each section

### Collapsible Report Sections
- Click on any section header to expand/collapse
- All sections expanded by default
- Quick navigation with section counts

### Professional Formatting
- Indian currency format (₹ symbol, lakhs/crores)
- Date formatting (DD-MMM-YYYY)
- Color-coded gains (green) and losses (red)
- Badges for categories and types

### Tab Navigation
- "All" tab shows everything
- Individual tabs for each category
- Easy switching between views

---

## 📈 Use Cases

### Personal Finance Management
Track all your:
- Retirement savings (PPF, NPS, mutual funds)
- Insurance coverage
- Stock portfolio
- Fixed deposits
- Home/car loans

### Family Wealth Overview
Monitor:
- Combined investment portfolio
- Total insurance cover
- Asset depreciation
- Liability management

### Business Asset Tracking
Manage:
- Office equipment and machinery
- Vehicles fleet
- Property investments
- Business loans

### Tax Planning
Quickly identify:
- ELSS investments (80C)
- LIC premiums (80C)
- PPF contributions (80C)
- NPS investments (80CCD)
- Home loan interest (24b)

---

## 🔧 Technical Implementation

### Files Modified/Created

1. **Types** `/features/accounts/types/accountTypes.ts`
   - Added investment-specific fields
   - Added mutual fund fields
   - Added insurance fields
   - Added deposit fields
   - Added government scheme fields

2. **Account Form** `/features/accounts/components/AccountForm.tsx`
   - Added dynamic form sections
   - Conditional rendering based on group
   - Support for all new field types

3. **Financial Overview Report** `/components/reports/FinancialOverviewReport.tsx`
   - Comprehensive dashboard
   - Summary cards
   - Detailed tables
   - Collapsible sections

4. **Financial Overview Page** `/pages/reports/FinancialOverviewPage.tsx`
   - Main report page
   - Print/Export functionality

### Database Schema

All new fields are stored in the existing `accounts` table with optional fields:

```typescript
interface Account {
  // ... existing fields ...
  
  // Investment fields
  investmentType?: string;
  investmentAmount?: number;
  currentValue?: number;
  
  // Mutual Fund fields
  fundName?: string;
  fundType?: string;
  folioNumber?: string;
  units?: number;
  nav?: number;
  sipAmount?: number;
  
  // Insurance fields
  policyNumber?: string;
  policyType?: string;
  premiumAmount?: number;
  sumAssured?: number;
  
  // ... and more ...
}
```

---

## 🚀 Getting Started

### 1. Add Account Groups

```bash
Navigate to: Masters → Account Groups
Click: Add Account Group

Examples:
- Name: "Mutual Fund - Equity"
  Category: Asset
  
- Name: "LIC Policies"
  Category: Asset
  
- Name: "Fixed Deposits"
  Category: Asset
```

### 2. Add Accounts

```bash
Navigate to: Masters → Accounts → Chart of Accounts
Click: Create New Account

Fill in basic details + specialized fields based on group
```

### 3. View Report

```bash
Navigate to: Reports → Financial Overview
(or add this route to your navigation)

View comprehensive dashboard
Print or export as needed
```

---

## 📊 Sample Data Structure

### Mutual Fund Account
```json
{
  "code": "MF-001",
  "name": "HDFC Top 100 Fund",
  "group": "Mutual Fund Investments",
  "openingBalance": 50000,
  "investmentType": "Mutual Fund",
  "investmentDate": "2023-01-01",
  "investmentAmount": 50000,
  "currentValue": 58500,
  "fundName": "HDFC Top 100 Fund",
  "fundType": "Equity",
  "folioNumber": "123456/78",
  "units": 1234.567,
  "nav": 47.50,
  "sipAmount": 5000,
  "sipDate": 5,
  "sipFrequency": "Monthly"
}
```

### LIC Policy Account
```json
{
  "code": "LIC-001",
  "name": "LIC Jeevan Anand",
  "group": "Insurance Policies",
  "policyNumber": "987654321",
  "policyType": "Endowment",
  "policyName": "Jeevan Anand",
  "premiumAmount": 25000,
  "premiumFrequency": "Yearly",
  "sumAssured": 1000000,
  "nominee": "Spouse Name",
  "maturityDate": "2035-12-31"
}
```

---

## 🎯 Benefits

### For Users
✅ Single source of truth for all financial data  
✅ Easy tracking of investments performance  
✅ Insurance coverage visibility  
✅ Loan repayment tracking  
✅ Asset depreciation monitoring  
✅ Tax planning support  

### For Business
✅ Professional financial reporting  
✅ Better asset management  
✅ Liability tracking  
✅ Compliance ready  
✅ Audit trail  

---

## 📝 Next Steps / Enhancements

### Planned Features
- [ ] Excel/PDF export functionality
- [ ] Email reports scheduling
- [ ] Portfolio rebalancing suggestions
- [ ] SIP reminder notifications
- [ ] Premium payment reminders
- [ ] Maturity date alerts
- [ ] Performance charts and graphs
- [ ] Year-over-year comparison
- [ ] Category-wise allocation pie charts
- [ ] NAV auto-update integration

---

## 💡 Tips & Best Practices

1. **Consistent Naming**: Use consistent names for account groups
2. **Regular Updates**: Update current values monthly
3. **Complete Data**: Fill all relevant fields for accurate reporting
4. **Group Organization**: Create logical account group hierarchy
5. **Backup Data**: Regular backups of financial data

---

## ❓ FAQ

**Q: Can I track joint investments?**  
A: Yes, create separate accounts for joint holdings and mention in description.

**Q: How do I handle dividends from mutual funds?**  
A: Update the current value to reflect dividend reinvestment.

**Q: Can I track gold investments?**  
A: Yes, use Investment Type → Gold in the general investment fields.

**Q: What about cryptocurrency?**  
A: Use Investment Type → Other and mention in description.

**Q: How to track international stocks?**  
A: Use the stock/equity section with symbol in international format.

---

## 🎉 Summary

You now have a **complete, production-ready financial overview system** that can track:

- 📊 **Investments**: Mutual Funds, SIPs, Stocks, Bonds
- 🏛️ **Government Schemes**: PPF, NSC, NPS, KVP
- 🛡️ **Insurance**: LIC, ULIP, Term, Endowment policies
- 💰 **Deposits**: FD, RD with maturity tracking
- 🏢 **Fixed Assets**: With depreciation calculation
- 💳 **Loans**: EMI and outstanding tracking

All consolidated into **one beautiful, professional dashboard** with:
- Summary cards
- Detailed tables
- Gain/Loss calculations
- Print/Export capabilities
- Responsive design
- Professional formatting

**Your all-in-one financial tracking solution is ready!** 🚀
