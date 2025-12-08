/**
 * Authorization Notifications - Real-time notification center
 */

import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { 
  Bell, 
  CheckCircle,
  XCircle,
  ArrowLeftCircle,
  Clock,
  AlertTriangle,
  Check,
  Trash2
} from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { authorizationApi } from '../api/authorizationApi';
import { AuthorizationNotification } from '../types/authorizationTypes';
import { formatCurrency } from '../../../utils/formatters';

interface AuthorizationNotificationsProps {
  userId: string;
  compact?: boolean;
}

export function AuthorizationNotifications({ userId, compact = false }: AuthorizationNotificationsProps) {
  const [notifications, setNotifications] = useState<AuthorizationNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  useEffect(() => {
    loadNotifications();
    
    // Poll for new notifications every 30 seconds
    const interval = setInterval(loadNotifications, 30000);
    return () => clearInterval(interval);
  }, [userId]);

  const loadNotifications = async () => {
    try {
      const data = await authorizationApi.getNotifications(userId);
      setNotifications(data);
    } catch (error: any) {
      console.error('Failed to load notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await authorizationApi.markNotificationRead(notificationId);
      setNotifications(notifications.map(n => 
        n.id === notificationId ? { ...n, read: true } : n
      ));
    } catch (error: any) {
      toast.error('Failed to mark as read');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await Promise.all(
        notifications
          .filter(n => !n.read)
          .map(n => authorizationApi.markNotificationRead(n.id))
      );
      setNotifications(notifications.map(n => ({ ...n, read: true })));
      toast.success('All notifications marked as read');
    } catch (error: any) {
      toast.error('Failed to mark all as read');
    }
  };

  const getNotificationIcon = (type: AuthorizationNotification['type']) => {
    switch (type) {
      case 'pending_approval':
        return Clock;
      case 'approved':
        return CheckCircle;
      case 'rejected':
        return XCircle;
      case 'sent_back':
        return ArrowLeftCircle;
      case 'overdue':
      case 'escalation':
        return AlertTriangle;
    }
  };

  const getNotificationColor = (type: AuthorizationNotification['type']) => {
    switch (type) {
      case 'pending_approval':
        return 'text-royal-blue';
      case 'approved':
        return 'text-forest-green';
      case 'rejected':
        return 'text-destructive';
      case 'sent_back':
        return 'text-warm-amber';
      case 'overdue':
      case 'escalation':
        return 'text-destructive';
    }
  };

  const getPriorityColor = (priority: AuthorizationNotification['priority']) => {
    switch (priority) {
      case 'low':
        return 'bg-gray-100 text-gray-700';
      case 'medium':
        return 'bg-royal-blue/20 text-royal-blue';
      case 'high':
        return 'bg-warm-amber/20 text-warm-amber';
      case 'urgent':
        return 'bg-destructive/10 text-destructive';
    }
  };

  const filteredNotifications = showUnreadOnly 
    ? notifications.filter(n => !n.read)
    : notifications;

  const unreadCount = notifications.filter(n => !n.read).length;

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short'
    });
  };

  if (compact) {
    // Compact view for header/sidebar
    return (
      <div className="relative">
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <TraditionalCard 
        title="Notifications"
        icon={<Bell className="h-5 w-5" />}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant={showUnreadOnly ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowUnreadOnly(!showUnreadOnly)}
              className={showUnreadOnly ? 'bg-saffron hover:bg-saffron/90' : ''}
            >
              Unread ({unreadCount})
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowUnreadOnly(false)}
              disabled={showUnreadOnly === false}
            >
              All ({notifications.length})
            </Button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
          >
            <Check className="h-4 w-4 mr-2" />
            Mark all as read
          </Button>
        </div>
      </TraditionalCard>

      {/* Notifications List */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading notifications...
        </div>
      ) : filteredNotifications.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {showUnreadOnly ? 'No unread notifications' : 'No notifications yet'}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {showUnreadOnly ? 'You\'re all caught up! 🎉' : 'Notifications will appear here'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => {
            const NotifIcon = getNotificationIcon(notification.type);
            const iconColor = getNotificationColor(notification.type);

            return (
              <TraditionalCard
                key={notification.id}
                className={`
                  cursor-pointer transition-all hover:shadow-md
                  ${!notification.read ? 'border-saffron/30 bg-cream/30' : ''}
                `}
                onClick={() => {
                  if (!notification.read) {
                    handleMarkAsRead(notification.id);
                  }
                  if (notification.actionUrl) {
                    toast.info('Navigation to ' + notification.actionUrl);
                  }
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`p-2 rounded-lg ${!notification.read ? 'bg-saffron/10' : 'bg-gray-100'}`}>
                    <NotifIcon className={`h-5 w-5 ${!notification.read ? iconColor : 'text-gray-500'}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={`font-medium ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {notification.title}
                          </h4>
                          {!notification.read && (
                            <div className="w-2 h-2 rounded-full bg-saffron" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {notification.message}
                        </p>
                      </div>
                      <Badge className={getPriorityColor(notification.priority)}>
                        {notification.priority}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-3 mt-2">
                      <Badge variant="outline" className="capitalize text-xs">
                        {notification.transactionType.replace('_', ' ')}
                      </Badge>
                      <span className="text-sm font-medium text-saffron">
                        {formatCurrency(notification.amount)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatTimestamp(notification.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMarkAsRead(notification.id);
                    }}
                    className="shrink-0"
                  >
                    {notification.read ? (
                      <Check className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Check className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </TraditionalCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
