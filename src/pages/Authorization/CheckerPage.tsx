/**
 * Checker Page - Approval Dashboard
 */

import { CheckerDashboard } from '../../features/authorization';

export default function CheckerPage() {
  return (
    <div className="container mx-auto py-6 px-4">
      <div className="mb-6">
        <h1 className="text-3xl text-saffron mb-2">Checker Dashboard</h1>
        <p className="text-muted-foreground">
          Review and approve/reject pending authorization requests
        </p>
      </div>

      <CheckerDashboard />
    </div>
  );
}
