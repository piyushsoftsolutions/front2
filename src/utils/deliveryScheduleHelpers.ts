import type { EnhancedLineItem, DeliverySchedule } from '../components/EnhancedLineItems';

/**
 * Check if an order has any delivery schedules
 */
export function hasDeliverySchedules(items: EnhancedLineItem[]): boolean {
  return items.some(item => item.deliverySchedules && item.deliverySchedules.length > 0);
}

/**
 * Get total number of delivery schedules across all items
 */
export function getTotalScheduleCount(items: EnhancedLineItem[]): number {
  return items.reduce((total, item) => {
    return total + (item.deliverySchedules?.length || 0);
  }, 0);
}

/**
 * Get delivery schedule statistics
 */
export function getScheduleStats(items: EnhancedLineItem[]) {
  const allSchedules: DeliverySchedule[] = [];
  
  items.forEach(item => {
    if (item.deliverySchedules) {
      allSchedules.push(...item.deliverySchedules);
    }
  });

  const total = allSchedules.length;
  const pending = allSchedules.filter(s => s.status === 'pending' || !s.status).length;
  const partial = allSchedules.filter(s => s.status === 'partial').length;
  const delivered = allSchedules.filter(s => s.status === 'delivered').length;

  return {
    total,
    pending,
    partial,
    delivered,
  };
}

/**
 * Get next upcoming delivery date
 */
export function getNextDeliveryDate(items: EnhancedLineItem[]): Date | null {
  const allSchedules: DeliverySchedule[] = [];
  
  items.forEach(item => {
    if (item.deliverySchedules) {
      allSchedules.push(...item.deliverySchedules);
    }
  });

  // Filter pending/partial schedules and sort by date
  const upcomingSchedules = allSchedules
    .filter(s => s.status !== 'delivered')
    .map(s => new Date(s.deliveryDate))
    .sort((a, b) => a.getTime() - b.getTime());

  return upcomingSchedules.length > 0 ? upcomingSchedules[0] : null;
}

/**
 * Check if any delivery is overdue
 */
export function hasOverdueDeliveries(items: EnhancedLineItem[]): boolean {
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const allSchedules: DeliverySchedule[] = [];
  
  items.forEach(item => {
    if (item.deliverySchedules) {
      allSchedules.push(...item.deliverySchedules);
    }
  });

  return allSchedules.some(schedule => {
    if (schedule.status === 'delivered') return false;
    const deliveryDate = new Date(schedule.deliveryDate);
    deliveryDate.setHours(0, 0, 0, 0);
    return deliveryDate < now;
  });
}

/**
 * Get formatted delivery schedule summary for display
 */
export function getDeliveryScheduleSummary(items: EnhancedLineItem[]): string {
  const stats = getScheduleStats(items);
  
  if (stats.total === 0) {
    return 'No delivery schedules';
  }

  const parts: string[] = [];
  
  if (stats.delivered > 0) {
    parts.push(`${stats.delivered} delivered`);
  }
  
  if (stats.partial > 0) {
    parts.push(`${stats.partial} partial`);
  }
  
  if (stats.pending > 0) {
    parts.push(`${stats.pending} pending`);
  }

  return `${stats.total} schedule${stats.total > 1 ? 's' : ''}: ${parts.join(', ')}`;
}
