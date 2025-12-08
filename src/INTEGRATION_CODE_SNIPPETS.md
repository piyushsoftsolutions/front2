# 📋 Ready-to-Copy Integration Code

## Just Copy & Paste These!

---

## 1️⃣ **AppRoutes.tsx** - Add Imports

**Location:** Line 95 (after existing imports)

```tsx
// Support & Data Migration
import { SupportPage } from '../features/support-tickets/SupportPage';
import { DataMigrationPage } from '../features/data-migration/DataMigrationPage';
```

---

## 2️⃣ **AppRoutes.tsx** - Add Routes

**Location:** Line 314 (after `<Route path="/series-authorization"`)

```tsx
        {/* Support & Data Migration */}
        <Route path="/support" element={<SupportPage />} />
        <Route path="/data-migration" element={<DataMigrationPage />} />
```

---

## 3️⃣ **Sidebar.tsx** - Add Icon Imports

**Location:** Line 37 (in the lucide-react import section)

Add these to the existing import:
```tsx
  Headphones,
  ArrowLeftRight,
```

**Full import statement should look like:**
```tsx
import { 
  LayoutDashboard, 
  FileText, 
  Receipt, 
  Users, 
  BarChart3, 
  Settings,
  Building2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Building,
  FolderTree,
  ShoppingCart,
  Package,
  Truck,
  ClipboardList,
  PackageOpen,
  LogOut,
  User,
  MapPin,
  Calculator,
  Boxes,
  FileStack,
  ShieldCheck,
  RotateCcw,
  MinusCircle,
  PlusCircle,
  Tags,
  Factory,
  Wallet,
  HelpCircle,
  Video,
  CheckCircle2,
  UserCheck,
  FileCheck,
  Headphones,      // ADD
  ArrowLeftRight,  // ADD
} from "lucide-react";
```

---

## 4️⃣ **Sidebar.tsx** - Add Menu Items

**Location:** Around line 175-180 (in the navigation array, after Help/Video)

```tsx
    { 
      id: "support", 
      label: "Support Tickets", 
      icon: Headphones,
      type: "single" as const
    },
    { 
      id: "data-migration", 
      label: "Import/Export", 
      icon: ArrowLeftRight,
      type: "single" as const
    },
```

**Context - it should look like:**
```tsx
    { 
      id: "help", 
      label: "Help", 
      icon: HelpCircle,
      type: "single" as const
    },
    { 
      id: "video-help", 
      label: "Video Tutorials", 
      icon: Video,
      type: "single" as const
    },
    // ADD THESE TWO:
    { 
      id: "support", 
      label: "Support Tickets", 
      icon: Headphones,
      type: "single" as const
    },
    { 
      id: "data-migration", 
      label: "Import/Export", 
      icon: ArrowLeftRight,
      type: "single" as const
    },
```

---

## 5️⃣ **MainLayout.tsx** - Add Route Mappings

**Location:** Line 76 (in routeMap object)

Add these two lines:
```tsx
      'support': '/support',
      'data-migration': '/data-migration',
```

**Context - it should look like:**
```tsx
      // Other
      'debit-credit-notes': '/debit-credit-notes',
      'custom-reports': '/custom-reports',
      'support': '/support',                    // ADD
      'data-migration': '/data-migration',      // ADD
    };
```

---

## 6️⃣ **MainLayout.tsx** - Add getCurrentView Checks

**Location:** Around line 110 (in getCurrentView function)

Add these two lines:
```tsx
    if (path === '/support') return 'support';
    if (path === '/data-migration') return 'data-migration';
```

**Context - it should look like:**
```tsx
    if (path === '/help' || path === '/help-demo') return 'help';
    if (path === '/support') return 'support';                    // ADD
    if (path === '/data-migration') return 'data-migration';      // ADD
    // Sales submenu
    if (path === '/sales-orders') return 'sales-orders';
```

---

## ✅ **Complete Modified Files**

### **File 1: /routes/AppRoutes.tsx**

**Changes:**
- Line 95: Add imports
- Line 314: Add routes

### **File 2: /components/Sidebar.tsx**

**Changes:**
- Line 37: Add icon imports (Headphones, ArrowLeftRight)
- Line 175: Add menu items

### **File 3: /components/layouts/MainLayout.tsx**

**Changes:**
- Line 76: Add route mappings
- Line 110: Add getCurrentView checks

---

## 🎯 **Quick Copy-Paste Checklist**

1. [ ] Copy imports for AppRoutes.tsx
2. [ ] Copy routes for AppRoutes.tsx
3. [ ] Copy icon imports for Sidebar.tsx
4. [ ] Copy menu items for Sidebar.tsx
5. [ ] Copy route mappings for MainLayout.tsx
6. [ ] Copy getCurrentView checks for MainLayout.tsx
7. [ ] Save all files
8. [ ] Restart dev server: `npm run dev`
9. [ ] Test in browser

---

## 🔍 **How to Find the Right Location**

### **AppRoutes.tsx:**
```
Search for: "Authorization System"
Add after: <Route path="/series-authorization"
```

### **Sidebar.tsx:**
```
Search for: "Video,"
Add after it: Headphones, ArrowLeftRight,

Then search for: "video-help"
Add after that menu item
```

### **MainLayout.tsx:**
```
Search for: "custom-reports"
Add after it in routeMap

Search for: "help-demo"
Add after it in getCurrentView
```

---

## 🚀 **Testing After Integration**

```bash
# 1. Restart server
npm run dev

# 2. Login to SmartKhata

# 3. Check sidebar - should see:
   🎧 Support Tickets
   🔄 Import/Export

# 4. Click Support Tickets
   - Should load support page
   - Can create ticket
   - Can record voice
   - Can capture screenshot

# 5. Click Import/Export
   - Should load data migration page
   - Can download templates
   - Can import/export data
```

---

## ❗ **Common Issues & Fixes**

### **Issue: Import error for SupportPage**
**Fix:** Check file exists at `/features/support-tickets/SupportPage.tsx`

### **Issue: Icons not showing**
**Fix:** Make sure you added `Headphones` and `ArrowLeftRight` to lucide-react import

### **Issue: Menu not appearing**
**Fix:** Check syntax - menu items need exact format with `type: "single" as const`

### **Issue: Clicking menu does nothing**
**Fix:** Check you added route mappings in MainLayout.tsx

---

## 📝 **Summary**

**Files to Edit:** 3
**Lines to Add:** ~15 total
**Time Required:** 5 minutes

**What You Get:**
- ✅ Support Tickets in sidebar
- ✅ Data Migration in sidebar
- ✅ Voice recording
- ✅ Screenshot capture
- ✅ File uploads
- ✅ Import/Export data

---

**Copy the code above and you're done!** 🎉
