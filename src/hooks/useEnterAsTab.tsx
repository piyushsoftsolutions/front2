import { useEffect } from 'react';

interface UseEnterAsTabOptions {
  /**
   * Whether to enable Enter as Tab functionality
   * @default true
   */
  enabled?: boolean;
  
  /**
   * CSS selector for the container to apply this behavior to
   * @default 'form' - applies to all forms
   */
  containerSelector?: string;
  
  /**
   * Elements to exclude from Enter as Tab behavior
   * @default ['TEXTAREA', 'BUTTON']
   */
  excludeElements?: string[];
  
  /**
   * Additional class names to exclude
   * @default ['autocomplete', 'combobox']
   */
  excludeClasses?: string[];
}

/**
 * Hook that makes Enter key behave like Tab key for form navigation
 * Perfect for accounting/ERP systems where data entry operators prefer Enter
 * 
 * @example
 * // Use in a form component
 * function InvoiceForm() {
 *   useEnterAsTab(); // Enables Enter as Tab for this form
 *   return <form>...</form>
 * }
 * 
 * @example
 * // Use globally in App.tsx
 * function App() {
 *   useEnterAsTab({ containerSelector: 'body' }); // Works everywhere
 *   return <div>...</div>
 * }
 */
export function useEnterAsTab(options: UseEnterAsTabOptions = {}) {
  const {
    enabled = true,
    containerSelector = 'form',
    excludeElements = ['TEXTAREA', 'BUTTON'],
    excludeClasses = ['no-enter-tab'],
  } = options;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle Enter key
      if (e.key !== 'Enter') return;

      const target = e.target as HTMLElement;
      
      // Skip if target is not an input element
      if (!target || !(target instanceof HTMLElement)) return;

      // Get the tag name
      const tagName = target.tagName.toUpperCase();

      // Exclude specific elements (textarea, button, etc.)
      if (excludeElements.includes(tagName)) {
        return;
      }

      // Exclude elements with specific classes
      const hasExcludedClass = excludeClasses.some(className => 
        target.classList.contains(className)
      );
      if (hasExcludedClass) {
        return;
      }

      // Exclude if target has data-no-enter-tab attribute
      if (target.hasAttribute('data-no-enter-tab')) {
        return;
      }

      // Exclude if in autocomplete/combobox (role attribute)
      const role = target.getAttribute('role');
      if (role === 'combobox' || role === 'listbox') {
        return;
      }

      // Exclude if autocomplete dropdown is open
      // Check for aria-expanded attribute
      const ariaExpanded = target.getAttribute('aria-expanded');
      if (ariaExpanded === 'true') {
        return;
      }

      // Check if a popover/dropdown is open nearby
      const parentPopover = target.closest('[data-radix-popper-content-wrapper]');
      if (parentPopover) {
        // If we're inside a popover (like calendar), don't move focus
        return;
      }
      
      // IMPORTANT: Check if there's an autocomplete dropdown open
      // Look for the dropdown div that appears when autocomplete is active
      const parentContainer = target.closest('div');
      if (parentContainer) {
        // Check if there's an open dropdown (Command component) as a sibling or child
        const dropdown = parentContainer.querySelector('.absolute.z-50');
        if (dropdown && dropdown instanceof HTMLElement) {
          // Dropdown is visible, don't intercept Enter
          return;
        }
      }

      // Prevent default Enter behavior (form submission)
      e.preventDefault();

      // Find all focusable elements in the form/container
      const container = target.closest(containerSelector) || document.body;
      const focusableElements = container.querySelectorAll<HTMLElement>(
        'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), ' +
        'select:not([disabled]):not([tabindex="-1"]), ' +
        'textarea:not([disabled]):not([tabindex="-1"]), ' +
        'button:not([disabled]):not([tabindex="-1"]):not([type="submit"]), ' +
        '[contenteditable]:not([tabindex="-1"]), ' +
        '[tabindex]:not([tabindex="-1"])'
      );

      const focusableArray = Array.from(focusableElements);
      const currentIndex = focusableArray.indexOf(target);

      if (currentIndex === -1) return;

      // Find next focusable element
      let nextIndex = currentIndex + 1;
      
      // Loop to find next valid element (skip hidden/invisible ones)
      while (nextIndex < focusableArray.length) {
        const nextElement = focusableArray[nextIndex];
        
        // Check if element is visible
        if (
          nextElement.offsetParent !== null && // Element is visible
          !nextElement.hasAttribute('data-no-enter-tab') // Not excluded
        ) {
          nextElement.focus();
          
          // If it's an input, select all text for easy replacement
          if (nextElement instanceof HTMLInputElement && 
              nextElement.type !== 'checkbox' && 
              nextElement.type !== 'radio') {
            nextElement.select();
          }
          
          break;
        }
        
        nextIndex++;
      }

      // If we reached the end, optionally wrap to first element
      // (Uncomment if you want circular navigation)
      // if (nextIndex >= focusableArray.length && focusableArray.length > 0) {
      //   const firstElement = focusableArray[0];
      //   firstElement.focus();
      //   if (firstElement instanceof HTMLInputElement) {
      //     firstElement.select();
      //   }
      // }
    };

    // Add event listener to document or specific container
    if (containerSelector === 'body' || containerSelector === 'document') {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    } else {
      // For form or specific containers, we need to use event delegation
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [enabled, containerSelector, excludeElements, excludeClasses]);
}

/**
 * HOC to add Enter as Tab functionality to any component
 * 
 * @example
 * export default withEnterAsTab(InvoiceForm);
 */
export function withEnterAsTab<P extends object>(
  Component: React.ComponentType<P>,
  options?: UseEnterAsTabOptions
) {
  return function ComponentWithEnterAsTab(props: P) {
    useEnterAsTab(options);
    return <Component {...props} />;
  };
}