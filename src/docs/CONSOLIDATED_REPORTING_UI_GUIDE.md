# Consolidated Reporting - UI Components Guide

Visual guide to understanding the consolidated reporting interface.

---

## 🎨 Main Filter Component

### Location
Appears at the top of all enhanced reports, below the report header.

### Layout
```
┌─────────────────────────────────────────────────────────────────┐
│  🎯 Report Filters                                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🏢 Company         🏪 Division        📅 From Date  📅 To Date │
│  [Selector]         [Selector]         [Input]       [Input]   │
│                                                                 │
│  [Selected badges displayed here if any]                       │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│                                      [Generate Report Button]   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🏢 Company Selection Component

### Mode Selector Dropdown

```
┌──────────────────────────────────┐
│ Company: ▼                       │
├──────────────────────────────────┤
│ ○ Current                        │
│   [Current] Current Company Name │
│                                  │
│ ○ Selected                       │
│   [Custom] Select Companies      │
│                                  │
│ ○ All                           │
│   [Consolidated] All Companies   │
└──────────────────────────────────┘
```

### Multi-Select Popover (When "Selected" mode is chosen)

```
┌──────────────────────────────────────┐
│ Select Companies         [All] [Clear]│
│ ────────────────────────────────────  │
│                                       │
│ ☑ SmartKhata Textiles Ltd.     (STL) │
│ ☑ SmartKhata Garments Pvt. Ltd. (SGL)│
│ ☐ SmartKhata Exports Inc.       (SEI) │
│ ☐ SmartKhata Retail Stores      (SRS) │
│                                       │
└──────────────────────────────────────┘
     ↑                                
Click checkbox or row to toggle
```

### Badge Display

**When 1-3 companies selected:**
```
Selected: [STL] [SGL] [SEI]
```

**When 4+ companies selected:**
```
Selected: [4 Companies]
```

**When "All" mode active:**
```
┌────────────────────────────────────────┐
│ Consolidated Report - All Companies    │
└────────────────────────────────────────┘
         ↑ Blue background
```

---

## 🏪 Division Selection Component

### Mode Selector Dropdown

```
┌──────────────────────────────────┐
│ Division: ▼                      │
├──────────────────────────────────┤
│ ○ Current                        │
│   [Current] Current Division Name│
│                                  │
│ ○ Selected                       │
│   [Custom] Select Divisions      │
│                                  │
│ ○ All                           │
│   [Consolidated] All Divisions   │
└──────────────────────────────────┘
```

### Multi-Select Popover (When "Selected" mode is chosen)

```
┌──────────────────────────────────────┐
│ Select Divisions       [All] [Clear] │
│ ────────────────────────────────────  │
│                                       │
│ ☑ Mumbai Division             (MUM)  │
│ ☑ Delhi Division              (DEL)  │
│ ☐ Bangalore Division          (BLR)  │
│ ☐ Chennai Division            (CHN)  │
│                                       │
└──────────────────────────────────────┘

Note: Only shows divisions from selected companies!
```

### Badge Display

**When 1-3 divisions selected:**
```
Selected: [MUM] [DEL] [BLR]
```

**When 4+ divisions selected:**
```
Selected: [5 Divisions]
```

**When "All" mode active:**
```
┌────────────────────────────────────────┐
│ Consolidated - All Divisions           │
└────────────────────────────────────────┘
         ↑ Blue background
```

---

## 📅 Date Range Selectors

```
┌─────────────────┐    ┌─────────────────┐
│ 📅 From Date    │    │ 📅 To Date      │
│ ┌─────────────┐ │    │ ┌─────────────┐ │
│ │ 2024-04-01  │ │    │ │ 2025-03-31  │ │
│ └─────────────┘ │    │ └─────────────┘ │
└─────────────────┘    └─────────────────┘
        ↑                       ↑
   Date picker              Date picker
```

---

## 🔵 Consolidated Badge (On Report Header)

### When Consolidation is Active

```
┌─────────────────────────────────────────────────────┐
│  ← Trial Balance    🔵 Consolidated Report          │
│     3 Companies - All Divisions                     │
└─────────────────────────────────────────────────────┘
         ↑                   ↑              ↑
    Back button         Blue badge    Scope description
```

### When Single Entity (No Badge)

```
┌─────────────────────────────────────────────────────┐
│  ← Trial Balance                                    │
│     SmartKhata Textiles - Mumbai Division           │
└─────────────────────────────────────────────────────┘
```

---

## 📋 Consolidated Details Card (Bottom of Report)

### Full Layout

```
┌──────────────────────────────────────────────────────────┐
│  📊 Consolidated Report Details                          │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Companies Included:          Divisions Included:        │
│  ─────────────────           ──────────────────         │
│  • SmartKhata Textiles       • Mumbai Division          │
│  • SmartKhata Garments       • Delhi Division           │
│  • SmartKhata Exports        • Bangalore Division       │
│                              • Chennai Division         │
│                              • Export Division - US     │
│                              • Export Division - EU     │
│                                                          │
└──────────────────────────────────────────────────────────┘
         ↑ Light blue background
```

### Only Appears When
- 2+ companies selected, OR
- 2+ divisions selected

---

## 🎨 Color Scheme

### Badges & Indicators

| Element | Color | Usage |
|---------|-------|-------|
| **Consolidated Badge** | Blue (bg-blue-100, text-blue-700, border-blue-300) | Main consolidation indicator |
| **Current Mode Badge** | Outline (variant="outline") | Shows "Current" selection |
| **Custom Mode Badge** | Outline | Shows "Custom" selection |
| **Company Code Badges** | Secondary (variant="secondary") | Company codes like [STL] |
| **Division Code Badges** | Secondary | Division codes like [MUM] |
| **Details Card** | Light Blue (bg-blue-50, border-blue-200) | Bottom details section |

### Buttons

| Button | Style | Usage |
|--------|-------|-------|
| **Generate Report** | Saffron gradient | Main action button |
| **Print** | Outline | Secondary action |
| **Export** | Outline | Secondary action |
| **All/Clear** (in popover) | Ghost, small | Helper actions |

---

## 📱 Responsive Behavior

### Desktop (Wide Screen)
```
┌──────────────────────────────────────────────────────┐
│ [Company]  [Division]  [From Date]  [To Date]       │
│   25%         25%         25%          25%           │
└──────────────────────────────────────────────────────┘
```

### Tablet (Medium Screen)
```
┌──────────────────────────────────────┐
│ [Company]      [Division]            │
│   50%            50%                 │
│                                      │
│ [From Date]    [To Date]             │
│   50%            50%                 │
└──────────────────────────────────────┘
```

### Mobile (Small Screen)
```
┌────────────────────┐
│ [Company]          │
│   100%             │
│                    │
│ [Division]         │
│   100%             │
│                    │
│ [From Date]        │
│   100%             │
│                    │
│ [To Date]          │
│   100%             │
└────────────────────┘
```

---

## 🖨️ Print View Modifications

### Regular Report Print Header
```
═══════════════════════════════════════════
    SMARTKHATA TEXTILES LTD.
    123 Business Street, City - 400001
    
    TRIAL BALANCE
    As on 31-Mar-2025
═══════════════════════════════════════════
```

### Consolidated Report Print Header
```
═══════════════════════════════════════════
    CONSOLIDATED REPORT
    
    3 Companies - All Divisions
    SmartKhata Textiles, SmartKhata Garments,
    SmartKhata Exports
    
    TRIAL BALANCE
    From 01-Apr-2024 to 31-Mar-2025
═══════════════════════════════════════════
```

---

## 🎯 Interactive States

### Loading State
```
┌─────────────────────────────────────┐
│ [⟳ Generating...]                  │
│  ↑ Spinner animation                │
└─────────────────────────────────────┘
```

### Hover States
- Company/Division rows in popover: Light gray background
- Checkboxes: Highlight effect
- Badges: Slight shadow increase

### Active States
- Selected companies/divisions: Checkmark visible
- Generate button: Slightly darker gradient

### Disabled States
- Generate button: Gray, no pointer
- During loading: All controls disabled

---

## 📐 Spacing & Layout

### Filter Card Padding
- Outer padding: `p-4` (1rem)
- Grid gap: `gap-4` (1rem)
- Between sections: Separator with margins

### Badge Spacing
- Between badges: `gap-1` (0.25rem)
- Margin below filter: `mt-2` (0.5rem)

### Details Card
- Padding: `p-4` (1rem)
- Margin top: `mt-4` (1rem)
- Border: 1px solid blue-200
- Rounded: `rounded-lg`

---

## 🔤 Typography

### Headers
- Report title: `text-2xl font-bold`
- Consolidated badge: `text-xs`
- Scope description: `text-muted-foreground`

### Labels
- Filter labels: `font-medium`
- Company/division names: `font-medium text-sm`
- Codes: `text-xs text-muted-foreground`

### Details Card
- Card title: `font-semibold text-blue-900`
- Section headers: `font-medium text-blue-700`
- List items: `text-blue-600`

---

## 🎭 Animation & Transitions

### Popover
- Entry: Slide down with fade
- Exit: Fade out
- Duration: ~200ms

### Badges
- Appear: Fade in
- Remove: Fade out
- Duration: ~150ms

### Loading Spinner
- Continuous rotation
- Border animation
- Duration: ~1s per rotation

---

## 💡 Visual Hierarchy

### Primary (Most Important)
1. Report title
2. Generate Report button
3. Consolidated badge (when present)

### Secondary (Important)
1. Filter selectors
2. Selected badges
3. Scope description

### Tertiary (Supporting)
1. Labels
2. Helper text
3. Codes and details

---

## 🎨 Dark Mode Support

Currently uses light theme. Dark mode would involve:

### Background Colors
- Light: bg-white → Dark: bg-gray-900
- Light: bg-gray-50 → Dark: bg-gray-800
- Light: bg-blue-50 → Dark: bg-blue-900/20

### Text Colors
- Light: text-gray-900 → Dark: text-gray-100
- Light: text-gray-600 → Dark: text-gray-400
- Light: text-blue-700 → Dark: text-blue-300

---

## 📱 Accessibility

### Keyboard Navigation
- Tab through filters in order
- Enter/Space to open dropdowns
- Arrow keys in popovers
- Escape to close popovers

### Screen Reader Support
- Labels properly associated
- ARIA labels on icons
- Focus indicators visible
- Selection state announced

### Color Contrast
- All text meets WCAG AA standards
- Interactive elements clearly visible
- Focus states high contrast

---

## 🔍 Visual Examples by Scenario

### Scenario 1: Current Company, Current Division (Default)
```
Company: [Current ▼]  SmartKhata Textiles
Division: [Current ▼]  Mumbai Division

Header: ← Trial Balance
        SmartKhata Textiles - Mumbai Division

No consolidated badge
No details card
```

### Scenario 2: Selected 2 Companies, All Divisions
```
Company: [Selected ▼]  [Select Companies ▼]
         Selected: [STL] [SGL]

Division: [All ▼]  
          [Consolidated - All Divisions]

Header: ← Trial Balance  [🔵 Consolidated Report]
        2 Companies - All Divisions

Details card appears at bottom
```

### Scenario 3: All Companies, Selected 3 Divisions
```
Company: [All ▼]
         [Consolidated Report - All Companies]

Division: [Selected ▼]  [Select Divisions ▼]
          Selected: [MUM] [DEL] [BLR]

Header: ← Trial Balance  [🔵 Consolidated Report]
        All Companies - 3 Divisions

Details card appears at bottom
```

---

## 🎯 Best Practices for Visual Design

1. **Consistency** - Same colors/spacing across all reports
2. **Clarity** - Consolidated state always obvious
3. **Feedback** - Loading states clearly shown
4. **Hierarchy** - Important elements stand out
5. **Accessibility** - Works for all users

---

## 📸 Screenshots Locations

Future screenshots could be added to:
```
/docs/images/
├── filter-component-overview.png
├── company-selector-expanded.png
├── division-selector-expanded.png
├── consolidated-badge-example.png
├── details-card-example.png
└── print-view-consolidated.png
```

---

**UI Guide Version:** 1.0  
**Last Updated:** November 29, 2025  
**Applies to:** SmartKhata Consolidated Reporting System
