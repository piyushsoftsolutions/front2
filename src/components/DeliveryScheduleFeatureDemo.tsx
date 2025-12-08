import { useState } from 'react';
import { Calendar, Package, TrendingUp, CheckCircle, Info, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { DeliveryScheduleDialog } from './DeliveryScheduleDialog';
import { DeliveryScheduleSummary } from './DeliveryScheduleSummary';
import type { EnhancedLineItem } from './EnhancedLineItems';

/**
 * Demo component showcasing the Delivery Schedule feature
 * This can be used in help documentation or as a feature showcase
 */
export function DeliveryScheduleFeatureDemo() {
  const [showDialog, setShowDialog] = useState(false);
  const [demoItems, setDemoItems] = useState<EnhancedLineItem[]>([
    {
      id: '1',
      description: 'Cotton Trouser - Size 32',
      quantity: 500,
      unit: 'pcs',
      rate: 450,
      amount: 225000,
      deliverySchedules: [
        {
          id: 'ds-1',
          deliveryDate: '2025-12-15',
          quantity: 200,
          status: 'pending',
          deliveredQuantity: 0,
        },
        {
          id: 'ds-2',
          deliveryDate: '2025-12-22',
          quantity: 300,
          status: 'pending',
          deliveredQuantity: 0,
        },
      ],
    },
    {
      id: '2',
      description: 'Polyester Fabric - Blue',
      quantity: 1000,
      unit: 'meters',
      rate: 120,
      amount: 120000,
      deliverySchedules: [
        {
          id: 'ds-3',
          deliveryDate: '2025-12-10',
          quantity: 500,
          status: 'delivered',
          deliveredQuantity: 500,
        },
        {
          id: 'ds-4',
          deliveryDate: '2025-12-20',
          quantity: 500,
          status: 'pending',
          deliveredQuantity: 0,
        },
      ],
    },
  ]);

  const handleSaveSchedules = (schedules: any[]) => {
    // Demo save functionality
    console.log('Schedules saved:', schedules);
    setShowDialog(false);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Calendar className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">Delivery Schedule Feature</h1>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Manage multiple delivery dates and quantities for each line item in Sales Orders and Purchase Orders.
          Plan logistics, track deliveries, and improve inventory management.
        </p>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-blue-200 bg-blue-50/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Package className="h-4 w-4 text-blue-600" />
              Multiple Schedules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Set multiple delivery dates with specific quantities for each line item.
            </p>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              Auto Distribute
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Automatically split quantities evenly across multiple delivery dates.
            </p>
          </CardContent>
        </Card>

        <Card className="border-purple-200 bg-purple-50/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-purple-600" />
              Status Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Track pending, partial, and delivered status for each schedule.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Demo Summary */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold text-gray-800">Live Demo - Order with Delivery Schedules</h2>
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Feature Active
          </Badge>
        </div>
        <DeliveryScheduleSummary items={demoItems} />
      </div>

      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-blue-600" />
            How to Use Delivery Schedules
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-semibold">
                1
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Add Line Items</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Create a Sales Order or Purchase Order and add line items as usual with product, quantity, and price.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-semibold">
                2
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Open Schedule Dialog</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Click the <strong>"Delivery Schedule"</strong> button next to any line item to open the scheduling dialog.
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2 text-blue-600"
                  onClick={() => setShowDialog(true)}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Try Demo Dialog
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-semibold">
                3
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Add Schedule Entries</h4>
                <p className="text-sm text-gray-600 mt-1">
                  For each delivery, select a date and enter the quantity. You can add as many schedules as needed.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-semibold">
                4
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Use Auto Distribute (Optional)</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Click <strong>"Auto Distribute"</strong> to automatically create evenly-spaced schedules with equal quantities.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-semibold">
                5
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Save and View</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Save the schedules and see the <strong>"Delivery Schedule Overview"</strong> section appear with a summary of all deliveries.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits */}
      <Card className="border-amber-200 bg-amber-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-700">
            <TrendingUp className="h-5 w-5" />
            Business Benefits
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Better logistics and warehouse planning</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Improved inventory management</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Clear customer/supplier communication</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Track partial deliveries accurately</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Monitor delivery performance</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Production planning alignment</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Demo Dialog */}
      {showDialog && (
        <DeliveryScheduleDialog
          isOpen={showDialog}
          onClose={() => setShowDialog(false)}
          itemDescription="Demo Product - Cotton Trouser"
          totalQuantity={500}
          unit="pcs"
          schedules={[]}
          onSave={handleSaveSchedules}
        />
      )}
    </div>
  );
}
