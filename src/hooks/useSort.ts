import { useState, useMemo } from 'react';

type SortDirection = 'asc' | 'desc' | null;

interface UseSortProps<T> {
  data: T[];
  initialSortKey?: keyof T;
  initialSortDirection?: SortDirection;
}

/**
 * Hook to handle sorting data
 * Supports ascending/descending sorting by any key
 */
export function useSort<T>({
  data,
  initialSortKey,
  initialSortDirection = 'asc',
}: UseSortProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(initialSortKey || null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(initialSortDirection);

  const sortedData = useMemo(() => {
    if (!sortKey || !sortDirection) {
      return data;
    }

    const sorted = [...data].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (aValue === bValue) return 0;

      let comparison = 0;

      // Handle different types
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      } else if (aValue instanceof Date && bValue instanceof Date) {
        comparison = aValue.getTime() - bValue.getTime();
      } else {
        // Fallback: convert to string
        comparison = String(aValue).localeCompare(String(bValue));
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [data, sortKey, sortDirection]);

  const toggleSort = (key: keyof T) => {
    if (sortKey === key) {
      // Toggle direction or clear sort
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortKey(null);
        setSortDirection(null);
      }
    } else {
      // Set new sort key
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const clearSort = () => {
    setSortKey(null);
    setSortDirection(null);
  };

  return {
    sortedData,
    sortKey,
    sortDirection,
    toggleSort,
    setSortKey,
    setSortDirection,
    clearSort,
    isSorted: sortKey !== null,
  };
}
