# Maker-Checker Authorization - Quick Reference Card

## 🚀 Quick Access

| Role | URL | Purpose |
|------|-----|---------|
| **Demo** | `/authorization-demo` | Complete system overview |
| **Maker** | `/maker` | Create & submit requests |
| **Checker** | `/checker` | Review & approve |
| **Admin** | `/admin-authorization` | Configure settings |
| **Audit** | `/audit-log` | View history |
| **Exceptions** | `/exception-report` | Track issues |
| **Notifications** | `/notifications` | View alerts |

## 👥 Roles at a Glance

### Maker
- ✅ Create transactions
- ✅ Submit for approval  
- ❌ Cannot approve
- ❌ Cannot post

### Checker
- ✅ Approve/Reject/Send Back
- ✅ View pending items
- ❌ Cannot create
- ❌ Cannot approve own

### Admin
- ✅ All permissions
- ✅ Configure limits
- ✅ Set auto-posting
- ✅ View all data

## 📊 Status Flow

```
Draft → Submitted → Pending → Approved/Rejected/Sent Back → Posted
```

## 🎨 Status Colors

| Status | Color | Meaning |
|--------|-------|---------|
| Draft | Gray | Not submitted |
| Pending | Orange | Awaiting approval |
| Approved | Green | Ready to post |
| Rejected | Red | Not approved |
| Sent Back | Blue | Needs revision |
| Posted | Dark Green | In books |

## 🔢 Risk Levels

| Level | Use When | Auto-Post |
|-------|----------|-----------|
| Low | < ₹50K, routine | ✅ Yes |
| Medium | ₹50K-₹3L, normal | ❌ No |
| High | > ₹3L, sensitive | ❌ No |

## ⚡ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `F2` | Create new (Maker) |
| `Enter` | Review item (Checker) |
| `Ctrl+A` | Approve |
| `Ctrl+R` | Reject |
| `Ctrl+B` | Send back |

## 📋 Checker Actions

### Approve ✅
- Transaction is valid
- Can proceed to posting
- Maker notified
- Optional comments

### Reject ❌
- Transaction invalid
- **Reason MANDATORY**
- Cannot be revised
- Maker notified

### Send Back ↩️
- Needs correction
- **Reason MANDATORY**
- Maker can revise
- Resubmit allowed

## ⚙️ Admin Settings

### Approval Limits
```
Transaction Type + Amount Range → Required Role
```
Example:
- Invoice ₹0-150K → Checker
- Invoice ₹150K+ → Admin

### Auto-Posting Rules
```
Transaction Type + Risk Level + Conditions → Auto-Post
```
Example:
- Invoice + Low Risk + < ₹50K → Auto-Post

## 🔍 Exception Types

| Type | Description | Action |
|------|-------------|--------|
| Rejected | Failed approval | Review & resubmit |
| Overdue | Pending > 3 days | Urgent review |
| Stuck | No action taken | Investigate |
| Limit Exceeded | Above threshold | Higher approval |
| Multiple Rejections | Repeated fails | Training needed |

## 📧 Notifications

### Maker Gets
- ✅ Submission confirmed
- ✅ Approved
- ❌ Rejected
- ↩️ Sent back
- ⏰ Status updates

### Checker Gets
- 🆕 New pending
- ⏰ Overdue items
- 🚨 Escalations
- 📊 Daily summary

## 🛡️ Security Rules

1. **Segregation of Duties**
   - Makers ≠ Checkers
   - Cannot approve own
   - System enforced

2. **Mandatory Comments**
   - Reject → Must explain
   - Send back → Must explain
   - Approve → Optional

3. **Audit Trail**
   - All actions logged
   - Who, what, when, where
   - Cannot be deleted

## 🎯 Best Practices

### For Makers
✅ Provide clear comments
✅ Check details before submit
✅ Respond to send-backs quickly
✅ Maintain documentation

### For Checkers
✅ Review within 24 hours
✅ Provide detailed reasons
✅ Check segregation
✅ Verify amounts/limits

### For Admins
✅ Review limits quarterly
✅ Monitor auto-post rules
✅ Audit exception reports
✅ Update policies regularly

## 📊 Key Metrics

| Metric | Target | Monitor |
|--------|--------|---------|
| Avg Approval Time | < 24 hours | Daily |
| Overdue Items | 0 | Daily |
| Rejection Rate | < 5% | Weekly |
| Auto-Post Success | > 95% | Weekly |
| Audit Compliance | 100% | Monthly |

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| Cannot submit | Check required fields |
| Cannot approve | Check if own transaction |
| Auto-post failed | Verify rule conditions |
| No notifications | Check preferences |
| Missing permissions | Contact admin |

## 📱 Integration Status

| Module | Status |
|--------|--------|
| Sales Invoices | ✅ Ready |
| Purchases | ✅ Ready |
| Vouchers | ✅ Ready |
| Sales Orders | ✅ Ready |
| Purchase Orders | ✅ Ready |
| Expenses | ✅ Ready |
| Debit/Credit Notes | ✅ Ready |
| All Others | ✅ Ready |

## 🔗 Related Documents

- **Full Guide:** `/docs/AUTHORIZATION_SYSTEM_GUIDE.md`
- **Implementation:** `/MAKER_CHECKER_IMPLEMENTATION_COMPLETE.md`
- **API Docs:** `/features/authorization/api/authorizationApi.ts`
- **Types:** `/features/authorization/types/authorizationTypes.ts`

## 💡 Quick Tips

1. **Start Here:** `/authorization-demo` (comprehensive overview)
2. **Try Maker:** Create a test request
3. **Try Checker:** Approve/reject it
4. **Configure:** Set up your limits
5. **Monitor:** Check audit log

## 📞 Support

- Documentation: Read the full guide
- Demo: Use `/authorization-demo`
- Issues: Check troubleshooting
- Questions: Contact admin

---

**System Status:** ✅ FULLY OPERATIONAL
**Last Updated:** November 2024
**Version:** 1.0
