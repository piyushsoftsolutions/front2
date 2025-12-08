import { useState, useCallback } from 'react';

interface UseConfirmationOptions {
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
}

/**
 * Hook to handle confirmation dialogs
 * Provides state and handlers for confirmation flows
 */
export function useConfirmation(options?: UseConfirmationOptions) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  const requestConfirmation = useCallback((confirmationData?: any) => {
    setData(confirmationData);
    setIsOpen(true);
  }, []);

  const confirm = useCallback(async () => {
    try {
      setIsLoading(true);
      await options?.onConfirm?.();
      setIsOpen(false);
      setData(null);
    } catch (error) {
      console.error('Confirmation error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [options]);

  const cancel = useCallback(() => {
    options?.onCancel?.();
    setIsOpen(false);
    setData(null);
  }, [options]);

  return {
    isOpen,
    isLoading,
    data,
    requestConfirmation,
    confirm,
    cancel,
  };
}
