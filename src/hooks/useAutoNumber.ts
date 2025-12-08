import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface AutoNumberOptions {
  type: string;
  companyId?: string;
  divisionId?: string;
  financialYear?: string;
  enabled?: boolean; // Whether to fetch automatically
}

interface AutoNumberResult {
  number: string | null;
  sequence: number;
  prefix: string;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook to get auto-generated document number
 * Usage:
 *   const { number, isLoading } = useAutoNumber({ type: 'purchase-order', enabled: true });
 */
export function useAutoNumber(options: AutoNumberOptions): AutoNumberResult {
  const { type, companyId, divisionId, financialYear, enabled = true } = options;
  const [number, setNumber] = useState<string | null>(null);
  const [sequence, setSequence] = useState<number>(0);
  const [prefix, setPrefix] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNumber = async () => {
    if (!enabled) return;
    
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (companyId) params.append('companyId', companyId);
      if (divisionId) params.append('divisionId', divisionId);
      if (financialYear) params.append('financialYear', financialYear);

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-422fadbf/api/numbering/next/${type}?${params.toString()}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch number: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success && result.data) {
        setNumber(result.data.number);
        setSequence(result.data.sequence);
        setPrefix(result.data.prefix);
      } else {
        throw new Error(result.error || 'Failed to fetch number');
      }
    } catch (err: any) {
      console.error('Auto number error:', err);
      setError(err.message || 'Failed to fetch auto number');
      // Fallback to timestamp-based number
      const fallbackNumber = `${type.toUpperCase().slice(0, 3)}-${Date.now().toString().slice(-6)}`;
      setNumber(fallbackNumber);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (enabled) {
      fetchNumber();
    }
  }, [type, companyId, divisionId, financialYear, enabled]);

  return {
    number,
    sequence,
    prefix,
    isLoading,
    error,
    refetch: fetchNumber,
  };
}

/**
 * Function to get next number (for use outside React components)
 */
export async function getNextNumber(
  type: string,
  options?: {
    companyId?: string;
    divisionId?: string;
    financialYear?: string;
  }
): Promise<string> {
  try {
    const params = new URLSearchParams();
    if (options?.companyId) params.append('companyId', options.companyId);
    if (options?.divisionId) params.append('divisionId', options.divisionId);
    if (options?.financialYear) params.append('financialYear', options.financialYear);

    const response = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-422fadbf/api/numbering/next/${type}?${params.toString()}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch number: ${response.statusText}`);
    }

    const result = await response.json();

    if (result.success && result.data) {
      return result.data.number;
    } else {
      throw new Error(result.error || 'Failed to fetch number');
    }
  } catch (error: any) {
    console.error('Auto number error:', error);
    // Fallback to timestamp-based number
    return `${type.toUpperCase().slice(0, 3)}-${Date.now().toString().slice(-6)}`;
  }
}
