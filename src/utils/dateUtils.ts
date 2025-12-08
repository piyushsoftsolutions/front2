/**
 * Date utility functions
 * Common date formatting and parsing operations
 */

import { format, parse, isValid, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, subDays, subWeeks, subMonths, subYears, addDays, addMonths, addYears, differenceInDays, differenceInMonths, differenceInYears } from 'date-fns';
import { DATE_FORMAT, DATE_TIME_FORMAT, TIME_FORMAT, MONTH_YEAR_FORMAT } from './constants';

/**
 * Format date to display format (DD/MM/YYYY)
 */
export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return isValid(dateObj) ? format(dateObj, DATE_FORMAT) : '';
}

/**
 * Format date and time to display format (DD/MM/YYYY HH:mm)
 */
export function formatDateTime(date: Date | string | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return isValid(dateObj) ? format(dateObj, DATE_TIME_FORMAT) : '';
}

/**
 * Format time to display format (HH:mm)
 */
export function formatTime(date: Date | string | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return isValid(dateObj) ? format(dateObj, TIME_FORMAT) : '';
}

/**
 * Format date to month-year format (MMM YYYY)
 */
export function formatMonthYear(date: Date | string | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return isValid(dateObj) ? format(dateObj, MONTH_YEAR_FORMAT) : '';
}

/**
 * Parse date string to Date object
 */
export function parseDate(dateString: string, formatString: string = DATE_FORMAT): Date | null {
  if (!dateString) return null;
  const parsed = parse(dateString, formatString, new Date());
  return isValid(parsed) ? parsed : null;
}

/**
 * Get today's date at start of day
 */
export function getToday(): Date {
  return startOfDay(new Date());
}

/**
 * Get yesterday's date
 */
export function getYesterday(): Date {
  return subDays(getToday(), 1);
}

/**
 * Get start and end of current week
 */
export function getCurrentWeek(): { from: Date; to: Date } {
  const now = new Date();
  return {
    from: startOfWeek(now, { weekStartsOn: 1 }), // Monday
    to: endOfWeek(now, { weekStartsOn: 1 }),
  };
}

/**
 * Get start and end of last week
 */
export function getLastWeek(): { from: Date; to: Date } {
  const lastWeek = subWeeks(new Date(), 1);
  return {
    from: startOfWeek(lastWeek, { weekStartsOn: 1 }),
    to: endOfWeek(lastWeek, { weekStartsOn: 1 }),
  };
}

/**
 * Get start and end of current month
 */
export function getCurrentMonth(): { from: Date; to: Date } {
  const now = new Date();
  return {
    from: startOfMonth(now),
    to: endOfMonth(now),
  };
}

/**
 * Get start and end of last month
 */
export function getLastMonth(): { from: Date; to: Date } {
  const lastMonth = subMonths(new Date(), 1);
  return {
    from: startOfMonth(lastMonth),
    to: endOfMonth(lastMonth),
  };
}

/**
 * Get start and end of current year
 */
export function getCurrentYear(): { from: Date; to: Date } {
  const now = new Date();
  return {
    from: startOfYear(now),
    to: endOfYear(now),
  };
}

/**
 * Get start and end of last year
 */
export function getLastYear(): { from: Date; to: Date } {
  const lastYear = subYears(new Date(), 1);
  return {
    from: startOfYear(lastYear),
    to: endOfYear(lastYear),
  };
}

/**
 * Get last N days
 */
export function getLastNDays(days: number): { from: Date; to: Date } {
  const now = new Date();
  return {
    from: subDays(now, days - 1),
    to: now,
  };
}

/**
 * Get financial year (April to March)
 */
export function getCurrentFinancialYear(): { from: Date; to: Date } {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  
  // Financial year starts in April (month 3, 0-indexed)
  const startYear = currentMonth >= 3 ? currentYear : currentYear - 1;
  
  return {
    from: new Date(startYear, 3, 1), // April 1st
    to: new Date(startYear + 1, 2, 31), // March 31st
  };
}

/**
 * Get last financial year
 */
export function getLastFinancialYear(): { from: Date; to: Date } {
  const current = getCurrentFinancialYear();
  return {
    from: subYears(current.from, 1),
    to: subYears(current.to, 1),
  };
}

/**
 * Calculate age from date of birth
 */
export function calculateAge(birthDate: Date | string): number {
  const birth = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
  return differenceInYears(new Date(), birth);
}

/**
 * Calculate days between two dates
 */
export function daysBetween(date1: Date | string, date2: Date | string): number {
  const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
  const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
  return Math.abs(differenceInDays(d1, d2));
}

/**
 * Calculate months between two dates
 */
export function monthsBetween(date1: Date | string, date2: Date | string): number {
  const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
  const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
  return Math.abs(differenceInMonths(d1, d2));
}

/**
 * Check if date is in the past
 */
export function isPast(date: Date | string): boolean {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d < new Date();
}

/**
 * Check if date is in the future
 */
export function isFuture(date: Date | string): boolean {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d > new Date();
}

/**
 * Check if date is today
 */
export function isToday(date: Date | string): boolean {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
}

/**
 * Add days to a date
 */
export function addDaysToDate(date: Date | string, days: number): Date {
  const d = typeof date === 'string' ? new Date(date) : date;
  return addDays(d, days);
}

/**
 * Add months to a date
 */
export function addMonthsToDate(date: Date | string, months: number): Date {
  const d = typeof date === 'string' ? new Date(date) : date;
  return addMonths(d, months);
}

/**
 * Add years to a date
 */
export function addYearsToDate(date: Date | string, years: number): Date {
  const d = typeof date === 'string' ? new Date(date) : date;
  return addYears(d, years);
}

/**
 * Get relative time string (e.g., "2 days ago", "in 3 hours")
 */
export function getRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 60) return 'just now';
  if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
  if (diffHour < 24) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
  if (diffDay < 30) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
  if (diffMonth < 12) return `${diffMonth} month${diffMonth > 1 ? 's' : ''} ago`;
  return `${diffYear} year${diffYear > 1 ? 's' : ''} ago`;
}

/**
 * Format date range for display
 */
export function formatDateRange(from: Date | string | null, to: Date | string | null): string {
  if (!from && !to) return '';
  if (!to) return formatDate(from);
  if (!from) return formatDate(to);
  
  return `${formatDate(from)} - ${formatDate(to)}`;
}

/**
 * Convert date to ISO string for API
 */
export function toISOString(date: Date | string | null): string | null {
  if (!date) return null;
  const d = typeof date === 'string' ? new Date(date) : date;
  return isValid(d) ? d.toISOString() : null;
}

/**
 * Get quarter from date
 */
export function getQuarter(date: Date | string): number {
  const d = typeof date === 'string' ? new Date(date) : date;
  return Math.floor(d.getMonth() / 3) + 1;
}

/**
 * Get financial quarter (April-based)
 */
export function getFinancialQuarter(date: Date | string): number {
  const d = typeof date === 'string' ? new Date(date) : date;
  const month = d.getMonth();
  
  // Financial year quarters:
  // Q1: Apr, May, Jun (3, 4, 5)
  // Q2: Jul, Aug, Sep (6, 7, 8)
  // Q3: Oct, Nov, Dec (9, 10, 11)
  // Q4: Jan, Feb, Mar (0, 1, 2)
  
  if (month >= 3 && month <= 5) return 1;
  if (month >= 6 && month <= 8) return 2;
  if (month >= 9 && month <= 11) return 3;
  return 4;
}

/**
 * Parse financial year string (e.g., "2024-25") to date range
 * Financial year runs from April 1st to March 31st
 */
export function parseFinancialYear(financialYear: string): { from: Date; to: Date } {
  // Parse string like "2024-25" to get start year
  const [startYearStr] = financialYear.split('-');
  const startYear = parseInt(startYearStr, 10);
  
  return {
    from: new Date(startYear, 3, 1), // April 1st of start year
    to: new Date(startYear + 1, 2, 31, 23, 59, 59), // March 31st of next year
  };
}

/**
 * Format financial year from date range
 */
export function formatFinancialYear(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const currentYear = d.getFullYear();
  const currentMonth = d.getMonth();
  
  // Financial year starts in April (month 3, 0-indexed)
  const startYear = currentMonth >= 3 ? currentYear : currentYear - 1;
  const endYear = startYear + 1;
  
  return `${startYear}-${endYear.toString().slice(-2)}`;
}

/**
 * Check if date is within financial year
 */
export function isWithinFinancialYear(date: Date | string, financialYear: string): boolean {
  const d = typeof date === 'string' ? new Date(date) : date;
  const { from, to } = parseFinancialYear(financialYear);
  
  return d >= from && d <= to;
}