/**
 * Notifications Page - Authorization notifications center
 */

import { AuthorizationNotifications } from '../../features/authorization';

export default function NotificationsPage() {
  const userId = 'user-001'; // TODO: Get from auth context

  return (
    <div className="container mx-auto py-6 px-4">
      <div className="mb-6">
        <h1 className="text-3xl text-saffron mb-2">Authorization Notifications</h1>
        <p className="text-muted-foreground">
          Stay updated on your authorization requests and approvals
        </p>
      </div>

      <AuthorizationNotifications userId={userId} />
    </div>
  );
}
