# Maker-Checker Authorization System Guide

## Overview

The Maker-Checker Authorization System is a comprehensive security and compliance feature for SmartKhata ERP that implements segregation of duties, approval workflows, and audit trails for all financial transactions.

## Table of Contents

1. [System Architecture](#system-architecture)
2. [Roles & Responsibilities](#roles--responsibilities)
3. [Status Flow](#status-flow)
4. [Features](#features)
5. [Integration](#integration)
6. [Configuration](#configuration)
7. [Best Practices](#best-practices)

## System Architecture

### Three-Tier Role Model

```
┌─────────────┐
│   MAKER     │ → Creates & Submits
└─────────────┘
      ↓
┌─────────────┐
│  CHECKER    │ → Reviews & Approves
└─────────────┘
      ↓
┌─────────────┐
│   ADMIN     │ → Configures & Controls
└─────────────┘
```

### Status Flow

```
Draft → Submitted → Pending Approval → Approved/Rejected/Sent Back → Posted
```

## Roles & Responsibilities

### Maker Role

**Permissions:**
- ✅ Create new transactions
- ✅ Save as draft
- ✅ Submit for approval
- ✅ View own submissions
- ✅ Revise sent-back transactions
- ❌ Cannot approve transactions
- ❌ Cannot post to books
- ❌ Cannot delete submitted transactions

**Use Cases:**
- Data entry operators
- Junior accountants
- Department clerks
- Sales representatives

### Checker Role

**Permissions:**
- ✅ View pending approvals
- ✅ Review transaction details
- ✅ Approve transactions
- ✅ Reject transactions (mandatory reason)
- ✅ Send back for revision (mandatory reason)
- ✅ View audit history
- ❌ Cannot create transactions
- ❌ Cannot approve own transactions
- ❌ Cannot modify approved transactions

**Use Cases:**
- Senior accountants
- Department managers
- Financial controllers
- Approval authorities

### Admin Role

**Permissions:**
- ✅ Configure approval limits
- ✅ Set auto-posting rules
- ✅ Manage user roles
- ✅ View all transactions
- ✅ Access complete audit log
- ✅ Generate exception reports
- ✅ Override system rules (with audit)
- ✅ Delegate approvals

**Use Cases:**
- System administrators
- CFO/Finance Head
- IT managers
- Compliance officers

## Status Flow

### 1. Draft
- Transaction created but not submitted
- Can be edited or deleted
- Not visible to checkers
- No notifications sent

### 2. Submitted / Pending Approval
- Transaction submitted by maker
- Visible in checker dashboard
- Notifications sent to checkers
- Cannot be edited by maker
- Awaiting checker action

### 3. Approved
- Checker has approved the transaction
- Ready for posting
- Notification sent to maker
- Can be posted manually or automatically

### 4. Rejected
- Checker has rejected the transaction
- **Mandatory rejection reason required**
- Notification sent to maker
- Cannot be revised (must create new)
- Logged in exception report

### 5. Sent Back
- Checker requests revision
- **Mandatory send-back reason required**
- Notification sent to maker
- Maker can revise and resubmit
- Previous version maintained in audit

### 6. Posted
- Transaction posted to books
- Immutable (cannot be modified)
- Complete audit trail maintained
- Visible in all reports

## Features

### 1. Segregation of Duties

**Core Principle:** No single person can complete a financial transaction end-to-end.

**Implementation:**
- Makers cannot approve their own transactions
- System automatically blocks self-approval
- Alert shown if violation attempted
- Logged in audit trail

### 2. Approval Limits

Configure amount-based approval hierarchies:

```javascript
Example:
┌────────────────────┬──────────────┬──────────────┐
│ Transaction Type   │ Amount Range │ Required Role│
├────────────────────┼──────────────┼──────────────┤
│ Invoice            │ 0 - 150K     │ Checker      │
│ Invoice            │ 150K - 500K  │ Admin        │
│ Purchase           │ 0 - 300K     │ Checker      │
│ Purchase           │ 300K+        │ Admin        │
└────────────────────┴──────────────┴──────────────┘
```

### 3. Auto-Posting Rules

Automate posting for low-risk transactions:

**Example Rules:**
- Invoices < ₹50,000 with low risk → Auto-post
- Petty cash < ₹5,000 → Auto-post
- Specific customers/suppliers → Auto-post
- Time-based rules (e.g., after-hours)

**Configuration:**
```javascript
{
  name: "Low Value Invoices",
  transactionType: "invoice",
  riskLevel: "low",
  conditions: {
    maxAmount: 50000,
    specificCustomers: ["premium-customer-id"],
    timeRange: { from: "09:00", to: "18:00" }
  },
  enabled: true
}
```

### 4. Audit Trail

**Captured Information:**
- ✅ Who performed the action
- ✅ What action was performed
- ✅ When it was performed (timestamp)
- ✅ Where it was performed (IP address)
- ✅ Why (comments/reasons)
- ✅ Old and new status
- ✅ Transaction details

**Use Cases:**
- Compliance audits
- Fraud detection
- Performance analysis
- Regulatory reporting

### 5. Exception Reports

Track problematic transactions:

**Exception Types:**
1. **Rejected:** Transactions that failed approval
2. **Overdue:** Pending > 3 days
3. **Stuck:** No action for extended period
4. **Limit Exceeded:** Above approval threshold
5. **Multiple Rejections:** Repeated rejections

**Severity Levels:**
- 🔴 Critical: Urgent action required
- 🟠 High: Priority attention needed
- 🟡 Medium: Review recommended
- ⚪ Low: Monitor

### 6. Notifications

**Real-time notifications for:**
- Maker: Submission confirmation, approval/rejection, send-back
- Checker: New pending approvals, overdue items, escalations
- Admin: System alerts, limit breaches, exceptions

**Notification Channels:**
- In-app notifications
- Email alerts
- SMS (if configured)
- Push notifications (mobile app)

## Integration

### Integration with SmartKhata Modules

The authorization system can be integrated with:

#### Sales Module
- Sales Invoices
- Sales Orders
- Sales Returns
- Delivery Challans
- Export Invoices

#### Purchase Module
- Purchase Invoices
- Purchase Orders
- Purchase Returns
- Material Receipt Notes
- Import Purchases

#### Accounting Module
- Payment Vouchers
- Receipt Vouchers
- Journal Entries
- Contra Entries
- Bank Transfers

#### Other Modules
- Expenses
- Petty Cash
- Debit Notes
- Credit Notes
- Stock Adjustments

### Integration Steps

1. **Add Authorization to Transaction:**

```typescript
import { authorizationApi } from '../features/authorization';

// When creating transaction
const authRequest = await authorizationApi.createDraft({
  transactionType: 'invoice',
  transactionId: invoice.id,
  transactionNumber: invoice.number,
  amount: invoice.total,
  currency: 'INR',
  riskLevel: calculateRiskLevel(invoice),
  makerId: currentUser.id,
  makerName: currentUser.name,
  makerEmail: currentUser.email,
  companyId: company.id,
  divisionId: division.id,
  financialYear: '2024-25',
  transactionData: invoice
});

// Submit for approval
await authorizationApi.submitForApproval(authRequest.id, 'Urgent order');
```

2. **Check Authorization Status:**

```typescript
// Before posting transaction
const authStatus = await authorizationApi.getRequestById(authRequestId);

if (authStatus?.status !== 'approved') {
  throw new Error('Transaction must be approved before posting');
}
```

3. **Add to Existing Forms:**

```tsx
// Add authorization badge to transaction list
<Badge className={getAuthStatusColor(transaction.authStatus)}>
  {transaction.authStatus}
</Badge>

// Disable post button if not approved
<Button 
  disabled={transaction.authStatus !== 'approved'}
  onClick={handlePost}
>
  Post Transaction
</Button>
```

## Configuration

### Admin Settings

#### 1. Approval Limits

Configure in Admin → Authorization Settings → Approval Limits

```
Transaction Type: Invoice
Min Amount: ₹0
Max Amount: ₹150,000
Required Role: Checker
Approval Level: 1
Status: Active
```

#### 2. Auto-Posting Rules

Configure in Admin → Authorization Settings → Auto-Posting Rules

```
Rule Name: Low Value Sales
Transaction Type: Invoice
Risk Level: Low
Max Amount: ₹50,000
Status: Enabled
```

#### 3. User Role Assignment

Assign roles in Admin → Users → Authorization Roles

```
User: Rajesh Kumar
Email: rajesh@example.com
Roles: [Maker]
Approval Limits: N/A
Can Approve Own: No
```

### System Settings

#### Notification Preferences

```javascript
{
  email: true,
  inApp: true,
  sms: false,
  frequency: 'immediate', // or 'hourly', 'daily'
  priority: ['urgent', 'high'] // which priorities to notify
}
```

#### Escalation Rules

```javascript
{
  overdueThreshold: 3, // days
  escalateTo: 'manager',
  reminderFrequency: 'daily',
  autoReject: false // after X days
}
```

## Best Practices

### 1. Role Assignment

✅ **Do:**
- Assign minimal required permissions
- Regular review of role assignments
- Document role changes
- Use principle of least privilege

❌ **Don't:**
- Give admin rights to everyone
- Allow makers to be their own checkers
- Skip approval for high-value transactions

### 2. Approval Limits

✅ **Do:**
- Set realistic thresholds
- Review limits quarterly
- Consider transaction risk level
- Document limit rationale

❌ **Don't:**
- Set limits too high (defeats purpose)
- Set limits too low (creates bottleneck)
- Ignore industry standards

### 3. Auto-Posting

✅ **Do:**
- Start with very low amounts
- Monitor auto-posted transactions
- Regular audit of auto-post rules
- Document business justification

❌ **Don't:**
- Auto-post high-value transactions
- Skip audit of auto-posted items
- Enable without proper testing

### 4. Audit & Compliance

✅ **Do:**
- Regular audit log reviews
- Export audit logs for compliance
- Investigate exceptions promptly
- Maintain audit documentation

❌ **Don't:**
- Ignore exception reports
- Delete audit logs
- Skip periodic reviews

### 5. Performance

✅ **Do:**
- Review pending approvals daily
- Set SLA for approval times
- Address overdue items
- Track approval metrics

❌ **Don't:**
- Let items stay pending > 7 days
- Ignore overdue alerts
- Batch approve without review

## Keyboard Shortcuts

The system supports keyboard shortcuts for efficiency:

- `F2`: Create new authorization request (Maker)
- `Enter`: Review selected item (Checker)
- `Ctrl + A`: Approve (Checker dashboard)
- `Ctrl + R`: Reject (Checker dashboard)
- `Ctrl + B`: Send back (Checker dashboard)

## Reporting

### Available Reports

1. **Authorization Summary Report**
   - Total pending, approved, rejected
   - By transaction type
   - By maker/checker
   - By date range

2. **Approval Performance Report**
   - Average approval time
   - SLA compliance
   - Checker performance
   - Bottleneck analysis

3. **Exception Analysis Report**
   - Rejection reasons
   - Common issues
   - Maker error rates
   - Improvement areas

4. **Audit Compliance Report**
   - Complete audit trail
   - Policy violations
   - Segregation of duties compliance
   - Regulatory compliance

## Troubleshooting

### Common Issues

**Issue:** Cannot submit for approval
- Check if all required fields are filled
- Verify user has Maker role
- Check if transaction is already submitted

**Issue:** Cannot approve transaction
- Verify user has Checker role
- Check if trying to approve own transaction
- Verify approval limits

**Issue:** Auto-posting not working
- Check if rule is enabled
- Verify conditions are met
- Check risk level classification

**Issue:** Notifications not received
- Check notification preferences
- Verify email configuration
- Check spam folder

## Support

For issues or questions:
- Email: support@smartkhata.com
- Documentation: /docs/AUTHORIZATION_SYSTEM_GUIDE.md
- Video Tutorials: Help → Video Library → Authorization

## Changelog

### Version 1.0 (Current)
- Initial release
- Maker-Checker-Admin roles
- Approval workflows
- Auto-posting rules
- Audit trail
- Exception reports
- Notifications

### Planned Features
- Multi-level approval chains
- Delegation during leave
- Mobile app support
- Email approval links
- Advanced analytics
- AI-powered risk assessment
