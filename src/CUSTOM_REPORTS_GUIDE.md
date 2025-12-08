# Custom Reports Builder Guide

## Overview

The Custom Reports Builder is a powerful feature that allows users to create, save, and execute custom reports by selecting fields, adding filters, and defining sorting rules from across the entire ERP system.

## Key Features

### 1. **Report Template Management**
- Create unlimited custom report templates
- Save templates for reuse
- Clone existing templates
- Share templates with other users (public/private)
- Organize templates by category and tags
- Search and filter templates

### 2. **Data Sources**
Select from 30+ data sources including:
- Sales Invoices
- Purchase Bills
- Customers & Suppliers
- Products
- Vouchers (Payment, Receipt, Journal, Contra)
- Sales Orders & Purchase Orders
- Returns (Sales & Purchase)
- Material Receipt & Outward Challan
- Vehicle In & QC Inspection
- Production
- Petty Cash
- Bank Reconciliation
- Projects
- Master data (Accounts, Groups, Categories, etc.)

### 3. **Field Selection**
- Choose from all available fields in the selected data source
- Add custom column aliases
- Apply aggregations (Sum, Count, Average, Min, Max, Distinct Count)
- Show/hide columns
- Reorder fields

### 4. **Filtering & Conditions**
Build complex filters with:
- Multiple condition operators:
  - String: Equals, Contains, Starts With, Ends With
  - Number: Greater Than, Less Than, Between, Equals
  - Date: Before, After, Between, On
  - Boolean: Is True/False
  - Enum: In, Not In
- Logical operators (AND/OR)
- Multiple conditions combined
- Empty/Not Empty checks

### 5. **Sorting**
- Sort by multiple fields
- Ascending or Descending order
- Priority-based sorting (top to bottom)

### 6. **Report Execution**
- Run reports instantly
- View results in interactive table
- Real-time execution time display
- Row count and pagination

### 7. **Export Options**
- CSV format
- Excel format
- PDF format
- Print functionality
- Custom file naming

## How to Use

### Creating a New Report Template

1. **Navigate to Custom Reports**
   - Click "Custom Reports" in the sidebar
   - Or use Ctrl+K and search for "Custom Reports"

2. **Click "Create New Template"**
   - Enter report name (required)
   - Add description (optional)
   - Set category (optional)
   - Choose visibility (Public/Private)

3. **Select Data Source**
   - Choose from dropdown list of 30+ sources
   - This determines which fields are available

4. **Add Fields**
   - Click "Add Field" button
   - Select field from list
   - Optionally add custom column name
   - For numeric fields, optionally add aggregation
   - Fields can be hidden without removing them

5. **Add Filters (Optional)**
   - Click "Add Condition"
   - Select field to filter on
   - Choose operator (equals, contains, greater than, etc.)
   - Enter value(s)
   - Add more conditions with AND/OR logic

6. **Add Sorting (Optional)**
   - Click "Add Sort"
   - Select field to sort by
   - Choose direction (Ascending/Descending)
   - Use arrow buttons to change priority

7. **Save Template**
   - Click "Save Template"
   - Template is now available in your templates list

### Running a Report

**Method 1: From Template Manager**
- Click the "Play" icon next to any template
- Report executes immediately
- View results in the report viewer

**Method 2: From Report Builder**
- Click "Run Report" button while building
- Preview results without saving template

### Managing Templates

- **Edit**: Click pencil icon to modify template
- **Clone**: Click copy icon to duplicate
- **Delete**: Click trash icon to remove
- **Search**: Use search bar to find templates by name, category, or tags

## Example Reports

### 1. Monthly Sales by Customer
```
Data Source: Sales Invoices
Fields:
  - Customer Name
  - Total Amount (Sum aggregation)
  - Invoice Count (Count aggregation)
Filters:
  - Status = Paid
  - Date >= First day of month
Sort:
  - Total Amount (Descending)
```

### 2. Low Stock Items
```
Data Source: Products
Fields:
  - Product Code
  - Product Name
  - Stock Quantity
  - Reorder Level
Filters:
  - Stock Quantity <= Reorder Level
  - Is Active = Yes
Sort:
  - Stock Quantity (Ascending)
```

### 3. Outstanding Purchases
```
Data Source: Purchase Bills
Fields:
  - Supplier Name
  - Bill Number
  - Bill Date
  - Net Amount
  - Payment Status
Filters:
  - Payment Status != Paid
  - Due Date < Today
Sort:
  - Due Date (Ascending)
```

### 4. Product-wise Sales Analysis
```
Data Source: Sales Invoices
Fields:
  - Product Name
  - Quantity Sold (Sum)
  - Total Sales (Sum)
  - Average Price (Average)
Filters:
  - Date Between (Select range)
Group By:
  - Product Name
Sort:
  - Total Sales (Descending)
```

## Tips & Best Practices

1. **Use Clear Names**: Give templates descriptive names that explain their purpose
2. **Add Descriptions**: Help others understand what the report shows
3. **Use Categories**: Organize templates by category (Sales, Purchase, Inventory, etc.)
4. **Tag Your Reports**: Add relevant tags for easier searching
5. **Test Filters**: Run reports with different filter values to ensure accuracy
6. **Limit Results**: Use row limit for large datasets to improve performance
7. **Save Frequently Used Reports**: Create templates for reports you run regularly
8. **Share Useful Reports**: Make helpful reports public for team access
9. **Use Aggregations**: Summarize data with Sum, Count, Average for insights
10. **Combine Multiple Filters**: Use AND/OR logic for precise data filtering

## Keyboard Shortcuts

- **Ctrl+K**: Open menu search (then type "custom reports")
- **Ctrl+S**: Save template (when in builder)
- **Ctrl+Enter**: Run report (when in builder)
- **Escape**: Close dialogs

## Field Types Reference

### String Fields
- Customer/Supplier names
- Product names and codes
- Addresses
- Descriptions and remarks

### Number Fields
- Amounts (Total, Net, Tax)
- Quantities
- Rates and prices
- Percentages

### Date Fields
- Invoice dates
- Due dates
- Created/Updated timestamps
- Delivery dates

### Enum Fields
- Status (Draft, Pending, Approved, etc.)
- Payment Status
- Document types

### Boolean Fields
- Active/Inactive flags
- Yes/No toggles
- Enabled/Disabled states

## Advanced Features

### Aggregations
Apply mathematical operations to numeric fields:
- **Sum**: Total of all values
- **Count**: Number of records
- **Average**: Mean value
- **Min**: Smallest value
- **Max**: Largest value
- **Distinct Count**: Count of unique values

### Grouping
When using aggregations, reports automatically group results by non-aggregated fields to show summaries.

### Export Formats
- **CSV**: Simple comma-separated format, opens in Excel
- **Excel**: Full Excel file with formatting
- **PDF**: Print-ready document format
- **Print**: Direct browser printing

## Troubleshooting

**Report not showing expected data?**
- Check your filter conditions
- Verify date ranges
- Ensure correct data source selected

**Slow report execution?**
- Reduce number of rows with filters
- Use row limit setting
- Avoid selecting too many fields

**Can't find a field?**
- Verify correct data source is selected
- Some fields may not be filterable/sortable
- Check field name spelling

## Support

For additional help or feature requests:
- Contact your system administrator
- Refer to the main ERP documentation
- Submit feedback through the Settings page

---

**Last Updated**: November 2024
