import { Calendar, Package, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import type { EnhancedLineItem, DeliverySchedule } from './EnhancedLineItems';

interface DeliveryScheduleSummaryProps {
  items: EnhancedLineItem[];
}

export function DeliveryScheduleSummary({ items }: DeliveryScheduleSummaryProps) {
  // Filter items that have delivery schedules
  const itemsWithSchedules = items.filter(item => item.deliverySchedules && item.deliverySchedules.length > 0);

  if (itemsWithSchedules.length === 0) {
    return null;
  }

  // Flatten all schedules with item info
  const allSchedules = itemsWithSchedules.flatMap(item => 
    (item.deliverySchedules || []).map(schedule => ({
      ...schedule,
      itemDescription: item.description,
      unit: item.unit,
    }))
  ).sort((a, b) => new Date(a.deliveryDate).getTime() - new Date(b.deliveryDate).getTime());

  const totalSchedules = allSchedules.length;
  const pendingSchedules = allSchedules.filter(s => s.status === 'pending' || !s.status).length;
  const partialSchedules = allSchedules.filter(s => s.status === 'partial').length;
  const deliveredSchedules = allSchedules.filter(s => s.status === 'delivered').length;

  return (
    <Card className="border-blue-200 bg-blue-50/30">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calendar className="h-5 w-5 text-blue-600" />
          Delivery Schedule Overview
          <Badge variant="secondary" className="ml-2">
            {totalSchedules} Schedule{totalSchedules > 1 ? 's' : ''}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-white p-3 rounded-lg border text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
              <Package className="h-3 w-3" />
              Total
            </div>
            <div className="text-xl font-semibold">{totalSchedules}</div>
          </div>
          
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-blue-600 mb-1">
              <Clock className="h-3 w-3" />
              Pending
            </div>
            <div className="text-xl font-semibold text-blue-700">{pendingSchedules}</div>
          </div>
          
          <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-yellow-600 mb-1">
              <AlertCircle className="h-3 w-3" />
              Partial
            </div>
            <div className="text-xl font-semibold text-yellow-700">{partialSchedules}</div>
          </div>
          
          <div className="bg-green-50 p-3 rounded-lg border border-green-200 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-green-600 mb-1">
              <CheckCircle className="h-3 w-3" />
              Delivered
            </div>
            <div className="text-xl font-semibold text-green-700">{deliveredSchedules}</div>
          </div>
        </div>

        {/* Schedule List */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Upcoming Deliveries</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {allSchedules.map((schedule, index) => (
              <div
                key={schedule.id || index}
                className="bg-white p-3 rounded-lg border hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="h-3.5 w-3.5 text-blue-600" />
                      <span className="font-medium text-sm">
                        {new Date(schedule.deliveryDate).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          weekday: 'short',
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 ml-5">{schedule.itemDescription}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="font-semibold text-sm">
                        {schedule.quantity} {schedule.unit}
                      </div>
                      {schedule.deliveredQuantity !== undefined && schedule.deliveredQuantity > 0 && (
                        <div className="text-xs text-green-600">
                          {schedule.deliveredQuantity} delivered
                        </div>
                      )}
                    </div>
                    
                    <Badge
                      variant={
                        schedule.status === 'delivered' ? 'default' :
                        schedule.status === 'partial' ? 'secondary' :
                        'outline'
                      }
                      className={`${
                        schedule.status === 'delivered' ? 'bg-green-100 text-green-700 border-green-200' :
                        schedule.status === 'partial' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                        'bg-blue-100 text-blue-700 border-blue-200'
                      }`}
                    >
                      {schedule.status || 'pending'}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Items with Schedules */}
        <div className="border-t pt-3">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Items with Delivery Schedules</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {itemsWithSchedules.map((item, index) => (
              <div key={item.id || index} className="bg-white p-2 rounded border text-xs">
                <div className="font-medium text-gray-700 truncate">{item.description}</div>
                <div className="flex items-center justify-between mt-1 text-muted-foreground">
                  <span>Total Qty: {item.quantity} {item.unit}</span>
                  <Badge variant="outline" className="text-xs">
                    {item.deliverySchedules?.length} schedule{(item.deliverySchedules?.length || 0) > 1 ? 's' : ''}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
