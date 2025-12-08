import React, { useState } from 'react';
import { X, Mail, MessageCircle, Send, Copy, CheckCircle, Printer, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface SendDocumentDialogProps {
  open: boolean;
  onClose: () => void;
  documentType: 'Sales Invoice' | 'Purchase Invoice' | 'Payment Voucher' | 'Receipt Voucher' | 'Sales Order' | 'Purchase Order';
  documentNumber: string;
  documentData: {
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
  };
}

export function SendDocumentDialog({
  open,
  onClose,
  documentType,
  documentNumber,
  documentData,
}: SendDocumentDialogProps) {
  const [sendMethod, setSendMethod] = useState<'email' | 'whatsapp' | null>(null);
  const [recipientEmail, setRecipientEmail] = useState(documentData.email || '');
  const [recipientPhone, setRecipientPhone] = useState(documentData.phone || '');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const partyName = documentData.customerName || documentData.supplierName || documentData.partyName || 'Customer';

  // Generate email template
  React.useEffect(() => {
    if (sendMethod === 'email') {
      const subject = `${documentType} ${documentNumber} - SmartKhata`;
      const body = generateEmailBody();
      setEmailSubject(subject);
      setEmailBody(body);
    }
  }, [sendMethod, documentType, documentNumber]);

  // Generate WhatsApp message
  React.useEffect(() => {
    if (sendMethod === 'whatsapp') {
      const message = generateWhatsAppMessage();
      setWhatsappMessage(message);
    }
  }, [sendMethod, documentType, documentNumber]);

  const generateEmailBody = () => {
    const isInvoice = documentType.includes('Invoice');
    const isVoucher = documentType.includes('Voucher');
    const isOrder = documentType.includes('Order');

    let body = `Dear ${partyName},\n\n`;

    if (isInvoice) {
      body += `Thank you for your business. Please find the details of your invoice below:\n\n`;
      body += `📄 Invoice Number: ${documentNumber}\n`;
      body += `📅 Date: ${new Date(documentData.date).toLocaleDateString('en-IN')}\n`;
      body += `💰 Total Amount: ₹${documentData.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n`;
      
      if (documentData.items && documentData.items.length > 0) {
        body += `Items:\n`;
        body += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        documentData.items.forEach((item, index) => {
          body += `${index + 1}. ${item.name}\n`;
          body += `   Qty: ${item.quantity} × ₹${item.rate.toFixed(2)} = ₹${item.amount.toFixed(2)}\n`;
        });
        body += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
      }

      body += `Please make the payment at your earliest convenience.\n\n`;
    } else if (isVoucher) {
      const isPayment = documentType.includes('Payment');
      body += `This is to acknowledge the ${isPayment ? 'payment' : 'receipt'} transaction:\n\n`;
      body += `📄 Voucher Number: ${documentNumber}\n`;
      body += `📅 Date: ${new Date(documentData.date).toLocaleDateString('en-IN')}\n`;
      body += `💰 Amount: ₹${documentData.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n`;
      if (documentData.balance !== undefined) {
        body += `📊 Balance: ₹${documentData.balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n`;
      }
      body += `\n`;
    } else if (isOrder) {
      body += `Your order has been ${documentType.includes('Sales') ? 'confirmed' : 'placed'}:\n\n`;
      body += `📄 Order Number: ${documentNumber}\n`;
      body += `📅 Date: ${new Date(documentData.date).toLocaleDateString('en-IN')}\n`;
      body += `💰 Order Value: ₹${documentData.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n`;
    }

    body += `If you have any questions, please feel free to contact us.\n\n`;
    body += `Best regards,\n`;
    body += `SmartKhata Team\n\n`;
    body += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    body += `This is an automatically generated email. Please do not reply to this email.`;

    return body;
  };

  const generateWhatsAppMessage = () => {
    const isInvoice = documentType.includes('Invoice');
    const isVoucher = documentType.includes('Voucher');
    const isOrder = documentType.includes('Order');

    let message = `*SmartKhata* 📊\n\n`;
    message += `Dear *${partyName}*,\n\n`;

    if (isInvoice) {
      message += `Thank you for your business! 🙏\n\n`;
      message += `📄 *Invoice Details*\n`;
      message += `━━━━━━━━━━━━━━━━━\n`;
      message += `Invoice No: *${documentNumber}*\n`;
      message += `Date: ${new Date(documentData.date).toLocaleDateString('en-IN')}\n`;
      message += `Amount: *₹${documentData.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}*\n\n`;

      if (documentData.items && documentData.items.length > 0) {
        message += `📦 *Items:*\n`;
        documentData.items.forEach((item, index) => {
          message += `${index + 1}. ${item.name}\n`;
          message += `   ${item.quantity} × ₹${item.rate.toFixed(2)} = ₹${item.amount.toFixed(2)}\n`;
        });
        message += `\n`;
      }

      message += `Please make the payment at your earliest convenience.\n\n`;
    } else if (isVoucher) {
      const isPayment = documentType.includes('Payment');
      message += `${isPayment ? '💸 Payment' : '💰 Receipt'} Confirmation\n\n`;
      message += `📄 Voucher No: *${documentNumber}*\n`;
      message += `📅 Date: ${new Date(documentData.date).toLocaleDateString('en-IN')}\n`;
      message += `💰 Amount: *₹${documentData.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}*\n`;
      if (documentData.balance !== undefined) {
        message += `📊 Balance: ₹${documentData.balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n`;
      }
      message += `\n`;
    } else if (isOrder) {
      message += `✅ Order ${documentType.includes('Sales') ? 'Confirmed' : 'Placed'}!\n\n`;
      message += `📄 Order No: *${documentNumber}*\n`;
      message += `📅 Date: ${new Date(documentData.date).toLocaleDateString('en-IN')}\n`;
      message += `💰 Value: *₹${documentData.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}*\n\n`;
    }

    message += `Thank you! 🙏\n`;
    message += `_SmartKhata Accounting System_`;

    return message;
  };

  const handleSendEmail = async () => {
    if (!recipientEmail) {
      alert('Please enter recipient email address');
      return;
    }

    setSending(true);
    
    // Simulate sending (in real app, this would call an API)
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setTimeout(() => {
        onClose();
        setSent(false);
      }, 2000);
    }, 1500);

    // In a real application, you would send this to your backend:
    console.log('Sending email:', {
      to: recipientEmail,
      subject: emailSubject,
      body: emailBody,
      documentType,
      documentNumber,
    });
  };

  const handleSendWhatsApp = () => {
    if (!recipientPhone) {
      alert('Please enter recipient phone number');
      return;
    }

    // Format phone number (remove spaces, dashes, and add country code if needed)
    let formattedPhone = recipientPhone.replace(/[\s-]/g, '');
    if (!formattedPhone.startsWith('+')) {
      formattedPhone = '+91' + formattedPhone; // Default to India
    }

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    setSent(true);
    setTimeout(() => {
      onClose();
      setSent(false);
    }, 1500);
  };

  const handleCopyMessage = () => {
    const textToCopy = sendMethod === 'email' ? emailBody : whatsappMessage;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    // In real app, this would generate and download PDF
    alert('PDF download functionality would be implemented here');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 flex justify-between items-start">
          <div className="flex-1">
            <h2 className="text-xl mb-1">Send {documentType}</h2>
            <p className="text-sm opacity-90">{documentNumber}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {!sendMethod ? (
            // Method Selection
            <div className="space-y-4">
              <h3 className="text-lg mb-4">Choose sending method:</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setSendMethod('email')}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center"
                >
                  <Mail className="w-12 h-12 mx-auto mb-3 text-blue-600" />
                  <h4 className="text-lg mb-1">Email</h4>
                  <p className="text-sm text-gray-600">Send via email with professional template</p>
                </button>

                <button
                  onClick={() => setSendMethod('whatsapp')}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-center"
                >
                  <MessageCircle className="w-12 h-12 mx-auto mb-3 text-green-600" />
                  <h4 className="text-lg mb-1">WhatsApp</h4>
                  <p className="text-sm text-gray-600">Send via WhatsApp instantly</p>
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm text-gray-700 mb-3">Other Options:</h3>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={handlePrint}
                    className="flex-1"
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Print
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleDownloadPDF}
                    className="flex-1"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>
            </div>
          ) : sendMethod === 'email' ? (
            // Email Form
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <button
                  onClick={() => setSendMethod(null)}
                  className="text-blue-600 hover:text-blue-700 text-sm"
                >
                  ← Back
                </button>
              </div>

              <div>
                <Label htmlFor="recipientEmail">Recipient Email *</Label>
                <Input
                  id="recipientEmail"
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="customer@example.com"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="emailSubject">Subject</Label>
                <Input
                  id="emailSubject"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <Label htmlFor="emailBody">Message</Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopyMessage}
                    className="text-xs"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <Textarea
                  id="emailBody"
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  rows={12}
                  className="mt-1 font-mono text-sm"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
                <p className="flex items-start gap-2">
                  <span className="text-blue-600">ℹ️</span>
                  <span>The document will be attached as a PDF to this email.</span>
                </p>
              </div>
            </div>
          ) : (
            // WhatsApp Form
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <button
                  onClick={() => setSendMethod(null)}
                  className="text-blue-600 hover:text-blue-700 text-sm"
                >
                  ← Back
                </button>
              </div>

              <div>
                <Label htmlFor="recipientPhone">Recipient Phone Number *</Label>
                <Input
                  id="recipientPhone"
                  type="tel"
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Include country code (e.g., +91 for India)
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <Label htmlFor="whatsappMessage">Message Preview</Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopyMessage}
                    className="text-xs"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <Textarea
                  id="whatsappMessage"
                  value={whatsappMessage}
                  onChange={(e) => setWhatsappMessage(e.target.value)}
                  rows={12}
                  className="mt-1 font-mono text-sm"
                />
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                <p className="flex items-start gap-2">
                  <span className="text-green-600">ℹ️</span>
                  <span>Clicking Send will open WhatsApp with this pre-filled message. You can edit it before sending.</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {sendMethod && (
          <div className="border-t border-gray-200 p-4 bg-gray-50 flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setSendMethod(null)}
              disabled={sending}
            >
              Back
            </Button>
            <Button
              onClick={sendMethod === 'email' ? handleSendEmail : handleSendWhatsApp}
              disabled={sending || sent}
              className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white"
            >
              {sent ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Sent!
                </>
              ) : sending ? (
                'Sending...'
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send {sendMethod === 'email' ? 'Email' : 'WhatsApp'}
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
