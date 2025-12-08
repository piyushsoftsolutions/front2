# ⚡ Tooltip Quick Reference Card

## 🚀 Import

```tsx
import { HelpTooltip, FieldLabel, InlineHelp } from './components/HelpTooltip';
```

---

## 📦 Component Cheat Sheet

### **1. Basic Tooltip**

```tsx
<HelpTooltip content="Simple help text" />
```

**Result:** Gray `?` icon with tooltip on hover

---

### **2. Info Tooltip**

```tsx
<HelpTooltip 
  content="Information about this feature"
  icon="info"
  variant="info"
/>
```

**Result:** Blue `ℹ️` icon with blue tooltip

---

### **3. Field Label + Tooltip**

```tsx
<FieldLabel 
  label="Amount"
  required
  htmlFor="amount-input"
  helpText="Enter transaction amount in rupees"
/>
<Input id="amount-input" type="number" />
```

**Result:** Label with `*` and `?` icon

---

### **4. Multi-line Tooltip**

```tsx
<FieldLabel 
  label="Approval Type"
  helpText={
    <div className="space-y-1">
      <p className="font-medium">Approval Flow</p>
      <p><strong>Sequential:</strong> One after another</p>
      <p><strong>Parallel:</strong> All must approve</p>
      <p><strong>Any One:</strong> First to act</p>
    </div>
  }
/>
```

**Result:** Rich formatted tooltip

---

### **5. Inline Help**

```tsx
<FieldLabel label="Amount" required helpText="..." />
<Input type="number" />
<InlineHelp>
  💡 Tip: Amount determines approval route
</InlineHelp>
```

**Result:** Gray help text below field

---

## 🎨 Props Reference

### **HelpTooltip**

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `content` | string \| ReactNode | required | Any text or JSX |
| `icon` | string | `'help'` | `'help'`, `'info'` |
| `side` | string | `'top'` | `'top'`, `'right'`, `'bottom'`, `'left'` |
| `variant` | string | `'default'` | `'default'`, `'warning'`, `'success'`, `'info'` |
| `size` | string | `'sm'` | `'sm'`, `'md'`, `'lg'` |
| `className` | string | - | Custom Tailwind classes |

### **FieldLabel**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | string | required | Label text |
| `required` | boolean | `false` | Shows `*` if true |
| `helpText` | string \| ReactNode | - | Tooltip content |
| `htmlFor` | string | - | Links to input ID |
| `className` | string | - | Custom classes |

### **InlineHelp**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Help text content |
| `className` | string | - | Custom classes |

---

## 💡 Common Patterns

### **Pattern 1: Simple Text Field**

```tsx
<div className="space-y-2">
  <FieldLabel 
    label="Transaction Number"
    required
    htmlFor="txn-number"
    helpText="Enter unique transaction ID"
  />
  <Input id="txn-number" placeholder="INV-001" />
</div>
```

---

### **Pattern 2: Dropdown with Tip**

```tsx
<div className="space-y-2">
  <FieldLabel 
    label="Risk Level"
    helpText={
      <div className="space-y-1">
        <p className="font-medium">Risk Assessment</p>
        <p><strong>Low:</strong> Routine transactions</p>
        <p><strong>High:</strong> Sensitive transactions</p>
      </div>
    }
  />
  <Select>...</Select>
  <InlineHelp>
    Higher risk triggers additional approvals
  </InlineHelp>
</div>
```

---

### **Pattern 3: Toggle with Explanation**

```tsx
<div className="flex items-center justify-between p-4 border rounded">
  <div className="flex-1">
    <div className="flex items-center gap-2">
      <Label>Auto-Routing</Label>
      <HelpTooltip 
        content="Automatically assigns to checkers based on rules"
        icon="info"
      />
    </div>
    <p className="text-xs text-muted-foreground">
      Enable smart assignment
    </p>
  </div>
  <Switch />
</div>
```

---

### **Pattern 4: Number Field with Context**

```tsx
<div className="space-y-2">
  <FieldLabel 
    label="Escalation Hours"
    htmlFor="escalation"
    helpText="Auto-escalate if not approved within time"
  />
  <Input 
    id="escalation"
    type="number"
    placeholder="24"
  />
  <InlineHelp>
    ⏰ Recommended: 24-48 hours
  </InlineHelp>
</div>
```

---

## 🎨 Styling Tips

### **Icon Colors**

```tsx
// Gray (default)
<HelpTooltip content="..." />

// Amber (warning)
<HelpTooltip content="..." variant="warning" />

// Green (success)
<HelpTooltip content="..." variant="success" />

// Blue (info)
<HelpTooltip content="..." variant="info" />
```

---

### **Positioning**

```tsx
// Top (default) - Best for most fields
<HelpTooltip content="..." side="top" />

// Right - For inline elements
<HelpTooltip content="..." side="right" />

// Bottom - For header items
<HelpTooltip content="..." side="bottom" />

// Left - For right-aligned elements
<HelpTooltip content="..." side="left" />
```

---

### **Sizes**

```tsx
// Small (default) - Most common
<HelpTooltip content="..." size="sm" />

// Medium - For emphasis
<HelpTooltip content="..." size="md" />

// Large - For headers
<HelpTooltip content="..." size="lg" />
```

---

## ✍️ Content Guidelines

### **DO:**

✅ **Be Concise** - Keep under 100 words
```tsx
helpText="Enter amount in rupees. Determines approval route."
```

✅ **Use Examples**
```tsx
helpText="Format: YYYY-MM-DD (e.g., 2024-11-26)"
```

✅ **Add Value**
```tsx
helpText="💡 Tip: Include vendor name for faster approval"
```

---

### **DON'T:**

❌ **Repeat Label**
```tsx
// Bad
label="Amount"
helpText="This is the amount field"

// Good
label="Amount"
helpText="Total transaction value in rupees"
```

❌ **Be Vague**
```tsx
// Bad
helpText="Select an option"

// Good
helpText="Choose approval type: Sequential, Parallel, or Any-One"
```

❌ **Use Jargon**
```tsx
// Bad
helpText="Configure L2 escalation matrix"

// Good
helpText="Set who approves transactions over ₹50,000"
```

---

## 📋 Checklist

Before submitting code with tooltips:

- [ ] Imported HelpTooltip components
- [ ] Used FieldLabel for required fields
- [ ] Added tooltips to complex fields
- [ ] Included practical examples
- [ ] Added inline help where helpful
- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] Spell-checked content
- [ ] Consistent with other tooltips
- [ ] Accessible (keyboard + screen reader)

---

## 🐛 Common Mistakes

### **Mistake 1: Forgetting htmlFor**
```tsx
// ❌ Wrong - Label not linked
<FieldLabel label="Amount" required helpText="..." />
<Input id="amount" />

// ✅ Correct - Properly linked
<FieldLabel 
  label="Amount" 
  required 
  htmlFor="amount"
  helpText="..." 
/>
<Input id="amount" />
```

---

### **Mistake 2: Tooltip Too Long**
```tsx
// ❌ Wrong - Too much text
helpText="This field is used to configure the escalation 
matrix for the approval workflow system which determines 
how transactions are routed to the appropriate checkers 
based on various criteria including amount ranges..."

// ✅ Correct - Concise
helpText="Configure approval routing based on amount ranges"
```

---

### **Mistake 3: Missing Required Indicator**
```tsx
// ❌ Wrong - No asterisk
<FieldLabel label="Amount" helpText="..." />

// ✅ Correct - Shows required
<FieldLabel label="Amount" required helpText="..." />
```

---

## ⚡ Performance Tips

1. **Keep content simple** - Avoid heavy JSX in tooltips
2. **Don't nest tooltips** - One per component
3. **Use consistent sizing** - Mostly `sm` size
4. **Lazy load if needed** - For very long content

---

## 🔍 Debugging

### **Tooltip Not Showing?**

Check:
```tsx
// 1. Is Tooltip component wrapped?
<Tooltip> ✅
  <TooltipTrigger>...</TooltipTrigger>
  <TooltipContent>...</TooltipContent>
</Tooltip>

// 2. Is content empty?
content="" ❌
content="Help text" ✅

// 3. Is trigger interactive?
<div> ❌
<button> ✅
```

### **Tooltip Position Wrong?**

```tsx
// Try different sides
side="top"    // Try this
side="bottom" // Or this
side="right"  // Or this
```

### **Content Overflowing?**

```tsx
// Use max-width
<TooltipContent className="max-w-xs">
  ...long content...
</TooltipContent>
```

---

## 📞 Need Help?

**Documentation:**
- `/TOOLTIPS_HELP_SYSTEM.md` - Full guide
- `/TOOLTIPS_IMPLEMENTATION_SUMMARY.md` - Implementation details
- `/components/HelpTooltip.tsx` - Component source

**Examples:**
- `/components/SeriesAuthorizationTab.tsx`
- `/features/authorization/components/MakerEntry.tsx`

**Support:**
- Check existing implementations first
- Follow patterns in this guide
- Test thoroughly before commit

---

## 🎯 Remember

> **Good tooltips are:**
> - **Clear** - Easy to understand
> - **Concise** - Short and sweet
> - **Helpful** - Actually useful
> - **Timely** - Right when needed

---

**Version:** 1.0  
**Last Updated:** Nov 26, 2024  
**Quick Access:** Keep this card handy!
