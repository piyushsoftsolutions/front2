/**
 * Mobile Help Panel - Contextual help for mobile users
 * Provides field-specific help in a mobile-friendly format
 */

import { useState } from 'react';
import { X, HelpCircle, ChevronDown, ChevronUp, Info, BookOpen, Video, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { ScrollArea } from './ui/scroll-area';

interface HelpItem {
  id: string;
  field: string;
  title: string;
  description: string;
  tips?: string[];
  example?: string;
  videoUrl?: string;
  category?: string;
}

interface MobileHelpPanelProps {
  moduleTitle: string;
  helpItems: HelpItem[];
  currentField?: string;
}

export function MobileHelpPanel({ 
  moduleTitle, 
  helpItems,
  currentField 
}: MobileHelpPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  // Filter help items by search term
  const filteredItems = helpItems.filter(item => 
    item.field.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group items by category
  const groupedItems = filteredItems.reduce((groups, item) => {
    const category = item.category || 'General';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {} as Record<string, HelpItem[]>);

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="fixed bottom-20 right-4 z-50 rounded-full w-14 h-14 shadow-lg bg-saffron hover:bg-saffron/90 text-white border-0"
        >
          <HelpCircle className="h-6 w-6" />
          <span className="sr-only">Open Help</span>
        </Button>
      </SheetTrigger>

      <SheetContent side="bottom" className="h-[90vh] p-0">
        <SheetHeader className="p-4 border-b bg-gradient-to-r from-saffron/10 to-amber-50">
          <SheetTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-saffron" />
            {moduleTitle} - Help & Guide
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="h-full pb-20">
          <div className="p-4 space-y-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search help topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="h-4 w-4 text-gray-400" />
                </button>
              )}
            </div>

            {/* Current Field Highlight */}
            {currentField && filteredItems.find(item => item.field === currentField) && (
              <Card className="border-2 border-saffron bg-gradient-to-r from-saffron/5 to-amber-50/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Info className="h-4 w-4 text-saffron" />
                    Current Field Help
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {(() => {
                    const item = filteredItems.find(i => i.field === currentField)!;
                    return (
                      <>
                        <div>
                          <Badge variant="outline" className="mb-2">
                            {item.field}
                          </Badge>
                          <h4 className="font-medium text-sm mb-1">{item.title}</h4>
                          <p className="text-xs text-muted-foreground">{item.description}</p>
                        </div>

                        {item.tips && item.tips.length > 0 && (
                          <div className="space-y-1">
                            <p className="text-xs font-medium">💡 Tips:</p>
                            <ul className="text-xs text-muted-foreground space-y-1 pl-4">
                              {item.tips.map((tip, idx) => (
                                <li key={idx} className="list-disc">{tip}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {item.example && (
                          <div className="space-y-1">
                            <p className="text-xs font-medium">📝 Example:</p>
                            <p className="text-xs text-muted-foreground font-mono bg-gray-100 p-2 rounded">
                              {item.example}
                            </p>
                          </div>
                        )}

                        {item.videoUrl && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full"
                            onClick={() => window.open(item.videoUrl, '_blank')}
                          >
                            <Video className="h-3 w-3 mr-2" />
                            Watch Tutorial
                          </Button>
                        )}
                      </>
                    );
                  })()}
                </CardContent>
              </Card>
            )}

            {/* All Help Items */}
            <Accordion type="multiple" className="space-y-2">
              {Object.entries(groupedItems).map(([category, items]) => (
                <Card key={category}>
                  <CardHeader className="pb-3 bg-muted/30">
                    <CardTitle className="text-sm">{category}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 p-3">
                    {items.map((item) => (
                      <AccordionItem 
                        key={item.id} 
                        value={item.id}
                        className="border rounded-lg px-3"
                      >
                        <AccordionTrigger className="text-sm hover:no-underline">
                          <div className="flex items-center gap-2 text-left">
                            <Badge variant="secondary" className="text-xs">
                              {item.field}
                            </Badge>
                            <span className="font-medium">{item.title}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-3 pb-2">
                          <div className="space-y-3">
                            <p className="text-xs text-muted-foreground">
                              {item.description}
                            </p>

                            {item.tips && item.tips.length > 0 && (
                              <>
                                <Separator />
                                <div className="space-y-1">
                                  <p className="text-xs font-medium">💡 Tips:</p>
                                  <ul className="text-xs text-muted-foreground space-y-1 pl-4">
                                    {item.tips.map((tip, idx) => (
                                      <li key={idx} className="list-disc">{tip}</li>
                                    ))}
                                  </ul>
                                </div>
                              </>
                            )}

                            {item.example && (
                              <>
                                <Separator />
                                <div className="space-y-1">
                                  <p className="text-xs font-medium">📝 Example:</p>
                                  <p className="text-xs text-muted-foreground font-mono bg-gray-100 p-2 rounded">
                                    {item.example}
                                  </p>
                                </div>
                              </>
                            )}

                            {item.videoUrl && (
                              <>
                                <Separator />
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="w-full"
                                  onClick={() => window.open(item.videoUrl, '_blank')}
                                >
                                  <Video className="h-3 w-3 mr-2" />
                                  Watch Video Tutorial
                                  <ExternalLink className="h-3 w-3 ml-auto" />
                                </Button>
                              </>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </Accordion>

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <HelpCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-sm text-muted-foreground">
                  No help topics found
                </p>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => setSearchTerm('')}
                  className="mt-2"
                >
                  Clear search
                </Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

/**
 * Hook to provide help items for different modules
 */
export function useMobileHelp(moduleName: string): HelpItem[] {
  const helpData: Record<string, HelpItem[]> = {
    invoice: [
      {
        id: 'inv-1',
        field: 'Customer',
        title: 'Customer Selection',
        description: 'Select the customer for this invoice. You can search by name or create a new customer.',
        category: 'Basic Information',
        tips: [
          'Use search to quickly find customers',
          'Create new customer if not found',
          'Customer name is required'
        ],
        example: 'Acme Corporation, Tech Solutions Ltd'
      },
      {
        id: 'inv-2',
        field: 'Invoice Type',
        title: 'Domestic vs Export Invoice',
        description: 'Choose between domestic (within India with GST) or export invoice (foreign customer, usually zero-rated).',
        category: 'Basic Information',
        tips: [
          'Export invoices have additional fields',
          'GST automatically set to 0% for exports',
          'Requires export documentation'
        ]
      },
      {
        id: 'inv-3',
        field: 'Line Items',
        title: 'Invoice Line Items',
        description: 'Add products or services with quantity, rate, and tax details.',
        category: 'Items & Pricing',
        tips: [
          'Tab to move between fields',
          'Tax calculated automatically',
          'Add multiple items as needed'
        ],
        example: 'Product: Widget A, Qty: 10, Rate: ₹100'
      },
      {
        id: 'inv-4',
        field: 'GST/Tax',
        title: 'Tax Calculation',
        description: 'GST is auto-calculated based on product tax rate. Common rates: 5%, 12%, 18%, 28%.',
        category: 'Items & Pricing',
        tips: [
          'Tax type selected per item',
          'IGST for inter-state, CGST+SGST for intra-state',
          'Export is 0% rated'
        ]
      },
      {
        id: 'inv-5',
        field: 'Port of Loading',
        title: 'Export - Port of Loading',
        description: 'Indian port from where goods will be shipped (for export invoices only).',
        category: 'Export Details',
        example: 'Mumbai (INNSA), Chennai (INMAA)',
        tips: [
          'Use UNLOCODE format',
          'Required for customs clearance',
          'Select from dropdown'
        ]
      },
      {
        id: 'inv-6',
        field: 'Payment Terms',
        title: 'Terms & Conditions',
        description: 'Payment terms, delivery conditions, and other contractual clauses.',
        category: 'Additional Info',
        example: 'Net 30, Payment due within 30 days',
        tips: [
          'Standard terms can be saved as templates',
          'Include bank details for payment',
          'Specify late payment penalties if applicable'
        ]
      }
    ],
    'maker-entry': [
      {
        id: 'me-1',
        field: 'Series',
        title: 'Numbering Series Selection',
        description: 'Select the document series which determines authorization rules and numbering.',
        category: 'Basic',
        tips: [
          'Shield icon (🛡️) means authorization required',
          'Auto-Route badge means automatic approver assignment',
          'Different series for different transaction types'
        ]
      },
      {
        id: 'me-2',
        field: 'Amount',
        title: 'Transaction Amount',
        description: 'Enter the total transaction amount. This determines which approval level will review it.',
        category: 'Basic',
        tips: [
          'Watch predicted route update as you type',
          'Higher amounts may need senior approvers',
          'Amount range shown in routing preview'
        ],
        example: '₹75,000'
      },
      {
        id: 'me-3',
        field: 'Risk Level',
        title: 'Transaction Risk Assessment',
        description: 'Categorize the transaction risk level to ensure appropriate review.',
        category: 'Assessment',
        tips: [
          'Low: Routine transactions under ₹10,000',
          'Medium: Regular transactions ₹10k-₹1L',
          'High: Large or unusual transactions > ₹1L'
        ]
      }
    ]
  };

  return helpData[moduleName] || [];
}
