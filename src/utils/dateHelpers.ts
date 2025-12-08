/**
 * Date Helper Functions
 * 
 * These helpers prevent timezone-related date shifts when working with date inputs
 */

/**
 * Converts a date string (YYYY-MM-DD) to a Date object without timezone shifts
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns Date object or undefined
 */
export function parseLocalDate(dateString: string | undefined | null): Date | undefined {
  if (!dateString) return undefined;
  
  // Handle empty strings
  if (typeof dateString === 'string' && dateString.trim() === '') return undefined;
  
  // Split the date string and create a date in local timezone
  const parts = dateString.split('-');
  if (parts.length !== 3) return undefined;
  
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);
  
  if (isNaN(year) || isNaN(month) || isNaN(day)) return undefined;
  
  // Month is 0-indexed in JavaScript Date
  return new Date(year, month - 1, day);
}

/**
 * Converts a Date object to YYYY-MM-DD format without timezone shifts
 * @param date - Date object
 * @returns Date string in YYYY-MM-DD format
 */
export function formatLocalDate(date: Date | undefined | null): string {
  if (!date) return '';
  
  // Ensure we have a valid Date object
  if (!(date instanceof Date) || isNaN(date.getTime())) return '';
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
}

/**
 * Gets today's date in YYYY-MM-DD format
 * @returns Today's date string
 */
export function getTodayString(): string {
  return formatLocalDate(new Date());
}

/**
 * Adds days to a date without timezone shifts
 * @param date - Starting date
 * @param days - Number of days to add (can be negative)
 * @returns New Date object
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Formats a date for display (e.g., "15 Jan 2024")
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns Formatted date string
 */
export function formatDisplayDate(dateString: string | undefined | null): string {
  const date = parseLocalDate(dateString);
  if (!date) return '';
  
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}