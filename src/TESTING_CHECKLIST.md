# ✅ Testing Checklist - Series Authorization Integration

## Quick Start Testing Guide

### Prerequisites
- SmartKhata app running
- Access to Settings and Maker-Checker modules
- Test user account active

---

## TEST SUITE 1: Settings Integration

### Test 1.1: Navigate to Numbering Settings
- [ ] Navigate to Settings
- [ ] Click on "Numbering" tab
- [ ] Verify numbering series table loads
- [ ] Verify series INV-2024, PUR-2024, etc. are visible

**Expected:** Numbering series list displays correctly

---

### Test 1.2: Open Series Edit Dialog
- [ ] Click "Edit" button on INV-2024
- [ ] Verify dialog opens
- [ ] Verify two tabs are visible:
  - [ ] "Series Settings"
  - [ ] "Authorization Rules"

**Expected:** Dialog opens with tab navigation

---

### Test 1.3: Series Settings Tab
- [ ] Click "Series Settings" tab
- [ ] Verify all existing fields are present:
  - [ ] Description
  - [ ] Book/Prefix
  - [ ] Type (Auto/Manual)
  - [ ] Start No, End No, Current No
  - [ ] Restart frequency
  - [ ] Lock Date
  - [ ] Division
  - [ ] Items (With/Without Packing)
  - [ ] Cash/Credit
  - [ ] Active toggle

**Expected:** All original series fields work correctly

---

### Test 1.4: Authorization Rules Tab - Empty State
- [ ] Click "Authorization Rules" tab
- [ ] Verify initial toggles visible:
  - [ ] "Requires Authorization" toggle
  - [ ] Currently OFF
- [ ] Verify no approval levels shown initially

**Expected:** Clean authorization interface loads

---

### Test 1.5: Enable Authorization
- [ ] Click "Authorization Rules" tab
- [ ] Toggle ON "Requires Authorization"
- [ ] Verify additional options appear:
  - [ ] "Automatic Routing" toggle
  - [ ] "Escalation Time (Hours)" input
  - [ ] "Add Level" button

**Expected:** Authorization options become available

---

### Test 1.6: Enable Auto-Routing
- [ ] Enable "Requires Authorization"
- [ ] Toggle ON "Automatic Routing"
- [ ] Set Escalation Hours to 24

**Expected:** Auto-routing enabled, escalation time saved

---

### Test 1.7: Add Approval Level
- [ ] Click "Add Level" button
- [ ] Verify new level card appears
- [ ] Verify default values:
  - [ ] Level badge shows "Level 1"
  - [ ] Level Name input field visible
  - [ ] Approval Type dropdown (Sequential/Parallel/Any-One)
  - [ ] Min/Max Amount fields
  - [ ] Approvers dropdown

**Expected:** New approval level card created

---

### Test 1.8: Configure Level 1
- [ ] Set Level Name: "Junior Checker"
- [ ] Set Approval Type: "Sequential"
- [ ] Set Min Amount: 0
- [ ] Set Max Amount: 50000
- [ ] Add Approver: "Rajesh Kumar"
- [ ] Add Approver: "Priya Sharma"

**Expected:** Level 1 configured successfully

---

### Test 1.9: Add Second Level
- [ ] Click "Add Level" button again
- [ ] Verify "Level 2" appears
- [ ] Verify arrow icon (→) between levels
- [ ] Configure Level 2:
  - [ ] Name: "Senior Manager"
  - [ ] Min Amount: 50000
  - [ ] Max Amount: 999999999
  - [ ] Approver: "Sunita Reddy"

**Expected:** Two-level hierarchy visible with arrow

---

### Test 1.10: Remove Approver
- [ ] Click × button on an approver badge
- [ ] Verify approver removed from level

**Expected:** Approver removed successfully

---

### Test 1.11: Remove Level
- [ ] Click trash icon on a level
- [ ] Verify level removed
- [ ] Verify remaining levels renumbered

**Expected:** Level deletion works correctly

---

### Test 1.12: Save Configuration
- [ ] Configure 2 approval levels
- [ ] Click "Update Series" button
- [ ] Verify success toast appears
- [ ] Close dialog
- [ ] Reopen same series
- [ ] Click "Authorization Rules" tab
- [ ] Verify configuration persisted

**Expected:** Configuration saves and persists

---

### Test 1.13: Summary Card
- [ ] Add 2+ approval levels
- [ ] Scroll to bottom of Authorization Rules tab
- [ ] Verify summary card shows:
  - [ ] Number of approval levels
  - [ ] Auto-routing status
  - [ ] Escalation time
  - [ ] Total approvers count

**Expected:** Summary displays correct statistics

---

## TEST SUITE 2: Maker Entry Enhancement

### Test 2.1: Navigate to Maker Entry
- [ ] Navigate to Maker-Checker → Maker Entry
- [ ] Verify form loads correctly

**Expected:** Maker Entry form displays

---

### Test 2.2: Select Transaction Type
- [ ] Select Transaction Type: "Sales Invoice"
- [ ] Verify "Numbering Series" dropdown appears
- [ ] Verify series filtered to invoice types only

**Expected:** Series dropdown shows relevant series

---

### Test 2.3: Series Dropdown Visual Indicators
- [ ] Open "Numbering Series" dropdown
- [ ] Verify each series shows:
  - [ ] Series code (e.g., INV-2024)
  - [ ] Description
  - [ ] Shield icon (🛡️) for authorization-required series
  - [ ] "Auto-Route" badge for auto-routing series

**Expected:** Visual indicators display correctly

---

### Test 2.4: Select Series with Authorization
- [ ] Select series: "INV-2024"
- [ ] Verify authorization info panel appears below
- [ ] Verify panel shows:
  - [ ] Shield icon
  - [ ] "Authorization Required" text
  - [ ] "Auto-routing enabled" message

**Expected:** Authorization info panel displays

---

### Test 2.5: Select Series without Authorization
- [ ] Select series: "SO-2024" (Sales Order)
- [ ] Verify authorization info panel shows:
  - [ ] Green check icon
  - [ ] "No Authorization Required"
  - [ ] "Transaction will be posted directly"

**Expected:** No-authorization info displays

---

### Test 2.6: Transaction Number Placeholder
- [ ] Select series: "INV-2024"
- [ ] Check Transaction Number input placeholder
- [ ] Verify it shows: "e.g., INV-2024-001"

**Expected:** Dynamic placeholder based on series

---

### Test 2.7: Enter Amount - Low Range
- [ ] Select series: "INV-2024" (with authorization)
- [ ] Enter amount: 25000
- [ ] Verify predicted route card appears
- [ ] Verify card shows:
  - [ ] "Level 1 → Junior Checker"
  - [ ] Approvers: "Rajesh Kumar, Priya Sharma"
  - [ ] Amount range: ₹0 - ₹50,000

**Expected:** Predicted route shows Level 1

---

### Test 2.8: Enter Amount - High Range
- [ ] Keep series: "INV-2024"
- [ ] Change amount to: 75000
- [ ] Verify predicted route card updates
- [ ] Verify card now shows:
  - [ ] "Level 2 → Senior Manager"
  - [ ] Approvers: "Sunita Reddy"
  - [ ] Amount range: ₹50,000 - ₹999,999,999

**Expected:** Predicted route updates to Level 2

---

### Test 2.9: Real-Time Route Updates
- [ ] Start with amount: 10000 → Verify Level 1
- [ ] Change to: 30000 → Verify still Level 1
- [ ] Change to: 50000 → Verify switches to Level 2
- [ ] Change to: 100000 → Verify still Level 2
- [ ] Change to: 45000 → Verify switches back to Level 1

**Expected:** Route updates dynamically as user types

---

### Test 2.10: Series Without Auto-Routing
- [ ] Select series: "JV-2024" (Journal Voucher)
- [ ] Verify authorization info shows:
  - [ ] "Authorization Required"
  - [ ] "⚠ Manual assignment - You'll need to select a checker"
- [ ] Enter amount
- [ ] Verify NO predicted route card appears

**Expected:** No route prediction for manual routing series

---

### Test 2.11: Change Transaction Type
- [ ] Select Transaction Type: "Sales Invoice"
- [ ] Select Series: "INV-2024"
- [ ] Change Transaction Type to: "Purchase"
- [ ] Verify series dropdown resets
- [ ] Verify only purchase-type series shown (PUR-2024)

**Expected:** Series filter updates with transaction type

---

### Test 2.12: Complete Form Submission
- [ ] Fill all required fields:
  - [ ] Transaction Type: Invoice
  - [ ] Series: INV-2024
  - [ ] Transaction Number: INV-2024-TEST-001
  - [ ] Amount: 75000
  - [ ] Comments: "Test submission"
- [ ] Verify predicted route shows Level 2
- [ ] Click "Submit for Approval"
- [ ] Verify success toast appears
- [ ] Verify toast mentions transaction number

**Expected:** Submission successful with confirmation

---

### Test 2.13: Save as Draft
- [ ] Fill form as above
- [ ] Click "Save as Draft" instead
- [ ] Verify different success message
- [ ] Verify message says "You can submit it for approval later"

**Expected:** Draft saved successfully

---

## TEST SUITE 3: Edge Cases & Validation

### Test 3.1: Multiple Approval Levels
- [ ] Configure series with 3+ levels
- [ ] Test amounts that trigger each level:
  - [ ] 0-10000 → Level 1
  - [ ] 10000-50000 → Level 2
  - [ ] 50000-100000 → Level 3
  - [ ] 100000+ → Level 4

**Expected:** Correct level shown for each amount

---

### Test 3.2: Boundary Values
- [ ] Level 1: 0-50000, Level 2: 50000+
- [ ] Test amount: 49999 → Should show Level 1
- [ ] Test amount: 50000 → Should show Level 2
- [ ] Test amount: 50001 → Should show Level 2

**Expected:** Boundary values route correctly

---

### Test 3.3: Decimal Amounts
- [ ] Enter amount: 45678.50
- [ ] Verify predicted route works
- [ ] Enter amount: 50000.01
- [ ] Verify routes to correct level

**Expected:** Decimal handling works correctly

---

### Test 3.4: Very Large Amounts
- [ ] Enter amount: 9999999999
- [ ] Verify routing works
- [ ] Verify amount displays correctly (with commas)

**Expected:** Large numbers handled correctly

---

### Test 3.5: Empty/Invalid Amounts
- [ ] Leave amount empty
- [ ] Verify no predicted route shown
- [ ] Enter invalid amount (e.g., letters)
- [ ] Verify no route shown
- [ ] Verify validation on submit

**Expected:** Graceful handling of invalid input

---

### Test 3.6: Parallel Approval Type
- [ ] Configure level with Approval Type: "Parallel"
- [ ] Set Required Count: 2
- [ ] Add 3 approvers
- [ ] Verify all approvers shown in predicted route

**Expected:** Parallel approval displayed correctly

---

### Test 3.7: Any-One Approval Type
- [ ] Configure level with Approval Type: "Any-One"
- [ ] Add multiple approvers
- [ ] Verify route shows all approvers
- [ ] Verify indication that any one can approve

**Expected:** Any-one logic indicated

---

## TEST SUITE 4: Responsive & Mobile

### Test 4.1: Mobile View - Settings
- [ ] Switch to mobile view (or resize browser)
- [ ] Navigate to Settings → Numbering
- [ ] Edit a series
- [ ] Verify tabs stack correctly
- [ ] Verify authorization tab is accessible
- [ ] Verify all controls are touch-friendly

**Expected:** Mobile-responsive settings work

---

### Test 4.2: Mobile View - Maker Entry
- [ ] Switch to mobile view
- [ ] Navigate to Maker Entry
- [ ] Select series
- [ ] Verify authorization info panel displays
- [ ] Verify predicted route card is readable
- [ ] Verify all buttons are accessible

**Expected:** Mobile-responsive entry form works

---

### Test 4.3: Tablet View
- [ ] Test on tablet size (768px-1024px)
- [ ] Verify layouts adapt appropriately
- [ ] Verify no horizontal scrolling
- [ ] Verify touch targets are adequate

**Expected:** Tablet experience is smooth

---

## TEST SUITE 5: Performance & UX

### Test 5.1: Real-Time Updates
- [ ] Type amount quickly (rapid changes)
- [ ] Verify route updates smoothly
- [ ] Verify no lag or flickering
- [ ] Verify no unnecessary re-renders

**Expected:** Smooth, performant updates

---

### Test 5.2: Large Approver Lists
- [ ] Add 10+ approvers to a level
- [ ] Verify all display correctly
- [ ] Verify scrolling/wrapping works
- [ ] Verify badges don't overflow

**Expected:** Handles many approvers gracefully

---

### Test 5.3: Multiple Tabs Open
- [ ] Open Settings → Edit series (Tab 1)
- [ ] Open another browser tab
- [ ] Navigate to Maker Entry (Tab 2)
- [ ] Make changes in Tab 1
- [ ] Switch to Tab 2
- [ ] Verify data consistency

**Expected:** Multi-tab behavior is correct

---

### Test 5.4: Browser Refresh
- [ ] Configure series authorization
- [ ] Save
- [ ] Refresh browser
- [ ] Navigate back to series
- [ ] Verify configuration persisted

**Expected:** Data persists after refresh

---

## TEST SUITE 6: Integration & Consistency

### Test 6.1: Series Without Authorization in Maker Entry
- [ ] Create new series without authorization
- [ ] Go to Maker Entry
- [ ] Select that series
- [ ] Verify no shield icon
- [ ] Verify "No Authorization Required" message
- [ ] Verify no predicted route

**Expected:** Consistent behavior for non-auth series

---

### Test 6.2: Update Series Authorization
- [ ] Go to Settings → Edit series
- [ ] Disable authorization
- [ ] Save
- [ ] Go to Maker Entry
- [ ] Select same series
- [ ] Verify shield icon removed
- [ ] Enable authorization again
- [ ] Return to Maker Entry
- [ ] Verify shield icon reappears

**Expected:** Changes reflect immediately

---

### Test 6.3: Multiple Series Same Type
- [ ] Create 2+ invoice series
- [ ] Configure different authorization for each
- [ ] In Maker Entry, select first series
- [ ] Verify correct authorization info
- [ ] Switch to second series
- [ ] Verify info updates correctly

**Expected:** Series-specific info displays

---

## TEST SUITE 7: Accessibility

### Test 7.1: Keyboard Navigation
- [ ] Tab through all fields in sequence
- [ ] Verify tab order is logical
- [ ] Verify all interactive elements reachable
- [ ] Test Enter key on buttons
- [ ] Test Escape to close dialogs

**Expected:** Full keyboard accessibility

---

### Test 7.2: Screen Reader
- [ ] Test with screen reader enabled
- [ ] Verify labels are announced
- [ ] Verify status messages are announced
- [ ] Verify predicted route is announced

**Expected:** Screen reader friendly

---

### Test 7.3: Color Contrast
- [ ] Verify all text meets contrast ratios
- [ ] Check authorization badges
- [ ] Check predicted route card
- [ ] Verify links are distinguishable

**Expected:** WCAG AA compliance

---

## TEST SUITE 8: Error Handling

### Test 8.1: Network Error During Save
- [ ] Configure authorization
- [ ] Simulate network failure
- [ ] Try to save
- [ ] Verify error toast displays
- [ ] Verify data not lost
- [ ] Restore network
- [ ] Save successfully

**Expected:** Graceful error handling

---

### Test 8.2: Invalid Configuration
- [ ] Try to save level without approvers
- [ ] Verify validation message
- [ ] Try overlapping amount ranges
- [ ] Verify validation prevents save

**Expected:** Validation prevents invalid configs

---

### Test 8.3: Missing Required Fields
- [ ] Try to submit without series
- [ ] Verify error message
- [ ] Try to submit without amount
- [ ] Verify error message

**Expected:** Required field validation works

---

## PRIORITY TEST CHECKLIST (Quick Smoke Test)

If time is limited, run these critical tests:

### 🔥 P0 - Critical (Must Pass)
- [ ] Test 1.2: Open series edit dialog
- [ ] Test 1.3: Series Settings tab loads
- [ ] Test 1.4: Authorization Rules tab loads
- [ ] Test 1.8: Configure Level 1
- [ ] Test 1.12: Save configuration
- [ ] Test 2.3: Series dropdown visual indicators
- [ ] Test 2.4: Select series with authorization
- [ ] Test 2.7: Predicted route - Low range
- [ ] Test 2.8: Predicted route - High range
- [ ] Test 2.12: Complete form submission

### ⚠️ P1 - High (Should Pass)
- [ ] Test 1.9: Add second level
- [ ] Test 1.10: Remove approver
- [ ] Test 2.9: Real-time route updates
- [ ] Test 2.11: Change transaction type
- [ ] Test 3.2: Boundary values

### 📋 P2 - Medium (Nice to Pass)
- [ ] Test 4.1: Mobile view settings
- [ ] Test 4.2: Mobile view maker entry
- [ ] Test 5.1: Real-time updates performance
- [ ] Test 6.2: Update series authorization

---

## Bug Report Template

If you find issues, report using this format:

```markdown
**Bug ID:** BUG-001
**Priority:** P0/P1/P2/P3
**Module:** Settings / Maker Entry
**Test Case:** Test X.Y

**Steps to Reproduce:**
1. 
2. 
3. 

**Expected Result:**


**Actual Result:**


**Screenshots:**
[Attach if applicable]

**Environment:**
- Browser: 
- OS: 
- Screen size: 
```

---

## Testing Sign-Off

### Tester Information
- **Tester Name:** _______________
- **Date:** _______________
- **Environment:** _______________

### Test Results Summary
- **Total Tests:** ____
- **Passed:** ____
- **Failed:** ____
- **Blocked:** ____
- **Skipped:** ____

### Sign-Off
- [ ] All P0 tests passed
- [ ] All P1 tests passed or issues logged
- [ ] No critical bugs found
- [ ] Ready for user acceptance testing

**Signature:** _______________  
**Date:** _______________

---

## Notes
- Mock data is used for all series and approvers
- Backend integration required for production use
- Real-time updates use React state (useEffect hook)
- All data currently stored in component state (non-persistent)

---

**Happy Testing! 🚀**
