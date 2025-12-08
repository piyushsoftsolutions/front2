/**
 * Admin Authorization Page - Settings and Configuration
 */

import { AdminAuthorizationSettings } from '../../features/authorization';

export default function AdminAuthorizationPage() {
  return (
    <div className="container mx-auto py-6 px-4">
      <div className="mb-6">
        <h1 className="text-3xl text-saffron mb-2">Authorization Settings</h1>
        <p className="text-muted-foreground">
          Configure approval limits, auto-posting rules, and authorization policies
        </p>
      </div>

      <AdminAuthorizationSettings />
    </div>
  );
}
