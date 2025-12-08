/**
 * AI Service for ChatGPT Integration
 * Handles all AI-related API calls and functionality
 */

export interface AISettings {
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

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  success: boolean;
  data?: any;
  error?: string;
}

class AIService {
  private settings: AISettings | null = null;

  constructor() {
    this.loadSettings();
  }

  /**
   * Load AI settings from localStorage
   */
  private loadSettings() {
    const saved = localStorage.getItem('aiSettings');
    if (saved) {
      try {
        this.settings = JSON.parse(saved);
      } catch (error) {
        console.error('Error loading AI settings:', error);
      }
    }
  }

  /**
   * Refresh settings from localStorage
   */
  public refreshSettings() {
    this.loadSettings();
  }

  /**
   * Check if AI is enabled and configured
   */
  public isEnabled(): boolean {
    return this.settings?.enabled && !!this.settings?.apiKey || false;
  }

  /**
   * Check if a specific feature is enabled
   */
  public isFeatureEnabled(feature: keyof AISettings['features']): boolean {
    return this.isEnabled() && (this.settings?.features[feature] || false);
  }

  /**
   * Send a chat completion request to OpenAI
   */
  public async chat(
    messages: ChatMessage[],
    options?: {
      temperature?: number;
      maxTokens?: number;
      model?: string;
    }
  ): Promise<AIResponse> {
    if (!this.isEnabled()) {
      return {
        success: false,
        error: 'AI is not enabled. Please configure AI settings first.',
      };
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.settings!.apiKey}`,
        },
        body: JSON.stringify({
          model: options?.model || this.settings!.model,
          messages,
          temperature: options?.temperature ?? this.settings!.temperature,
          max_tokens: options?.maxTokens || this.settings!.maxTokens,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        return {
          success: false,
          error: error.error?.message || 'AI request failed',
        };
      }

      const data = await response.json();
      return {
        success: true,
        data: data.choices[0].message.content,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Network error',
      };
    }
  }

  /**
   * Get AI assistance for data entry
   */
  public async getDataEntrySuggestion(
    field: string,
    context: any
  ): Promise<AIResponse> {
    if (!this.isFeatureEnabled('dataEntry')) {
      return { success: false, error: 'Data entry feature is not enabled' };
    }

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a helpful assistant for an ERP system. Provide concise suggestions for data entry fields based on the context provided.',
      },
      {
        role: 'user',
        content: `Suggest a value for the field "${field}" based on this context: ${JSON.stringify(context)}. Provide only the suggested value, nothing else.`,
      },
    ];

    return this.chat(messages, { temperature: 0.5, maxTokens: 100 });
  }

  /**
   * Generate report insights
   */
  public async getReportInsights(
    reportData: any,
    reportType: string
  ): Promise<AIResponse> {
    if (!this.isFeatureEnabled('reportInsights')) {
      return { success: false, error: 'Report insights feature is not enabled' };
    }

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a financial analyst AI. Analyze the provided report data and provide key insights, trends, and actionable recommendations.',
      },
      {
        role: 'user',
        content: `Analyze this ${reportType} report and provide insights:\n\n${JSON.stringify(reportData, null, 2)}`,
      },
    ];

    return this.chat(messages, { temperature: 0.7, maxTokens: 1000 });
  }

  /**
   * Generate document content
   */
  public async generateDocument(
    documentType: string,
    data: any,
    instructions?: string
  ): Promise<AIResponse> {
    if (!this.isFeatureEnabled('documentGeneration')) {
      return { success: false, error: 'Document generation feature is not enabled' };
    }

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a professional business document writer. Generate high-quality, professional documents based on the data provided.',
      },
      {
        role: 'user',
        content: `Generate a ${documentType} with the following data:\n\n${JSON.stringify(data, null, 2)}\n\nAdditional instructions: ${instructions || 'Use professional business language.'}`,
      },
    ];

    return this.chat(messages, { temperature: 0.8, maxTokens: 2000 });
  }

  /**
   * Process natural language query
   */
  public async processQuery(query: string, context?: any): Promise<AIResponse> {
    if (!this.isFeatureEnabled('queryAssistance')) {
      return { success: false, error: 'Query assistance feature is not enabled' };
    }

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: `You are an AI assistant for a SmartKhata ERP system. Help users understand their business data and perform tasks using natural language. Available context: ${context ? JSON.stringify(context) : 'General ERP system'}.`,
      },
      {
        role: 'user',
        content: query,
      },
    ];

    return this.chat(messages);
  }

  /**
   * Get smart suggestions based on context
   */
  public async getSmartSuggestions(
    context: {
      module: string;
      action: string;
      data?: any;
    }
  ): Promise<AIResponse> {
    if (!this.isFeatureEnabled('smartSuggestions')) {
      return { success: false, error: 'Smart suggestions feature is not enabled' };
    }

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are an intelligent ERP assistant. Provide smart, contextual suggestions to help users work more efficiently.',
      },
      {
        role: 'user',
        content: `In the ${context.module} module, user is trying to ${context.action}. Current data: ${JSON.stringify(context.data)}. Provide 3-5 actionable suggestions to improve their workflow or data quality. Format as a numbered list.`,
      },
    ];

    return this.chat(messages, { temperature: 0.6, maxTokens: 500 });
  }

  /**
   * Analyze invoice/document and extract data
   */
  public async extractDataFromText(
    text: string,
    dataType: 'invoice' | 'receipt' | 'purchase_order' | 'general'
  ): Promise<AIResponse> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a data extraction AI. Extract structured data from the provided text and return it as a JSON object.',
      },
      {
        role: 'user',
        content: `Extract ${dataType} data from this text and return as JSON:\n\n${text}`,
      },
    ];

    return this.chat(messages, { temperature: 0.3, maxTokens: 1500 });
  }

  /**
   * Get business recommendations
   */
  public async getBusinessRecommendations(
    businessData: {
      revenue: number;
      expenses: number;
      period: string;
      trends?: any;
    }
  ): Promise<AIResponse> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a business consultant AI. Provide strategic recommendations based on financial data.',
      },
      {
        role: 'user',
        content: `Based on this business data for ${businessData.period}:\n- Revenue: ₹${businessData.revenue.toLocaleString()}\n- Expenses: ₹${businessData.expenses.toLocaleString()}\n- Trends: ${JSON.stringify(businessData.trends || {})}\n\nProvide 5 actionable recommendations to improve business performance.`,
      },
    ];

    return this.chat(messages, { temperature: 0.7, maxTokens: 1000 });
  }

  /**
   * Explain financial terms
   */
  public async explainTerm(term: string, context?: string): Promise<AIResponse> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a financial education AI. Explain accounting and business terms in simple, easy-to-understand language.',
      },
      {
        role: 'user',
        content: `Explain "${term}" in the context of ${context || 'accounting and business'}. Keep it concise (2-3 sentences).`,
      },
    ];

    return this.chat(messages, { temperature: 0.5, maxTokens: 200 });
  }

  /**
   * Format currency amount with AI assistance
   */
  public async formatAmount(
    amount: number,
    context: string
  ): Promise<AIResponse> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a formatting AI. Convert numbers to properly formatted currency strings based on context.',
      },
      {
        role: 'user',
        content: `Format ${amount} as a currency amount for ${context}. Return only the formatted string.`,
      },
    ];

    return this.chat(messages, { temperature: 0.1, maxTokens: 50 });
  }

  /**
   * Validate data entry
   */
  public async validateData(
    field: string,
    value: any,
    rules?: string
  ): Promise<AIResponse> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a data validation AI. Check if the provided value is valid for the given field and rules.',
      },
      {
        role: 'user',
        content: `Validate if "${value}" is valid for field "${field}". Rules: ${rules || 'Standard business rules'}. Respond with JSON: {"valid": true/false, "message": "explanation"}`,
      },
    ];

    return this.chat(messages, { temperature: 0.3, maxTokens: 150 });
  }
}

// Export singleton instance
export const aiService = new AIService();
