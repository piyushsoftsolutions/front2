import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form@7.55.0';

/**
 * Hook to persist form data in localStorage
 * Automatically saves and restores form state
 */
export function useFormPersist<T extends Record<string, any>>(
  formKey: string,
  form: UseFormReturn<T>,
  options?: {
    exclude?: (keyof T)[];
    onRestore?: (data: T) => void;
  }
) {
  const { watch, reset } = form;

  // Restore form data on mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(`form_${formKey}`);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        
        // Exclude specified fields
        if (options?.exclude) {
          options.exclude.forEach((key) => {
            delete parsedData[key];
          });
        }

        reset(parsedData);
        options?.onRestore?.(parsedData);
      }
    } catch (error) {
      console.error(`Error restoring form data for "${formKey}":`, error);
    }
  }, [formKey, reset, options]);

  // Save form data on change
  useEffect(() => {
    const subscription = watch((data) => {
      try {
        const dataToSave = { ...data };
        
        // Exclude specified fields
        if (options?.exclude) {
          options.exclude.forEach((key) => {
            delete dataToSave[key];
          });
        }

        localStorage.setItem(`form_${formKey}`, JSON.stringify(dataToSave));
      } catch (error) {
        console.error(`Error saving form data for "${formKey}":`, error);
      }
    });

    return () => subscription.unsubscribe();
  }, [formKey, watch, options]);

  const clearPersistedData = () => {
    localStorage.removeItem(`form_${formKey}`);
  };

  return { clearPersistedData };
}
