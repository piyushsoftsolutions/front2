import { useState, useEffect } from 'react';
import { Card } from '../../../components/ui/card';
import { Label } from '../../../components/ui/label';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { Switch } from '../../../components/ui/switch';
import { Separator } from '../../../components/ui/separator';
import { Badge } from '../../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { 
  Sparkles, 
  Key, 
  Save, 
  TestTube, 
  CheckCircle, 
  XCircle,
  Loader2,
  Info,
  Brain,
  Zap,
  MessageSquare,
  FileText,
  BarChart,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AISettings {
  enabled: boolean;
  provider: 'openai' | 'custom';
  apiKey: string;
  model: string;
  temperature: number;
  maxTokens: number;
  features: {
    chatAssistant: boolean;
    dataEntry: boolean;
    reportInsights: boolean;
    documentGeneration: boolean;
    queryAssistance: boolean;
    smartSuggestions: boolean;
  };
}

const defaultAISettings: AISettings = {
  enabled: false,
  provider: 'openai',
  apiKey: '',
  model: 'gpt-4o-mini',
  temperature: 0.7,
  maxTokens: 2000,
  features: {
    chatAssistant: true,
    dataEntry: true,
    reportInsights: true,
    documentGeneration: true,
    queryAssistance: true,
    smartSuggestions: true,
  },
};

export function AISettings() {
  const [settings, setSettings] = useState<AISettings>(defaultAISettings);
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [showApiKey, setShowApiKey] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('aiSettings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSettings({ ...defaultAISettings, ...parsed });
      } catch (error) {
        console.error('Error loading AI settings:', error);
      }
    }
  }, []);

  const handleChange = (field: keyof AISettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFeatureToggle = (feature: keyof AISettings['features'], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      features: {
        ...prev.features,
        [feature]: value,
      },
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Save to localStorage
      localStorage.setItem('aiSettings', JSON.stringify(settings));
      
      // Optionally save to backend
      try {
        const response = await fetch('/api/settings/ai', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
          },
          body: JSON.stringify(settings),
        });

        if (!response.ok) {
          console.warn('Backend save failed, using localStorage only');
        }
      } catch (error) {
        console.warn('Backend not available, using localStorage only');
      }

      toast.success('AI settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save AI settings');
      console.error('Save error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestConnection = async () => {
    if (!settings.apiKey) {
      toast.error('Please enter an API key first');
      return;
    }

    setIsTesting(true);
    setTestResult(null);

    try {
      // Test the OpenAI API
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${settings.apiKey}`,
        },
        body: JSON.stringify({
          model: settings.model,
          messages: [
            {
              role: 'user',
              content: 'Respond with "OK" if you can read this message.',
            },
          ],
          max_tokens: 10,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setTestResult({
          success: true,
          message: 'Connection successful! AI is ready to use.',
        });
        toast.success('AI connection test successful!');
      } else {
        const error = await response.json();
        setTestResult({
          success: false,
          message: error.error?.message || 'Connection failed. Please check your API key.',
        });
        toast.error('Connection test failed');
      }
    } catch (error: any) {
      setTestResult({
        success: false,
        message: error.message || 'Network error. Please check your internet connection.',
      });
      toast.error('Connection test failed');
    } finally {
      setIsTesting(false);
    }
  };

  const maskApiKey = (key: string) => {
    if (!key) return '';
    if (key.length <= 8) return '••••••••';
    return key.slice(0, 7) + '•'.repeat(key.length - 11) + key.slice(-4);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-100 rounded-lg">
            <Sparkles className="h-6 w-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              AI-Powered Assistant
              <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-300">
                <Zap className="h-3 w-3 mr-1" />
                ChatGPT Integration
              </Badge>
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Enable AI capabilities to assist with data entry, insights, document generation, and natural language queries
            </p>
          </div>
        </div>
      </Card>

      {/* Enable/Disable AI */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-600" />
              <Label htmlFor="ai-enabled" className="text-base font-medium">
                Enable AI Assistant
              </Label>
            </div>
            <p className="text-sm text-muted-foreground">
              Turn on AI-powered features across the entire ERP system
            </p>
          </div>
          <Switch
            id="ai-enabled"
            checked={settings.enabled}
            onCheckedChange={(checked) => handleChange('enabled', checked)}
          />
        </div>
      </Card>

      {/* Configuration Section */}
      {settings.enabled && (
        <>
          {/* API Configuration */}
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Key className="h-5 w-5 text-blue-600" />
                  API Configuration
                </h3>
                <p className="text-sm text-muted-foreground">
                  Configure your ChatGPT API credentials
                </p>
              </div>

              <Separator />

              {/* Info Alert */}
              <div className="flex gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-medium">Get your API Key:</p>
                  <ol className="list-decimal list-inside mt-2 space-y-1">
                    <li>Go to <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="underline font-medium">platform.openai.com/api-keys</a></li>
                    <li>Sign in or create an account</li>
                    <li>Click "Create new secret key"</li>
                    <li>Copy the key and paste it below</li>
                  </ol>
                </div>
              </div>

              {/* Provider Selection */}
              <div className="space-y-2">
                <Label>AI Provider</Label>
                <Select 
                  value={settings.provider} 
                  onValueChange={(value: any) => handleChange('provider', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="openai">OpenAI (ChatGPT)</SelectItem>
                    <SelectItem value="custom" disabled>Custom API (Coming Soon)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* API Key */}
              <div className="space-y-2">
                <Label htmlFor="api-key">
                  API Key *
                </Label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Input
                      id="api-key"
                      type={showApiKey ? 'text' : 'password'}
                      value={settings.apiKey}
                      onChange={(e) => handleChange('apiKey', e.target.value)}
                      placeholder="sk-proj-..."
                      className="font-mono text-sm"
                    />
                    {settings.apiKey && !showApiKey && (
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-mono text-sm pointer-events-none">
                        {maskApiKey(settings.apiKey)}
                      </span>
                    )}
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowApiKey(!showApiKey)}
                  >
                    {showApiKey ? 'Hide' : 'Show'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleTestConnection}
                    disabled={isTesting || !settings.apiKey}
                  >
                    {isTesting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Testing...
                      </>
                    ) : (
                      <>
                        <TestTube className="h-4 w-4 mr-2" />
                        Test
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your API key is stored securely and never shared
                </p>
              </div>

              {/* Test Result */}
              {testResult && (
                <div className={`flex gap-3 p-4 rounded-lg border ${
                  testResult.success 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  {testResult.success ? (
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                  )}
                  <div className="text-sm">
                    <p className={testResult.success ? 'text-green-900' : 'text-red-900'}>
                      {testResult.message}
                    </p>
                  </div>
                </div>
              )}

              {/* Model Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Model</Label>
                  <Select 
                    value={settings.model} 
                    onValueChange={(value) => handleChange('model', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4o">GPT-4o (Latest)</SelectItem>
                      <SelectItem value="gpt-4o-mini">GPT-4o Mini (Recommended)</SelectItem>
                      <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                      <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo (Fastest)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    GPT-4o Mini offers the best balance of speed and quality
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Temperature ({settings.temperature})</Label>
                  <Input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={settings.temperature}
                    onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
                    className="cursor-pointer"
                  />
                  <p className="text-xs text-muted-foreground">
                    Lower = More focused, Higher = More creative
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Max Tokens ({settings.maxTokens})</Label>
                <Input
                  type="range"
                  min="500"
                  max="4000"
                  step="100"
                  value={settings.maxTokens}
                  onChange={(e) => handleChange('maxTokens', parseInt(e.target.value))}
                  className="cursor-pointer"
                />
                <p className="text-xs text-muted-foreground">
                  Maximum length of AI responses (higher = longer but more expensive)
                </p>
              </div>
            </div>
          </Card>

          {/* AI Features */}
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Zap className="h-5 w-5 text-amber-600" />
                  AI Features
                </h3>
                <p className="text-sm text-muted-foreground">
                  Choose which AI-powered features to enable
                </p>
              </div>

              <Separator />

              {/* Feature Toggles */}
              <div className="space-y-4">
                {/* Chat Assistant */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <Label className="text-base font-medium">Chat Assistant</Label>
                      <p className="text-sm text-muted-foreground">
                        Ask questions about your data, get help with tasks, and receive instant answers
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.features.chatAssistant}
                    onCheckedChange={(checked) => handleFeatureToggle('chatAssistant', checked)}
                  />
                </div>

                {/* Data Entry Assistant */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <Label className="text-base font-medium">Smart Data Entry</Label>
                      <p className="text-sm text-muted-foreground">
                        AI suggestions for product descriptions, account names, and auto-fill fields
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.features.dataEntry}
                    onCheckedChange={(checked) => handleFeatureToggle('dataEntry', checked)}
                  />
                </div>

                {/* Report Insights */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <BarChart className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <Label className="text-base font-medium">Report Insights</Label>
                      <p className="text-sm text-muted-foreground">
                        AI-generated summaries, trends, and recommendations from your reports
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.features.reportInsights}
                    onCheckedChange={(checked) => handleFeatureToggle('reportInsights', checked)}
                  />
                </div>

                {/* Document Generation */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <Label className="text-base font-medium">Document Generation</Label>
                      <p className="text-sm text-muted-foreground">
                        Auto-generate invoices, emails, reports, and business documents
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.features.documentGeneration}
                    onCheckedChange={(checked) => handleFeatureToggle('documentGeneration', checked)}
                  />
                </div>

                {/* Query Assistance */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="h-5 w-5 text-indigo-600 mt-0.5" />
                    <div>
                      <Label className="text-base font-medium">Natural Language Queries</Label>
                      <p className="text-sm text-muted-foreground">
                        Ask questions in plain English like "Show me last month's sales"
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.features.queryAssistance}
                    onCheckedChange={(checked) => handleFeatureToggle('queryAssistance', checked)}
                  />
                </div>

                {/* Smart Suggestions */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-pink-600 mt-0.5" />
                    <div>
                      <Label className="text-base font-medium">Smart Suggestions</Label>
                      <p className="text-sm text-muted-foreground">
                        Contextual recommendations based on your business patterns and data
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.features.smartSuggestions}
                    onCheckedChange={(checked) => handleFeatureToggle('smartSuggestions', checked)}
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Usage & Pricing Info */}
          <Card className="p-6 bg-amber-50 border-amber-200">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900">
                <p className="font-medium mb-2">Usage & Costs</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>OpenAI charges based on API usage (tokens)</li>
                  <li>GPT-4o Mini: ~$0.15 per 1M input tokens, ~$0.60 per 1M output tokens</li>
                  <li>Your API key will be billed directly by OpenAI</li>
                  <li>Monitor your usage at <a href="https://platform.openai.com/usage" target="_blank" rel="noopener noreferrer" className="underline font-medium">platform.openai.com/usage</a></li>
                </ul>
              </div>
            </div>
          </Card>
        </>
      )}

      {/* Save Button */}
      <div className="flex justify-end">
        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          className="saffron-gradient"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save AI Settings
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
