import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export interface NumberingSeries {
  id: string;
  description: string;
  book: string;
  type: 'Auto' | 'Manual';
  startNo: number;
  endNo: number;
  currentNo: number;
  restart: 'Daily' | 'Monthly' | 'Yearly' | 'Never';
  lockDate?: string;
  active: boolean;
  division: string;
  items: 'With Packing' | 'Without Packing' | 'Both';
  cashCredit: 'Cash Only' | 'Credit Only' | 'Both';
  moduleType: string;
}

interface UseNumberingSeriesOptions {
  moduleType: string; // e.g., 'purchase', 'sales-invoice', etc.
  divisionId?: string;
  enabled?: boolean;
}

interface UseNumberingSeriesResult {
  series: NumberingSeries[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  getNextNumber: (seriesId: string) => Promise<string | null>;
}

/**
 * Hook to get available numbering series for a module
 * Usage:
 *   const { series, getNextNumber } = useNumberingSeries({ moduleType: 'purchase' });
 */
export function useNumberingSeries(options: UseNumberingSeriesOptions): UseNumberingSeriesResult {
  const { moduleType, divisionId, enabled = true } = options;
  const [series, setSeries] = useState<NumberingSeries[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSeries = async () => {
    if (!enabled) return;
    
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      params.append('moduleType', moduleType);
      if (divisionId) params.append('divisionId', divisionId);

      const url = `https://${projectId}.supabase.co/functions/v1/make-server-422fadbf/api/numbering/series?${params.toString()}`;
      console.log(`🔍 [useNumberingSeries] Fetching series for moduleType: "${moduleType}"`, { url, divisionId });

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        // Don't throw on 404 - just means no series configured
        if (response.status === 404) {
          console.warn(`⚠️ [useNumberingSeries] No series configured for "${moduleType}"`);
          setSeries([]);
          return;
        }
        
        // For other errors, warn but don't crash
        console.warn(`⚠️ [useNumberingSeries] API error for "${moduleType}":`, response.statusText);
        setError(`Unable to load numbering series: ${response.statusText}`);
        setSeries([]);
        return;
      }

      const result = await response.json();
      console.log(`📊 [useNumberingSeries] Response for "${moduleType}":`, result);

      if (result.success && result.data) {
        console.log(`✅ [useNumberingSeries] Found ${result.data.length} series for "${moduleType}"`);
        setSeries(result.data);
      } else {
        console.warn(`⚠️ [useNumberingSeries] No data in response for "${moduleType}"`);
        setSeries([]);
      }
    } catch (err: any) {
      // Catch network errors and other exceptions WITHOUT crashing
      console.error(`❌ [useNumberingSeries] Exception fetching series for "${moduleType}":`, err);
      
      // Set error state but don't crash the app
      const errorMsg = err.message || 'Failed to fetch numbering series';
      setError(errorMsg);
      setSeries([]);
      
      // Show a non-intrusive warning
      console.warn(`⚠️ User can still enter number manually for "${moduleType}"`);
    } finally {
      setIsLoading(false);
    }
  };

  const getNextNumber = async (seriesId: string): Promise<string | null> => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-422fadbf/api/numbering/series/next?seriesId=${seriesId}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to get next number: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success && result.data) {
        if (result.data.type === 'Manual') {
          return null; // Manual entry required
        }
        return result.data.number;
      } else {
        throw new Error(result.error || 'Failed to get next number');
      }
    } catch (err: any) {
      console.error('Get next number error:', err);
      throw err;
    }
  };

  useEffect(() => {
    if (enabled) {
      fetchSeries();
    }
  }, [moduleType, divisionId, enabled]);

  return {
    series,
    isLoading,
    error,
    refetch: fetchSeries,
    getNextNumber,
  };
}

/**
 * Function to save a numbering series (for use in settings)
 */
export async function saveNumberingSeries(series: NumberingSeries): Promise<void> {
  try {
    const response = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-422fadbf/api/numbering/series`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(series),
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to save numbering series: ${response.statusText}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.error || 'Failed to save numbering series');
    }
  } catch (error: any) {
    console.error('Save numbering series error:', error);
    throw error;
  }
}

/**
 * Function to delete a numbering series
 */
export async function deleteNumberingSeries(seriesId: string): Promise<void> {
  try {
    const response = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-422fadbf/api/numbering/series/${seriesId}`,
      {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to delete numbering series: ${response.statusText}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.error || 'Failed to delete numbering series');
    }
  } catch (error: any) {
    console.error('Delete numbering series error:', error);
    throw error;
  }
}