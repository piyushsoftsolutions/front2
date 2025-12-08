import { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { HelpChatBot } from './HelpChatBot';
import { Badge } from '../ui/badge';

export function FloatingChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  const handleToggle = () => {
    console.log('Chat button clicked, current state:', isOpen);
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasNewMessage(false);
    }
  };

  return (
    <>
      {/* Backdrop overlay - click to close */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-[9997] backdrop-blur-sm"
          onClick={handleToggle}
        />
      )}

      {/* Floating Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-[9998]">
          <Button
            onClick={handleToggle}
            size="lg"
            className="h-14 w-14 rounded-full shadow-2xl saffron-gradient text-white hover:opacity-90 transition-all hover:scale-110 relative group"
            title="Open Help Chat"
          >
            <MessageCircle className="h-6 w-6" />
            
            {/* Sparkle effect */}
            <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-yellow-300 animate-pulse" />
            
            {/* New message indicator */}
            {hasNewMessage && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse" />
            )}

            {/* Tooltip on hover */}
            <span className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Need help? Chat with AI Assistant
              <span className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-gray-900" />
            </span>
          </Button>

          {/* Pulsing ring effect */}
          <div className="absolute inset-0 rounded-full saffron-gradient opacity-20 animate-ping pointer-events-none" />
        </div>
      )}

      {/* Chat Window */}
      <HelpChatBot isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}