/**
 * Exception Report - Track rejected, overdue, and problematic authorization requests
 */

import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { 
  AlertTriangle, 
  XCircle,
  Clock,
  TrendingUp,
  Download,
  Filter,
  AlertCircle
} from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { authorizationApi } from '../api/authorizationApi';
import { ExceptionEntry } from '../types/authorizationTypes';
import { formatCurrency } from '../../../utils/formatters';

export function ExceptionReport() {
  const [exceptions, setExceptions] = useState<ExceptionEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');

  useEffect(() => {
    loadExceptions();
  }, []);

  const loadExceptions = async () => {
    try {
      setLoading(true);
      const data = await authorizationApi.getExceptions();
      setExceptions(data);
    } catch (error: any) {
      toast.error('Failed to load exceptions', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const getExceptionTypeConfig = (type: ExceptionEntry['exceptionType']) => {
    switch (type) {
      case 'rejected':
        return { 
          label: 'Rejected', 
          icon: XCircle, 
          color: 'bg-destructive/10 text-destructive border-destructive/20' 
        };
      case 'overdue':
        return { 
          label: 'Overdue', 
          icon: Clock, 
          color: 'bg-warm-amber/20 text-warm-amber border-warm-amber/40' 
        };
      case 'stuck':
        return { 
          label: 'Stuck', 
          icon: AlertCircle, 
          color: 'bg-royal-blue/20 text-royal-blue border-royal-blue/40' 
        };
      case 'limit_exceeded':
        return { 
          label: 'Limit Exceeded', 
          icon: TrendingUp, 
          color: 'bg-destructive/10 text-destructive border-destructive/20' 
        };
      case 'multiple_rejections':
        return { 
          label: 'Multiple Rejections', 
          icon: XCircle, 
          color: 'bg-destructive/10 text-destructive border-destructive/20' 
        };
    }
  };

  const getSeverityConfig = (severity: ExceptionEntry['severity']) => {
    switch (severity) {
      case 'low':
        return { label: 'Low', color: 'bg-gray-100 text-gray-700' };
      case 'medium':
        return { label: 'Medium', color: 'bg-royal-blue/20 text-royal-blue' };
      case 'high':
        return { label: 'High', color: 'bg-warm-amber/20 text-warm-amber' };
      case 'critical':
        return { label: 'Critical', color: 'bg-destructive/10 text-destructive' };
    }
  };

  const filteredExceptions = exceptions.filter(exc => {
    if (selectedType !== 'all' && exc.exceptionType !== selectedType) return false;
    if (selectedSeverity !== 'all' && exc.severity !== selectedSeverity) return false;
    return true;
  });

  // Group by severity
  const criticalCount = exceptions.filter(e => e.severity === 'critical').length;
  const highCount = exceptions.filter(e => e.severity === 'high').length;
  const mediumCount = exceptions.filter(e => e.severity === 'medium').length;

  const handleExport = () => {
    toast.info('Export functionality coming soon');
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <TraditionalCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Exceptions</p>
              <p className="text-3xl text-saffron">{exceptions.length}</p>
            </div>
            <AlertTriangle className="h-12 w-12 text-saffron opacity-20" />
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Critical</p>
              <p className="text-3xl text-destructive">{criticalCount}</p>
            </div>
            <AlertCircle className="h-12 w-12 text-destructive opacity-20" />
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">High Priority</p>
              <p className="text-3xl text-warm-amber">{highCount}</p>
            </div>
            <Clock className="h-12 w-12 text-warm-amber opacity-20" />
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Medium</p>
              <p className="text-3xl text-royal-blue">{mediumCount}</p>
            </div>
            <TrendingUp className="h-12 w-12 text-royal-blue opacity-20" />
          </div>
        </TraditionalCard>
      </div>

      {/* Alert for Critical Items */}
      {criticalCount > 0 && (
        <Alert className="border-destructive/20 bg-destructive/10">
          <AlertTriangle className="h-4 w-4 text-destructive" />
          <AlertDescription className="text-destructive">
            <strong>Attention Required:</strong> You have {criticalCount} critical exception{criticalCount > 1 ? 's' : ''} 
            {' '}that require immediate action.
          </AlertDescription>
        </Alert>
      )}

      {/* Filters */}
      <TraditionalCard 
        title="Exception Report"
        icon={<AlertTriangle className="h-5 w-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm">Exception Type</label>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="stuck">Stuck</SelectItem>
                <SelectItem value="limit_exceeded">Limit Exceeded</SelectItem>
                <SelectItem value="multiple_rejections">Multiple Rejections</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm">Severity</label>
            <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm">&nbsp;</label>
            <Button 
              variant="outline"
              onClick={handleExport}
              className="w-full"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </TraditionalCard>

      {/* Exceptions List */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading exceptions...
        </div>
      ) : filteredExceptions.length === 0 ? (
        <div className="text-center py-12">
          <AlertTriangle className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {exceptions.length === 0 ? 'No exceptions found - All good! 🎉' : 'No exceptions match your filters'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredExceptions.map((exception) => {
            const typeConfig = getExceptionTypeConfig(exception.exceptionType);
            const severityConfig = getSeverityConfig(exception.severity);
            const TypeIcon = typeConfig.icon;

            return (
              <TraditionalCard 
                key={exception.id}
                className={
                  exception.severity === 'critical' 
                    ? 'border-destructive/30 bg-destructive/5' 
                    : exception.severity === 'high'
                    ? 'border-warm-amber/30 bg-warm-amber/5'
                    : ''
                }
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-medium">{exception.transactionNumber}</h3>
                        <Badge className={severityConfig.color}>
                          {severityConfig.label.toUpperCase()}
                        </Badge>
                        <Badge className={typeConfig.color} variant="outline">
                          <TypeIcon className="h-3 w-3 mr-1" />
                          {typeConfig.label}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {exception.transactionType.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-2xl text-saffron mb-1">
                        {formatCurrency(exception.amount)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Maker: <span className="font-medium">{exception.makerName}</span>
                        {' '} • Pending for {exception.daysPending} day{exception.daysPending > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="bg-cream/30 p-4 rounded-lg space-y-2">
                    <div>
                      <p className="text-sm font-medium">Issue Details:</p>
                      <p className="text-sm text-muted-foreground">{exception.reasonDetails}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Action Required:</p>
                      <p className="text-sm text-muted-foreground">{exception.actionRequired}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Submitted: {new Date(exception.submittedAt).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button 
                      size="sm" 
                      className="bg-saffron hover:bg-saffron/90"
                      onClick={() => toast.info('View details functionality coming soon')}
                    >
                      View Details
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => toast.info('Take action functionality coming soon')}
                    >
                      Take Action
                    </Button>
                  </div>
                </div>
              </TraditionalCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
