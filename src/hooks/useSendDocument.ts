import { useState } from 'react';

export interface DocumentData {
  customerName?: string;
  supplierName?: string;
  partyName?: string;
  email?: string;
  phone?: string;
  amount: number;
  date: string;
  items?: Array<{ name: string; quantity: number; rate: number; amount: number }>;
  totalAmount?: number;
  balance?: number;
}

export function useSendDocument() {
  const [isOpen, setIsOpen] = useState(false);
  const [documentType, setDocumentType] = useState<
    'Sales Invoice' | 'Purchase Invoice' | 'Payment Voucher' | 'Receipt Voucher' | 'Sales Order' | 'Purchase Order'
  >('Sales Invoice');
  const [documentNumber, setDocumentNumber] = useState('');
  const [documentData, setDocumentData] = useState<DocumentData>({
    amount: 0,
    date: new Date().toISOString(),
  });

  const openSendDialog = (
    type: typeof documentType,
    number: string,
    data: DocumentData
  ) => {
    setDocumentType(type);
    setDocumentNumber(number);
    setDocumentData(data);
    setIsOpen(true);
  };

  const closeSendDialog = () => {
    setIsOpen(false);
  };

  return {
    isOpen,
    documentType,
    documentNumber,
    documentData,
    openSendDialog,
    closeSendDialog,
  };
}
