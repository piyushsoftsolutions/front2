/**
 * Audit Log Page - Complete authorization history
 */

import { AuditLog } from '../../features/authorization';

export default function AuditLogPage() {
  return (
    <div className="container mx-auto py-6 px-4">
      <div className="mb-6">
        <h1 className="text-3xl text-saffron mb-2">Authorization Audit Log</h1>
        <p className="text-muted-foreground">
          Complete audit trail of all authorization activities for compliance and tracking
        </p>
      </div>

      <AuditLog />
    </div>
  );
}
