# Mobile App Design Guide

## Overview

The ERP Mobile App provides a touch-optimized, mobile-first interface for accessing key ERP functionality on smartphones and tablets. The design maintains the traditional Indian aesthetic with saffron, amber, blue, green, and gold accents while optimizing for mobile interaction patterns.

## Architecture

### Component Structure

```
MobileApp.tsx (Main Entry Point)
├── MobileLayout.tsx (Container with Header & Bottom Nav)
│   ├── MobileHeader (Top bar with menu, search, notifications)
│   ├── MobileSidebar (Drawer navigation)
│   └── MobileNavigation (Bottom tab bar)
└── View Components
    ├── MobileDashboard (Home screen with stats & quick actions)
    ├── MobileSales (Invoice management)
    ├── MobilePurchases (Purchase orders & bills)
    ├── MobileVouchers (Payment/Receipt vouchers)
    ├── MobileReports (Business reports)
    ├── MobileMasters (Master data management)
    └── MobileProfile (User profile & settings)
```

## Design Features

### 1. **Mobile Layout**
- **Bottom Navigation**: 5-tab navigation for primary sections
- **Sticky Header**: Company logo, search, notifications
- **Drawer Menu**: Slide-out sidebar for secondary navigation
- **Floating Action Button (FAB)**: Quick create actions

### 2. **Color Scheme**
Maintains desktop ERP theme:
- **Primary**: Orange 600 → Amber 600 gradient (`from-orange-600 via-amber-600 to-orange-700`)
- **Background**: Warm gradient (`from-orange-50 via-amber-50 to-yellow-50`)
- **Accents**: Green (success), Blue (info), Red (danger), Purple (special)
- **Cards**: White with orange-200 borders

### 3. **Touch-Optimized UI**
- **Minimum Touch Target**: 44x44px (following iOS/Android guidelines)
- **Card-Based Lists**: Swipeable cards instead of table rows
- **Large Buttons**: 48-56px height for easy tapping
- **Bottom Sheet Modals**: Filters and forms slide up from bottom
- **Pull-to-Refresh**: Native mobile interaction (ready to implement)

### 4. **Navigation Structure**

#### Bottom Navigation (Primary)
1. **Home** (Dashboard) - Overview, stats, quick actions
2. **Sales** - Invoices, sales orders, customers
3. **Purchase** - Purchase orders, bills, suppliers
4. **Vouchers** - Payments, receipts, journal entries
5. **Reports** - Financial and business reports

#### Drawer Navigation (Secondary)
- **Transactions**: Sales, Purchases, Vouchers
- **Masters**: All master data (customers, products, accounts, etc.)
- **Reports**: Detailed reporting section
- **Settings**: App preferences, profile, logout

## Screen Descriptions

### 1. Mobile Dashboard (`MobileDashboard.tsx`)

**Purpose**: Central hub for overview and quick actions

**Components**:
- **Welcome Banner**: Personalized greeting with date
- **Stats Grid**: 4 key metrics (Today's Sales, Purchases, Outstanding, Expenses)
- **Quick Actions**: 4 circular buttons (New Invoice, Purchase, Payment, Receipt)
- **Alerts Section**: Priority notifications (high/medium/low)
- **Recent Activity**: Last 4 transactions with status badges
- **FAB**: Floating action button for quick new invoice

**Interactions**:
- Tap stats to drill into details
- Quick actions navigate to respective forms
- Swipe alerts to dismiss
- Tap activity items to view details

### 2. Mobile Sales (`MobileSales.tsx`)

**Purpose**: Manage sales invoices on the go

**Components**:
- **Header Stats**: Total count and value
- **Search Bar**: Real-time invoice search
- **Filter Sheet**: Slide-up filter panel
- **Status Tabs**: All, Paid, Pending, Overdue, Draft
- **Invoice Cards**: Swipeable cards with:
  - Invoice number and status badge
  - Customer name
  - Date and due date
  - Item count and amount
  - Three-dot menu (Edit, Print, Download, Delete)

**Interactions**:
- Pull down to refresh
- Search by invoice number or customer
- Tap filter for advanced filtering
- Swipe cards left for quick actions
- Tap card to view full details
- FAB to create new invoice

### 3. Mobile Purchases (`MobilePurchases.tsx`)

**Purpose**: Track purchase orders and supplier bills

**Components**:
- **Quick Stats**: Total Purchases, Pending Orders, This Month
- **Search & Filter**: Find specific purchases
- **Status Tabs**: All, Received, Pending, Partial
- **Purchase Cards**: Similar to sales with supplier info
- **Payment Status Badges**: Visual payment tracking

**Interactions**:
- Same interaction patterns as sales
- Color coding: Blue theme (vs green for sales)

### 4. Mobile Vouchers (`MobileVouchers.tsx`)

**Purpose**: Record and track cash/bank transactions

**Components**:
- **Cash Summary**: Payments, Receipts, Net Cash
- **Voucher Type Tabs**: All, Payment, Receipt, Journal, Contra
- **Voucher Cards**: Icon-based cards showing:
  - Voucher type icon (color-coded)
  - Transaction party
  - Date and payment mode
  - Amount with +/- indicator

**Color Coding**:
- **Payment**: Red (outgoing)
- **Receipt**: Green (incoming)
- **Journal**: Blue (adjustment)
- **Contra**: Purple (bank transfer)

### 5. Mobile Reports (`MobileReports.tsx`)

**Purpose**: Access business insights and reports

**Components**:
- **Quick Insights**: 3 key metrics at top
- **Report Categories**: Expandable sections
  - Financial Reports (P&L, Balance Sheet, Cash Flow, Trial Balance)
  - Sales Reports (Summary, Outstanding, Register, Ageing)
  - Purchase Reports (Summary, Outstanding, Register)
  - Inventory Reports (Stock Summary, Movement, Reorder)
- **Custom Reports**: Button to create custom reports
- **Export Options**: PDF/Excel export buttons

**Interactions**:
- Tap report to view
- Swipe for quick export
- Date range selection for reports

### 6. Mobile Masters (`MobileMasters.tsx`)

**Purpose**: Manage master data entries

**Components**:
- **Search Bar**: Global master search
- **Master Groups**: Organized by category
  - Parties (Customers, Suppliers, Brokers, Salespersons)
  - Inventory (Products, Categories, Groups)
  - Accounts (Ledgers, Groups)
  - Logistics (Transporters, Trucks)
  - Tax & Compliance (GST, TDS)
  - Organization (Companies, Divisions, Projects, Users)
- **Entry Count Badges**: Shows number of entries per master
- **Quick Add Section**: Shortcuts for common masters

**Interactions**:
- Tap master type to view list
- Search across all masters
- Quick add buttons for frequent entries

### 7. Mobile Profile (`MobileProfile.tsx`)

**Purpose**: User profile and app settings

**Components**:
- **Profile Card**: Avatar, name, email, role, company info
- **Account Settings**: Profile, Password, Switch Division
- **Preferences**: Notifications toggle, Dark mode toggle, Language
- **Support**: Help, Documentation, Download Reports
- **App Info**: Version and copyright
- **Logout Button**: Red-themed logout action

**Interactions**:
- Toggle switches for instant preference changes
- Tap items to navigate to detail screens
- Avatar tap to change profile picture

## Mobile-Specific Features

### 1. **Responsive Touch Interactions**
```tsx
// Minimum touch target size
className="h-12 w-12" // 48x48px minimum

// Hover states for touch feedback
className="hover:bg-orange-50 active:bg-orange-100"

// Touch-friendly padding
className="p-4" // 16px minimum
```

### 2. **Bottom Sheets for Forms**
Using Shadcn Sheet component for mobile-optimized modals:
```tsx
<Sheet>
  <SheetContent side="bottom" className="rounded-t-2xl">
    {/* Form content */}
  </SheetContent>
</Sheet>
```

### 3. **Swipeable Cards**
Ready for implementation with libraries like `react-swipeable`:
- Swipe left: Delete/Archive
- Swipe right: Edit/Quick action
- Pull down: Refresh list

### 4. **Offline Support** (Future Enhancement)
- Local storage caching
- Sync indicator
- Offline mode badge
- Queue pending actions

### 5. **Performance Optimizations**
- Virtual scrolling for long lists
- Lazy loading images
- Debounced search
- Pagination (30 items per page)

## Implementation Guidelines

### Accessing Mobile View

**Toggle Button**: A floating button in the top-right corner allows switching between Desktop and Mobile views.

```tsx
// In App.tsx
const [isMobileView, setIsMobileView] = useState(false);

// Toggle between views
<Button onClick={() => setIsMobileView(!isMobileView)}>
  {isMobileView ? 'Desktop View' : 'Mobile View'}
</Button>
```

### Mobile Viewport
The mobile app is constrained to 448px (max-w-md) with a device frame simulation:
```tsx
<div className="max-w-md mx-auto h-screen overflow-hidden border-x border-gray-300 shadow-2xl">
  <MobileApp />
</div>
```

### Typography
Uses same type scale as desktop but with mobile-optimized line heights:
- **Headings**: text-xl (20px) for H1, text-lg (18px) for H2
- **Body**: text-sm (14px) for body text
- **Captions**: text-xs (12px) for labels

### Spacing System
Mobile spacing is slightly more compact:
- **Cards**: p-4 (16px padding)
- **Lists**: gap-3 (12px between items)
- **Sections**: gap-4 (16px between sections)

## Navigation Flow Examples

### Creating a New Invoice
1. Tap **Sales** in bottom navigation
2. Tap **FAB** (+ button) in bottom-right
3. Invoice form opens in bottom sheet
4. Fill details with autocomplete
5. Tap **Save** → Returns to list with success toast

### Viewing Outstanding Reports
1. Tap **Reports** in bottom navigation
2. Scroll to **Sales Reports** section
3. Tap **Customer Outstanding**
4. Report displays with filters at top
5. Tap **Export** → Choose PDF/Excel
6. Download initiated with progress indicator

### Making a Payment
1. Tap **Vouchers** in bottom navigation
2. Tap **FAB** → Choose **Payment**
3. Payment form with:
   - Party autocomplete
   - Amount field (large, numeric keyboard)
   - Payment mode selector
   - Bill reference (if paying against invoice)
4. Tap **Save**
5. Returns to voucher list with new entry at top

## Customization Options

### Theme Customization
Modify colors in component files:
```tsx
// Primary gradient
className="bg-gradient-to-r from-orange-600 to-amber-600"

// Change to blue theme
className="bg-gradient-to-r from-blue-600 to-blue-700"
```

### Bottom Navigation Customization
Edit `MobileNavigation.tsx`:
```tsx
const navItems = [
  { id: 'dashboard', icon: Home, label: 'Home' },
  // Add/remove items as needed
];
```

### FAB Actions
Customize FAB behavior per screen:
```tsx
<Button onClick={() => onNavigate('sales')}>
  <Plus className="h-6 w-6" />
</Button>
```

## Future Enhancements

### Phase 1: Core Features
- ✅ Bottom navigation
- ✅ Dashboard with stats
- ✅ Invoice/Purchase lists
- ✅ Voucher management
- ✅ Reports overview
- ✅ Masters directory
- ✅ Profile & settings

### Phase 2: Advanced Features
- [ ] Pull-to-refresh
- [ ] Swipe gestures on cards
- [ ] Bottom sheet forms
- [ ] Camera integration (bill scanning)
- [ ] Barcode/QR scanner
- [ ] Offline mode with sync
- [ ] Push notifications

### Phase 3: Native Features
- [ ] Biometric authentication
- [ ] GPS location tagging
- [ ] Voice input for entries
- [ ] Dark mode implementation
- [ ] Multi-language support
- [ ] Accessibility features

### Phase 4: Progressive Web App
- [ ] Install to home screen
- [ ] Service worker for offline
- [ ] Background sync
- [ ] Push notifications
- [ ] Share sheet integration

## Testing Checklist

### Viewport Testing
- [ ] iPhone SE (375px)
- [ ] iPhone 12/13/14 (390px)
- [ ] iPhone 14 Pro Max (430px)
- [ ] Android phones (360-400px)
- [ ] Tablets (768px+)

### Touch Interaction Testing
- [ ] All buttons 44x44px minimum
- [ ] No hover-only interactions
- [ ] Swipe gestures work smoothly
- [ ] Pull-to-refresh responsive
- [ ] Form inputs show correct keyboard

### Performance Testing
- [ ] Lists scroll smoothly (60fps)
- [ ] Search is debounced (300ms)
- [ ] Images lazy load
- [ ] No layout shifts
- [ ] Bundle size optimized

### Accessibility Testing
- [ ] Screen reader compatible
- [ ] Sufficient color contrast
- [ ] Focus indicators visible
- [ ] Touch targets adequate size
- [ ] Error messages clear

## Troubleshooting

### Issue: Navigation not working
**Solution**: Ensure `currentView` state is passed correctly to all components

### Issue: Cards not responsive
**Solution**: Check parent container has proper width constraints

### Issue: Bottom nav overlapping content
**Solution**: Add `pb-20` to main content container

### Issue: FAB positioning incorrect
**Solution**: Ensure `fixed bottom-20 right-4` classes are applied

### Issue: Search not filtering
**Solution**: Verify filter logic in component's filter function

## Conclusion

The Mobile App design provides a complete, touch-optimized interface for the ERP system while maintaining the traditional Indian aesthetic. All core functionality is accessible through intuitive mobile patterns like bottom navigation, card-based lists, and floating action buttons.

The modular architecture allows easy extension and customization while the consistent design language ensures a cohesive user experience across all mobile screens.
