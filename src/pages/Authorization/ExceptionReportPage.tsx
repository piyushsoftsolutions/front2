/**
 * Exception Report Page - Track problematic authorizations
 */

import { ExceptionReport } from '../../features/authorization';

export default function ExceptionReportPage() {
  return (
    <div className="container mx-auto py-6 px-4">
      <div className="mb-6">
        <h1 className="text-3xl text-saffron mb-2">Exception Report</h1>
        <p className="text-muted-foreground">
          Track rejected, overdue, and problematic authorization requests
        </p>
      </div>

      <ExceptionReport />
    </div>
  );
}
