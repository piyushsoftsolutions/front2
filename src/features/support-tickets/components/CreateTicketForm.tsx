/**
 * Create Ticket Form Component
 * Complete form for creating support tickets
 */

import { useState } from 'react';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { VoiceRecorder } from './VoiceRecorder';
import { ScreenshotCapture } from './ScreenshotCapture';
import { TicketType, TicketPriority, Screenshot, VoiceRecording, Ticket } from '../types';
import { toast } from 'sonner';

interface CreateTicketFormProps {
  onSubmit?: (ticket: Partial<Ticket>) => void;
  onCancel?: () => void;
}

export function CreateTicketForm({ onSubmit, onCancel }: CreateTicketFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Form state
  const [type, setType] = useState<TicketType>('issue');
  const [priority, setPriority] = useState<TicketPriority>('medium');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [module, setModule] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Attachments
  const [screenshots, setScreenshots] = useState<Screenshot[]>([]);
  const [voiceRecordings, setVoiceRecordings] = useState<VoiceRecording[]>([]);
  const [files, setFiles] = useState<File[]>([]);

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  const ticketTypes: { value: TicketType; label: string; description: string; color: string }[] = [
    { value: 'bug', label: '🐛 Bug Report', description: 'Something is not working correctly', color: 'red' },
    { value: 'feature', label: '✨ Feature Request', description: 'Suggest a new feature', color: 'blue' },
    { value: 'issue', label: '⚠️ Issue', description: 'General problem or concern', color: 'orange' },
    { value: 'change_request', label: '🔄 Change Request', description: 'Request modification to existing feature', color: 'purple' },
    { value: 'question', label: '❓ Question', description: 'Ask a question or get help', color: 'green' },
    { value: 'other', label: '📋 Other', description: 'Something else', color: 'gray' },
  ];

  const priorityLevels: { value: TicketPriority; label: string; description: string; color: string }[] = [
    { value: 'low', label: 'Low', description: 'Minor issue, can wait', color: 'text-gray-600' },
    { value: 'medium', label: 'Medium', description: 'Normal priority', color: 'text-blue-600' },
    { value: 'high', label: 'High', description: 'Important, needs attention', color: 'text-orange-600' },
    { value: 'critical', label: 'Critical', description: 'Urgent, blocks work', color: 'text-red-600' },
  ];

  const modules = [
    'Dashboard',
    'Invoices',
    'Expenses',
    'Purchases',
    'Customers',
    'Suppliers',
    'Products',
    'Reports',
    'Settings',
    'Authorization',
    'Data Migration',
    'Other',
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (subject.length < 10) {
      newErrors.subject = 'Subject must be at least 10 characters';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.length < 20) {
      newErrors.description = 'Please provide more details (at least 20 characters)';
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    try {
      // Gather system info
      const browserInfo = navigator.userAgent;
      const currentUrl = window.location.href;

      const ticketData: Partial<Ticket> = {
        id: Date.now().toString(),
        ticketNumber: `TKT-${Date.now()}`,
        type,
        priority,
        subject,
        description,
        module: module || undefined,
        status: 'open',
        screenshots,
        voiceRecordings,
        url: currentUrl,
        browserInfo,
        deviceInfo: navigator.platform,
        createdAt: new Date().toISOString(),
        userEmail: email || undefined,
        userPhone: phone || undefined,
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (onSubmit) {
        onSubmit(ticketData);
      }

      setSubmitSuccess(true);
      toast.success('Support ticket created successfully!');

      // Reset form after 2 seconds
      setTimeout(() => {
        resetForm();
      }, 2000);

    } catch (error) {
      toast.error('Failed to create ticket. Please try again.');
      console.error('Error creating ticket:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setType('issue');
    setPriority('medium');
    setSubject('');
    setDescription('');
    setModule('');
    setEmail('');
    setPhone('');
    setScreenshots([]);
    setVoiceRecordings([]);
    setFiles([]);
    setErrors({});
    setSubmitSuccess(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    setFiles(prev => [...prev, ...selectedFiles]);
  };

  if (submitSuccess) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-2">Ticket Created Successfully!</h3>
              <p className="text-gray-600">
                Your support ticket has been submitted to our development team.
                You will receive updates via email.
              </p>
            </div>

            <div className="flex gap-2 mt-4">
              <Button onClick={resetForm} variant="outline">
                Create Another Ticket
              </Button>
              <Button onClick={onCancel}>
                Close
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Report Issue / Request Feature</CardTitle>
          <CardDescription>
            Tell us what's wrong or what you'd like to see improved
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Ticket Type */}
          <div className="space-y-2">
            <Label>Type *</Label>
            <Select value={type} onValueChange={(val) => setType(val as TicketType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ticketTypes.map(t => (
                  <SelectItem key={t.value} value={t.value}>
                    <div className="flex flex-col">
                      <span>{t.label}</span>
                      <span className="text-xs text-gray-500">{t.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <Label>Priority *</Label>
            <Select value={priority} onValueChange={(val) => setPriority(val as TicketPriority)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {priorityLevels.map(p => (
                  <SelectItem key={p.value} value={p.value}>
                    <span className={p.color}>
                      {p.label} - {p.description}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Module */}
          <div className="space-y-2">
            <Label>Related Module (Optional)</Label>
            <Select value={module} onValueChange={setModule}>
              <SelectTrigger>
                <SelectValue placeholder="Select module..." />
              </SelectTrigger>
              <SelectContent>
                {modules.map(m => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <Label>Subject *</Label>
            <Input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief description of the issue..."
              className={errors.subject ? 'border-red-500' : ''}
            />
            {errors.subject && (
              <p className="text-sm text-red-500">{errors.subject}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label>Detailed Description *</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Please provide as much detail as possible:&#10;- What were you trying to do?&#10;- What happened instead?&#10;- Steps to reproduce (if applicable)&#10;- Any error messages you saw"
              rows={8}
              className={errors.description ? 'border-red-500' : ''}
            />
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description}</p>
            )}
            <p className="text-xs text-gray-500">
              {description.length} characters (minimum 20)
            </p>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Email (Optional)</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Phone (Optional)</Label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attachments Card */}
      <Card>
        <CardHeader>
          <CardTitle>Add Evidence (Optional)</CardTitle>
          <CardDescription>
            Screenshots, voice recordings, or files to help us understand the issue
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="screenshots">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="screenshots">
                Screenshots ({screenshots.length})
              </TabsTrigger>
              <TabsTrigger value="voice">
                Voice ({voiceRecordings.length})
              </TabsTrigger>
              <TabsTrigger value="files">
                Files ({files.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="screenshots" className="mt-4">
              <ScreenshotCapture
                screenshots={screenshots}
                onScreenshotCapture={(screenshot) => setScreenshots(prev => [...prev, screenshot])}
                onScreenshotDelete={(id) => setScreenshots(prev => prev.filter(s => s.id !== id))}
              />
            </TabsContent>

            <TabsContent value="voice" className="mt-4">
              <VoiceRecorder
                recordings={voiceRecordings}
                onRecordingComplete={(recording) => setVoiceRecordings(prev => [...prev, recording])}
                onRecordingDelete={(id) => setVoiceRecordings(prev => prev.filter(r => r.id !== id))}
              />
            </TabsContent>

            <TabsContent value="files" className="mt-4">
              <div className="space-y-4">
                <input
                  type="file"
                  onChange={handleFileUpload}
                  multiple
                  className="hidden"
                  id="file-upload"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('file-upload')?.click()}
                  className="w-full"
                >
                  Upload Files
                </Button>

                {files.length > 0 && (
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">{file.name}</span>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setFiles(prev => prev.filter((_, i) => i !== index))}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Info Alert */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>Before submitting:</strong>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li>Make sure you've described the issue clearly</li>
            <li>Add screenshots if possible - they help us understand better</li>
            <li>Include steps to reproduce if it's a bug</li>
            <li>Our team will review and respond within 24-48 hours</li>
          </ul>
        </AlertDescription>
      </Alert>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" />
              Submit Ticket
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
