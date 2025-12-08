import { useState, useMemo } from 'react';

interface UseFilterProps<T> {
  data: T[];
  filterFn?: (item: T, query: string) => boolean;
}

/**
 * Hook to handle filtering/searching through data
 * Supports custom filter functions or default string matching
 */
export function useFilter<T>({ data, filterFn }: UseFilterProps<T>) {
  const [filterQuery, setFilterQuery] = useState('');

  const filteredData = useMemo(() => {
    if (!filterQuery.trim()) {
      return data;
    }

    if (filterFn) {
      return data.filter((item) => filterFn(item, filterQuery));
    }

    // Default filter: search through all string values
    const query = filterQuery.toLowerCase();
    return data.filter((item) => {
      return Object.values(item as any).some((value) => {
        if (typeof value === 'string') {
          return value.toLowerCase().includes(query);
        }
        if (typeof value === 'number') {
          return value.toString().includes(query);
        }
        return false;
      });
    });
  }, [data, filterQuery, filterFn]);

  const clearFilter = () => {
    setFilterQuery('');
  };

  return {
    filterQuery,
    setFilterQuery,
    filteredData,
    clearFilter,
    isFiltered: filterQuery.trim().length > 0,
    resultCount: filteredData.length,
  };
}
