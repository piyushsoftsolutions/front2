# Automatic Routing - Quick Guide

## 🚀 **No More Manual Checker Selection!**

With the new **Series-Based Authorization Configuration**, the system now **automatically assigns** transactions to the right checkers based on smart rules.

---

## ⚡ **How It Works in 3 Steps**

### **Step 1: Admin Configures Series Workflow (One Time)**

```yaml
Series: INV-2024 (Sales Invoice)
Auto Routing: ✅ Enabled

Level 1 - Junior Checker (Any One)
  Amount: ₹0 - ₹50,000
  Approvers: Rajesh OR Priya

Level 2 - Senior Checker (Sequential)
  Amount: ₹50,001 - ₹2,00,000
  Approvers: Amit

Level 3 - Manager (Sequential)
  Amount: ₹2,00,001+
  Approvers: Sunita
```

### **Step 2: Maker Creates & Submits**

```
Maker: Creates Invoice #INV-2024/00123
Amount: ₹75,000
Action: Clicks "Submit for Approval"
```

### **Step 3: System Automatically Routes**

```
System Logic:
  ✓ Series detected: INV-2024
  ✓ Amount detected: ₹75,000
  ✓ Matches range: ₹50,001 - ₹2,00,000
  ✓ Routes to: Level 1 (Rajesh OR Priya)
  ✓ After L1: Auto-forward to Level 2 (Amit)
  
Notification sent to: Rajesh Kumar & Priya Sharma
```

**Maker didn't select anyone - System did it automatically!**

---

## 💡 **Real-World Examples**

### **Example 1: Small Invoice**

| Scenario | Automatic Routing |
|----------|------------------|
| Invoice Amount: **₹25,000** | → Goes to **Junior Checker** (Rajesh OR Priya) |
| Approval Required: **1 Level** | Single approval needed |
| Routing Time: **Instant** | No manual selection |

### **Example 2: Medium Invoice**

| Scenario | Automatic Routing |
|----------|------------------|
| Invoice Amount: **₹75,000** | → **Level 1** (Junior) → **Level 2** (Senior) |
| Approval Required: **2 Levels** | Sequential approval |
| Routing Time: **Instant** | Each level auto-forwarded |

### **Example 3: Large Invoice**

| Scenario | Automatic Routing |
|----------|------------------|
| Invoice Amount: **₹3,50,000** | → **L1** (Junior) → **L2** (Senior) → **L3** (Manager) |
| Approval Required: **3 Levels** | Full hierarchy |
| Routing Time: **Instant** | Complete automation |

---

## 🎯 **Benefits**

### **For Makers:**
✅ No more guessing which checker to select  
✅ Just submit - system handles routing  
✅ Faster submission process  
✅ Clear visibility of approval path  

### **For Checkers:**
✅ Only see transactions meant for you  
✅ No irrelevant approvals  
✅ Balanced workload distribution  
✅ Clear priority queue  

### **For Admins:**
✅ Standardized approval process  
✅ Consistent compliance  
✅ Easy to modify rules  
✅ Complete control  

---

## 🔧 **Configuration Options**

### **Approval Types:**

| Type | How It Works | Use Case |
|------|-------------|----------|
| **Sequential** | L1 → L2 → L3 (in order) | Standard hierarchy |
| **Parallel** | All checkers must approve | Critical transactions |
| **Any One** | Any checker can approve | Quick approvals |

### **Amount Ranges:**

```yaml
Level 1: ₹0 - ₹50,000       → Junior Checker
Level 2: ₹50,001 - ₹2,00,000 → Senior Checker
Level 3: ₹2,00,001+          → Manager
```

### **Escalation:**

```yaml
Escalation Time: 24 hours
If not approved → Auto-escalate to next level
Notifications sent at: 12h, 24h, 36h
```

---

## 📍 **Where to Configure**

### **Via Sidebar:**
```
Maker-Checker → Series Configuration
```

### **Via URL:**
```
http://localhost:3000/series-authorization
```

---

## 🎨 **Visual Workflow**

```
┌─────────────────┐
│  Maker Creates  │
│  Transaction    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Clicks "Submit" │
└────────┬────────┘
         │
         ▼
┌──────────────────────────┐
│   AUTOMATIC ROUTING      │
│                          │
│  1. Check Series         │
│  2. Check Amount         │
│  3. Match Rules          │
│  4. Assign Checkers      │
│  5. Send Notifications   │
└────────┬─────────────────┘
         │
         ▼
┌─────────────────┐
│  Level 1        │
│  Junior Checker │
│  (Approves)     │
└────────┬────────┘
         │
         ▼ (Auto-forward)
┌─────────────────┐
│  Level 2        │
│  Senior Checker │
│  (Approves)     │
└────────┬────────┘
         │
         ▼ (Auto-forward)
┌─────────────────┐
│  Level 3        │
│  Manager        │
│  (Approves)     │
└────────┬────────┘
         │
         ▼ (Auto-post)
┌─────────────────┐
│  Posted to      │
│  Accounts       │
└─────────────────┘
```

---

## 🚦 **Smart Routing Rules**

### **Rule 1: Amount-Based Selection**
```
IF Amount <= ₹50,000
  THEN Route to Level 1 only
  
ELSE IF Amount <= ₹2,00,000
  THEN Route to Level 1 → Level 2
  
ELSE
  THEN Route to Level 1 → Level 2 → Level 3
```

### **Rule 2: Series-Based Selection**
```
IF Series = "INV-2024"
  THEN Use Invoice approval workflow
  
ELSE IF Series = "PUR-2024"
  THEN Use Purchase approval workflow
  
ELSE IF Series = "JV-2024"
  THEN Use Voucher approval workflow
```

### **Rule 3: Role-Based Selection**
```
Level 1: Junior Checkers (Rajesh, Priya)
Level 2: Senior Checkers (Amit)
Level 3: Managers (Sunita)
```

---

## 📊 **Pre-Configured Workflows**

The system comes with **3 ready-to-use workflows**:

### **1. INV-2024 - Sales Invoice**
- **Levels:** 3
- **Approvers:** 5 checkers
- **Escalation:** 24 hours
- **Type:** Sequential with amount ranges

### **2. PUR-2024 - Purchase Entry**
- **Levels:** 2
- **Approvers:** 3 checkers
- **Escalation:** 48 hours
- **Type:** Parallel (L1) + Sequential (L2)

### **3. JV-2024 - Journal Voucher**
- **Levels:** 1
- **Approvers:** 1 checker
- **Escalation:** 12 hours
- **Type:** Any One

---

## 🎯 **Quick Setup (5 Minutes)**

### **Step 1: Access Configuration**
```
Sidebar → Maker-Checker → Series Configuration
```

### **Step 2: Select Series**
```
Click "Configure" button next to any series
```

### **Step 3: Enable Auto-Routing**
```
Toggle "Automatic Routing" → ON
```

### **Step 4: Add Approval Levels**
```
Click "Add Level"
- Set level name
- Choose approval type
- Add approvers
- Set amount range
```

### **Step 5: Save & Test**
```
Click "Save Configuration"
Create test transaction
Submit for approval
Watch automatic routing!
```

---

## ✨ **Key Features**

| Feature | Description |
|---------|-------------|
| **Zero Manual Work** | System routes automatically |
| **Smart Amount Logic** | Routes based on transaction value |
| **Multi-Level Support** | Unlimited approval levels |
| **Role-Based Mapping** | Assign specific roles to levels |
| **Auto-Escalation** | Escalate if not approved on time |
| **Instant Notifications** | Real-time alerts to all parties |
| **Complete Audit Trail** | Track all routing decisions |

---

## 🎊 **Success Story**

### **Before Automatic Routing:**
```
1. Maker creates invoice
2. Maker manually selects checker (may be wrong)
3. Checker may not be appropriate for amount
4. No standard process
5. Inconsistent approvals
6. Manual tracking
```
**Time: 5+ minutes per transaction**

### **After Automatic Routing:**
```
1. Maker creates invoice
2. Maker clicks "Submit"
3. System automatically:
   - Identifies series
   - Checks amount
   - Routes to correct checkers
   - Sends notifications
   - Tracks progress
```
**Time: 30 seconds per transaction**

---

## 📚 **Learn More**

- **Complete Guide:** `/docs/SERIES_BASED_AUTHORIZATION_GUIDE.md`
- **System Overview:** `/docs/AUTHORIZATION_SYSTEM_COMPLETE.md`
- **Navigation:** `/docs/AUTHORIZATION_SIDEBAR_LOCATION.md`

---

## 💡 **Pro Tips**

### **Tip 1: Use Amount Ranges Wisely**
```
Small: ₹0 - ₹50K     → Quick approval
Medium: ₹50K - ₹2L   → Standard process
Large: ₹2L - ₹10L    → Management review
Critical: ₹10L+      → Director approval
```

### **Tip 2: Assign Multiple Approvers**
```
Level 1: 2-3 Junior Checkers (workload distribution)
Level 2: 1-2 Senior Checkers (redundancy)
Level 3: 1 Manager (final authority)
```

### **Tip 3: Set Realistic Escalation Times**
```
Routine: 24-48 hours
Urgent: 6-12 hours
Critical: 2-4 hours
```

### **Tip 4: Use Parallel Approval for Critical Transactions**
```
High-value purchases → Both Purchase Managers must approve
Bank transfers > ₹10L → Both CFO and CEO must approve
```

---

## 🎯 **Quick Reference**

| What | How |
|------|-----|
| **Access** | Sidebar → Maker-Checker → Series Configuration |
| **Configure** | Select series → Click Configure |
| **Enable** | Toggle "Automatic Routing" |
| **Add Levels** | Click "Add Level" button |
| **Assign Checkers** | Select from role dropdown |
| **Set Amounts** | Enter min/max values |
| **Save** | Click "Save Configuration" |

---

**🎉 Congratulations! You now have fully automatic transaction routing!**

---

**Status:** ✅ Production Ready  
**Last Updated:** November 26, 2025
