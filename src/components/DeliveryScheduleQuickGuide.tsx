import { Calendar, Plus, Package, Sparkles, AlertCircle } from 'lucide-react';

export function DeliveryScheduleQuickGuide() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 text-blue-700 font-medium">
        <Calendar className="h-5 w-5" />
        Delivery Schedule - Quick Guide
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex gap-2">
          <Plus className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <strong className="text-blue-700">Add Schedule:</strong>
            <span className="text-gray-600"> Click "Delivery Schedule" button on any line item</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Package className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <strong className="text-blue-700">Set Quantities:</strong>
            <span className="text-gray-600"> Enter delivery date and quantity for each schedule</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Sparkles className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <strong className="text-blue-700">Auto Distribute:</strong>
            <span className="text-gray-600"> Click "Auto Distribute" to evenly split quantities across multiple dates</span>
          </div>
        </div>

        <div className="flex gap-2">
          <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <strong className="text-amber-700">Validation:</strong>
            <span className="text-gray-600"> Total scheduled quantity should match line item quantity</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded p-3 border border-blue-100 mt-3">
        <div className="text-xs text-gray-600">
          <strong className="text-blue-700">Status Tracking:</strong>
          <ul className="mt-1 ml-4 space-y-0.5 list-disc">
            <li><span className="text-blue-600 font-medium">Pending:</span> Not yet delivered</li>
            <li><span className="text-yellow-600 font-medium">Partial:</span> Partially delivered</li>
            <li><span className="text-green-600 font-medium">Delivered:</span> Fully delivered</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
