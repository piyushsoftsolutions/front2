/**
 * Delivery Schedule Feature - Implementation Guide
 * 
 * This component demonstrates how the delivery schedule functionality works
 * for both Sales Orders and Purchase Orders in SmartKhata ERP.
 * 
 * FEATURES:
 * =========
 * 1. Add multiple delivery schedules per line item
 * 2. Track delivery dates and quantities
 * 3. Monitor delivery status (pending, partial, delivered)
 * 4. Auto-distribute quantities across schedules
 * 5. Validate that scheduled quantities match line item quantity
 * 6. Visual summary of all delivery schedules
 * 7. Badges showing schedule count and status
 * 
 * USAGE IN SALES ORDER:
 * ====================
 * 1. Create/Edit a Sales Order
 * 2. Add line items as usual
 * 3. Click "Delivery Schedule" button on any line item
 * 4. Add delivery schedules with dates and quantities
 * 5. Use "Auto Distribute" to evenly split quantities
 * 6. Save schedules - they are stored with the line item
 * 7. View "Delivery Schedule Overview" section below line items
 * 
 * USAGE IN PURCHASE ORDER:
 * =======================
 * Same as Sales Order - the functionality is identical
 * 
 * DATA STRUCTURE:
 * ==============
 * Each line item can have an array of delivery schedules:
 * 
 * deliverySchedules: [
 *   {
 *     id: "unique-id",
 *     deliveryDate: "2025-12-01",
 *     quantity: 100,
 *     status: "pending" | "partial" | "delivered",
 *     deliveredQuantity: 0
 *   }
 * ]
 * 
 * COMPONENTS:
 * ==========
 * 1. DeliveryScheduleDialog - Main dialog for managing schedules
 * 2. DeliveryScheduleSummary - Overview card showing all schedules
 * 3. DeliveryScheduleBadge - Badge for list views
 * 
 * VALIDATION:
 * ==========
 * - Delivery dates are required
 * - Quantities must be greater than 0
 * - Total scheduled quantity must equal line item quantity
 * - Duplicate dates are allowed (for split deliveries on same day)
 * 
 * BENEFITS:
 * ========
 * - Track partial deliveries
 * - Plan logistics in advance
 * - Monitor delivery performance
 * - Improve inventory planning
 * - Better customer/supplier communication
 */

import { Calendar, Package, TrendingUp, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function DeliveryScheduleExample() {
  return (
    <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-700">
          <Calendar className="h-5 w-5" />
          Delivery Schedule Feature Guide
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-4 w-4 text-blue-600" />
              <h4 className="font-medium">For Sales Orders</h4>
            </div>
            <ul className="text-sm text-gray-600 space-y-1 ml-6 list-disc">
              <li>Schedule deliveries to customers</li>
              <li>Track multiple dispatch dates</li>
              <li>Monitor fulfillment status</li>
              <li>Plan warehouse operations</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <h4 className="font-medium">For Purchase Orders</h4>
            </div>
            <ul className="text-sm text-gray-600 space-y-1 ml-6 list-disc">
              <li>Schedule supplier deliveries</li>
              <li>Track expected receipt dates</li>
              <li>Monitor incoming inventory</li>
              <li>Plan production schedules</li>
            </ul>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <h4 className="font-medium text-green-700">Implementation Status</h4>
          </div>
          <p className="text-sm text-green-600">
            ✓ Fully integrated in Sales Orders<br />
            ✓ Fully integrated in Purchase Orders<br />
            ✓ Visual summaries and badges<br />
            ✓ Auto-distribute functionality<br />
            ✓ Status tracking (pending/partial/delivered)
          </p>
        </div>

        <div className="text-xs text-gray-500 mt-4 p-3 bg-gray-50 rounded">
          <strong>How to Use:</strong> When adding line items to an order, click the "Delivery Schedule" 
          button next to any item to set up multiple delivery dates with specific quantities. The system 
          will validate that the total scheduled quantity matches the line item quantity.
        </div>
      </CardContent>
    </Card>
  );
}
