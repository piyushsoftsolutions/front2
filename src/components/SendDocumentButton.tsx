import React, { useState } from 'react';
import { Mail, MessageCircle, Send, ChevronDown } from 'lucide-react';
import { SendDocumentDialog } from './SendDocumentDialog';
import { DocumentData } from '../hooks/useSendDocument';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';

interface SendDocumentButtonProps {
  documentType: 'Sales Invoice' | 'Purchase Invoice' | 'Payment Voucher' | 'Receipt Voucher' | 'Sales Order' | 'Purchase Order';
  documentNumber: string;
  documentData: DocumentData;
  variant?: 'button' | 'dropdown' | 'icon';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export function SendDocumentButton({
  documentType,
  documentNumber,
  documentData,
  variant = 'button',
  size = 'default',
  className = '',
}: SendDocumentButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedMethod, setPreselectedMethod] = useState<'email' | 'whatsapp' | null>(null);

  const handleOpenDialog = (method?: 'email' | 'whatsapp') => {
    setPreselectedMethod(method || null);
    setIsOpen(true);
  };

  const handleCloseDialog = () => {
    setIsOpen(false);
    setPreselectedMethod(null);
  };

  // Simple button with dropdown
  if (variant === 'dropdown') {
    return (
      <>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size={size} className={className}>
              <Send className="w-4 h-4 mr-2" />
              Send
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleOpenDialog('email')}>
              <Mail className="w-4 h-4 mr-2" />
              Send via Email
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleOpenDialog('whatsapp')}>
              <MessageCircle className="w-4 h-4 mr-2" />
              Send via WhatsApp
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => handleOpenDialog()}>
              <Send className="w-4 h-4 mr-2" />
              Send (Choose Method)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <SendDocumentDialog
          open={isOpen}
          onClose={handleCloseDialog}
          documentType={documentType}
          documentNumber={documentNumber}
          documentData={documentData}
        />
      </>
    );
  }

  // Icon-only button
  if (variant === 'icon') {
    return (
      <>
        <Button
          variant="ghost"
          size={size}
          onClick={() => handleOpenDialog()}
          className={className}
          title="Send Document"
        >
          <Send className="w-4 h-4" />
        </Button>

        <SendDocumentDialog
          open={isOpen}
          onClose={handleCloseDialog}
          documentType={documentType}
          documentNumber={documentNumber}
          documentData={documentData}
        />
      </>
    );
  }

  // Default button
  return (
    <>
      <Button size={size} onClick={() => handleOpenDialog()} className={className}>
        <Send className="w-4 h-4 mr-2" />
        Send
      </Button>

      <SendDocumentDialog
        open={isOpen}
        onClose={handleCloseDialog}
        documentType={documentType}
        documentNumber={documentNumber}
        documentData={documentData}
      />
    </>
  );
}
