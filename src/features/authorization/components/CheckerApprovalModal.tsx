/**
 * Checker Approval Modal - Approve, Reject, or Send Back requests
 */

import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { 
  CheckCircle, 
  XCircle, 
  ArrowLeftCircle,
  AlertCircle,
  FileText,
  Calendar,
  User,
  DollarSign
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../../components/ui/dialog';
import { Button } from '../../../components/ui/button';
import { Textarea } from '../../../components/ui/textarea';
import { Badge } from '../../../components/ui/badge';
import { Separator } from '../../../components/ui/separator';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { authorizationApi } from '../api/authorizationApi';
import { AuthorizationRequest, RiskLevel } from '../types/authorizationTypes';
import { formatCurrency } from '../../../utils/formatters';

interface CheckerApprovalModalProps {
  request: AuthorizationRequest;
  open: boolean;
  onClose: (needsRefresh: boolean) => void;
}

type ActionType = 'approve' | 'reject' | 'send_back' | null;

export function CheckerApprovalModal({ request, open, onClose }: CheckerApprovalModalProps) {
  const [selectedAction, setSelectedAction] = useState<ActionType>(null);
  const [comments, setComments] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!selectedAction) {
      toast.error('Please select an action');
      return;
    }

    if ((selectedAction === 'reject' || selectedAction === 'send_back') && !comments.trim()) {
      toast.error(`${selectedAction === 'reject' ? 'Rejection reason' : 'Send back reason'} is mandatory`);
      return;
    }

    try {
      setLoading(true);

      const checkerId = 'user-003'; // TODO: Get from auth
      const checkerName = 'Amit Patel';

      switch (selectedAction) {
        case 'approve':
          await authorizationApi.approve(request.id, checkerId, checkerName, comments || undefined);
          toast.success('Request Approved', {
            description: `${request.transactionNumber} has been approved`
          });
          break;
        
        case 'reject':
          await authorizationApi.reject(request.id, checkerId, checkerName, comments);
          toast.success('Request Rejected', {
            description: `${request.transactionNumber} has been rejected`
          });
          break;
        
        case 'send_back':
          await authorizationApi.sendBack(request.id, checkerId, checkerName, comments);
          toast.success('Request Sent Back', {
            description: `${request.transactionNumber} sent back for revision`
          });
          break;
      }

      onClose(true);
    } catch (error: any) {
      toast.error('Action failed', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'low': return 'bg-forest-green/10 text-forest-green border-forest-green/20';
      case 'medium': return 'bg-warm-amber/20 text-warm-amber border-warm-amber/40';
      case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose(false)}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-saffron" />
            Review Authorization Request
          </DialogTitle>
          <DialogDescription>
            Review the transaction details and take appropriate action
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Transaction Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">{request.transactionNumber}</h3>
              <div className="flex gap-2">
                <Badge variant="outline" className="capitalize">
                  {request.transactionType.replace('_', ' ')}
                </Badge>
                <Badge className={getRiskColor(request.riskLevel)} variant="outline">
                  {request.riskLevel.toUpperCase()} RISK
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  Amount
                </div>
                <p className="text-2xl text-saffron">
                  {formatCurrency(request.amount)}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  Maker
                </div>
                <p className="font-medium">{request.makerName}</p>
                <p className="text-sm text-muted-foreground">{request.makerEmail}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Created
                </div>
                <p className="text-sm">{formatDate(request.createdAt)}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Submitted
                </div>
                <p className="text-sm">
                  {request.submittedAt ? formatDate(request.submittedAt) : 'Not submitted'}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Maker Comments */}
          {request.makerComments && (
            <div className="bg-cream/30 p-4 rounded-lg">
              <p className="text-sm font-medium mb-2">Maker Comments:</p>
              <p className="text-sm">{request.makerComments}</p>
            </div>
          )}

          {/* Approval Limit Info */}
          {request.requiresHigherApproval && (
            <Alert className="border-warm-amber/20 bg-warm-amber/10">
              <AlertCircle className="h-4 w-4 text-warm-amber" />
              <AlertDescription className="text-warm-amber">
                This transaction requires higher level approval (Level {request.approvalLevel}) 
                due to amount exceeding standard limits
              </AlertDescription>
            </Alert>
          )}

          <Separator />

          {/* Action Selection */}
          <div className="space-y-4">
            <h4 className="font-medium">Select Action</h4>
            
            <div className="grid grid-cols-3 gap-3">
              {/* Approve */}
              <button
                type="button"
                onClick={() => setSelectedAction('approve')}
                className={`
                  p-4 border-2 rounded-lg transition-all text-left
                  ${selectedAction === 'approve' 
                    ? 'border-forest-green bg-forest-green/10' 
                    : 'border-border hover:border-forest-green/50'
                  }
                `}
              >
                <CheckCircle className={`h-6 w-6 mb-2 ${selectedAction === 'approve' ? 'text-forest-green' : 'text-muted-foreground'}`} />
                <p className="font-medium">Approve</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Transaction is valid and can be posted
                </p>
              </button>

              {/* Reject */}
              <button
                type="button"
                onClick={() => setSelectedAction('reject')}
                className={`
                  p-4 border-2 rounded-lg transition-all text-left
                  ${selectedAction === 'reject' 
                    ? 'border-destructive bg-destructive/10' 
                    : 'border-border hover:border-destructive/50'
                  }
                `}
              >
                <XCircle className={`h-6 w-6 mb-2 ${selectedAction === 'reject' ? 'text-destructive' : 'text-muted-foreground'}`} />
                <p className="font-medium">Reject</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Transaction cannot be approved
                </p>
              </button>

              {/* Send Back */}
              <button
                type="button"
                onClick={() => setSelectedAction('send_back')}
                className={`
                  p-4 border-2 rounded-lg transition-all text-left
                  ${selectedAction === 'send_back' 
                    ? 'border-royal-blue bg-royal-blue/10' 
                    : 'border-border hover:border-royal-blue/50'
                  }
                `}
              >
                <ArrowLeftCircle className={`h-6 w-6 mb-2 ${selectedAction === 'send_back' ? 'text-royal-blue' : 'text-muted-foreground'}`} />
                <p className="font-medium">Send Back</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Needs revision by maker
                </p>
              </button>
            </div>
          </div>

          {/* Comments */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Comments / Reason
              {(selectedAction === 'reject' || selectedAction === 'send_back') && (
                <span className="text-destructive ml-1">*</span>
              )}
            </label>
            <Textarea
              placeholder={
                selectedAction === 'approve' 
                  ? 'Optional: Add approval notes...' 
                  : selectedAction === 'reject'
                  ? 'Mandatory: Explain why this request is rejected...'
                  : 'Mandatory: Specify what needs to be corrected...'
              }
              rows={4}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className={
                (selectedAction === 'reject' || selectedAction === 'send_back') && !comments.trim()
                  ? 'border-destructive'
                  : ''
              }
            />
            {(selectedAction === 'reject' || selectedAction === 'send_back') && !comments.trim() && (
              <p className="text-xs text-destructive">
                Mandatory field: Please provide a detailed reason
              </p>
            )}
          </div>

          {/* Segregation of Duties Check */}
          {request.makerId === 'user-003' && (
            <Alert className="border-destructive/20 bg-destructive/10">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <AlertDescription className="text-destructive">
                Warning: This request was created by you. 
                Self-approval violates segregation of duties policy.
              </AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => onClose(false)}
              disabled={loading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={loading || !selectedAction}
              className={`
                flex-1
                ${selectedAction === 'approve' ? 'bg-forest-green hover:bg-forest-green/90' : ''}
                ${selectedAction === 'reject' ? 'bg-destructive hover:bg-destructive/90' : ''}
                ${selectedAction === 'send_back' ? 'bg-royal-blue hover:bg-royal-blue/90' : ''}
                ${!selectedAction ? 'bg-saffron hover:bg-saffron/90' : ''}
              `}
            >
              {loading ? 'Processing...' : 
                selectedAction === 'approve' ? 'Approve Request' :
                selectedAction === 'reject' ? 'Reject Request' :
                selectedAction === 'send_back' ? 'Send Back for Revision' :
                'Select Action'
              }
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
