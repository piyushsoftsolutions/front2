import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot, User, Sparkles, Languages } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { KNOWLEDGE_BASE_MULTILINGUAL, type Language } from './chatbotTranslations';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  quickReplies?: string[];
}

interface HelpChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
}

const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
];

// UI Translations
const UI_TRANSLATIONS = {
  en: {
    title: 'SmartKhata Assistant',
    subtitle: 'Always here to help',
    placeholder: 'Ask me anything...',
    sendButton: 'Send',
    helpText: 'Press Enter to send • ESC to close',
    typing: 'Typing...',
  },
  hi: {
    title: 'SmartKhata सहायक',
    subtitle: 'आपकी मदद के लिए हमेशा तैयार',
    placeholder: 'कुछ भी पूछें...',
    sendButton: 'भेजें',
    helpText: 'भेजने के लिए Enter दबाएं • बंद करने के लिए ESC',
    typing: 'टाइप कर रहे हैं...',
  },
  mr: {
    title: 'SmartKhata सहाय्यक',
    subtitle: 'नेहमी मदतीसाठी उपलब्ध',
    placeholder: 'काहीही विचारा...',
    sendButton: 'पाठवा',
    helpText: 'पाठवण्यासाठी Enter दाबा • बंद करण्यासाठी ESC',
    typing: 'टाइप करत आहे...',
  },
  gu: {
    title: 'SmartKhata સહાયક',
    subtitle: 'હંમેશા મદદ માટે અહીં',
    placeholder: 'કંઈપણ પૂછો...',
    sendButton: 'મોકલો',
    helpText: 'મોકલવા માટે Enter દબાવો • બંધ કરવા માટે ESC',
    typing: 'ટાઇપ કરી રહ્યા છે...',
  },
  ta: {
    title: 'SmartKhata உதவியாளர்',
    subtitle: 'எப்போதும் உதவிக்கு தயார்',
    placeholder: 'எதையும் கேளுங்கள்...',
    sendButton: 'அனுப்பு',
    helpText: 'அனுப்ப Enter அழுத்தவும் • மூட ESC',
    typing: 'டைப் செய்கிறது...',
  },
  te: {
    title: 'SmartKhata సహాయకుడు',
    subtitle: 'ఎల్లప్పుడూ సహాయం కోసం ఇక్కడ',
    placeholder: 'ఏదైనా అడగండి...',
    sendButton: 'పంపు',
    helpText: 'పంపడానికి Enter నొక్కండి • మూసివేయడానికి ESC',
    typing: 'టైప్ చేస్తోంది...',
  },
};

const QUICK_START_REPLIES = [
  'How to create an invoice?',
  'GST calculation',
  'Add new customer',
  'Keyboard shortcuts',
  'View reports',
  'Troubleshooting',
];

export function HelpChatBot({ isOpen, onClose }: HelpChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [language, setLanguage] = useState<Language>('en');

  // Initialize with welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const kb = KNOWLEDGE_BASE_MULTILINGUAL[language];
      const welcomeMessage: Message = {
        id: '1',
        text: kb.greetings[0],
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: kb.quickStartReplies,
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, language, messages.length]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Close on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const findResponse = (query: string): { response: string; quickReplies?: string[] } => {
    const lowerQuery = query.toLowerCase();
    const kb = KNOWLEDGE_BASE_MULTILINGUAL[language];

    // Check greetings
    if (lowerQuery.match(/^(hi|hello|hey|good morning|good afternoon|नमस्ते|हेलो|નમસ્તે|வணக్கம்|నమస్కారం)/)) {
      return {
        response: kb.greetings[Math.floor(Math.random() * kb.greetings.length)],
        quickReplies: kb.quickStartReplies,
      };
    }

    // Check each category
    for (const [key, value] of Object.entries(kb)) {
      if (key === 'greetings' || key === 'quickStartReplies' || key === 'defaultResponse') continue;
      
      const category = value as { keywords: string[]; response: string; quickReplies?: string[] };
      
      // Check if query contains any keyword
      if (category.keywords && category.keywords.some(keyword => lowerQuery.includes(keyword))) {
        return {
          response: category.response,
          quickReplies: category.quickReplies,
        };
      }
    }

    // Default response
    return {
      response: kb.defaultResponse,
      quickReplies: kb.quickStartReplies,
    };
  };

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    const kb = KNOWLEDGE_BASE_MULTILINGUAL[newLang];
    
    // Add a language change notification message
    const botMessage: Message = {
      id: Date.now().toString(),
      text: kb.greetings[0],
      sender: 'bot',
      timestamp: new Date(),
      quickReplies: kb.quickStartReplies,
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const handleSend = (text?: string) => {
    const messageText = text || inputValue.trim();
    
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot "thinking" and respond
    setTimeout(() => {
      const { response, quickReplies } = findResponse(messageText);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date(),
        quickReplies,
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay 1-2 seconds
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickReply = (reply: string) => {
    handleSend(reply);
  };

  if (!isOpen) return null;

  const uiText = UI_TRANSLATIONS[language];

  return (
    <div className="fixed bottom-4 right-4 z-[9998] flex flex-col w-96 h-[600px] bg-white rounded-lg shadow-2xl border border-orange-200 overflow-hidden">
      {/* Header */}
      <div className="saffron-gradient text-white">
        <div className="flex items-center justify-between p-4 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold">{uiText.title}</h3>
              <p className="text-xs text-white/90">{uiText.subtitle}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0 hover:bg-white/20 text-white"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Language Selector */}
        <div className="px-4 pb-3 flex items-center gap-2">
          <Languages className="h-4 w-4 text-white/80" />
          <Select value={language} onValueChange={(value) => handleLanguageChange(value as Language)}>
            <SelectTrigger className="h-8 w-[160px] bg-white/20 border-white/30 text-white text-sm hover:bg-white/30 focus:ring-1 focus:ring-white/50">
              <SelectValue>
                {LANGUAGES.find(lang => lang.code === language)?.nativeName || 'English'}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-white border border-orange-200 z-[9999]" position="popper" sideOffset={5}>
              {LANGUAGES.map((lang) => (
                <SelectItem 
                  key={lang.code} 
                  value={lang.code}
                  className="cursor-pointer hover:bg-orange-50"
                >
                  <span className="flex items-center gap-2">
                    <span>{lang.nativeName}</span>
                    {lang.code === language && <span className="text-orange-600">✓</span>}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto scroll-smooth"
      >
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id}>
              <div
                className={`flex gap-3 ${
                  message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === 'bot'
                      ? 'bg-gradient-to-br from-orange-500 to-amber-600'
                      : 'bg-gradient-to-br from-blue-500 to-indigo-600'
                  }`}
                >
                  {message.sender === 'bot' ? (
                    <Bot className="h-4 w-4 text-white" />
                  ) : (
                    <User className="h-4 w-4 text-white" />
                  )}
                </div>

                {/* Message bubble */}
                <div
                  className={`flex-1 max-w-[80%] ${
                    message.sender === 'user' ? 'text-right' : 'text-left'
                  }`}
                >
                  <div
                    className={`inline-block p-3 rounded-lg ${
                      message.sender === 'bot'
                        ? 'bg-orange-50 border border-orange-200 text-left'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    <div className="text-sm whitespace-pre-wrap">{message.text}</div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 px-1">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>

              {/* Quick replies */}
              {message.quickReplies && message.quickReplies.length > 0 && (
                <div className="mt-3 ml-11 flex flex-wrap gap-2">
                  {message.quickReplies.map((reply, idx) => (
                    <Button
                      key={idx}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs hover:bg-orange-50 hover:text-orange-700 hover:border-orange-300"
                    >
                      {reply}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-orange-200 bg-orange-50/30">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={uiText.placeholder}
            className="flex-1 border-orange-200 focus:border-orange-400 focus:ring-orange-400"
          />
          <Button
            onClick={() => handleSend()}
            disabled={!inputValue.trim() || isTyping}
            className="saffron-gradient text-white hover:opacity-90"
            title={uiText.sendButton}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          {uiText.helpText}
        </p>
      </div>
    </div>
  );
}