/**
 * Support Page - Main Hub
 * Create and manage support tickets
 */

import { useState } from 'react';
import { Plus, Headphones, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../components/ui/dialog';
import { CreateTicketForm } from './components/CreateTicketForm';
import { TicketList } from './components/TicketList';
import { Ticket } from './types';

export function SupportPage() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  // Sample data for demonstration
  const sampleTickets: Ticket[] = [
    {
      id: '1',
      ticketNumber: 'TKT-001234',
      userId: 'user1',
      userName: 'John Doe',
      userEmail: 'john@example.com',
      type: 'bug',
      priority: 'high',
      status: 'in_progress',
      subject: 'Invoice not saving after adding line items',
      description: 'When I add more than 5 line items to an invoice and click save, nothing happens. The page just stays there.',
      module: 'Invoices',
      screenshots: [],
      voiceRecordings: [],
      attachments: [],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
      assignedTo: 'dev1',
      assignedToName: 'Sarah Developer',
    },
    {
      id: '2',
      ticketNumber: 'TKT-001235',
      userId: 'user1',
      userName: 'John Doe',
      userEmail: 'john@example.com',
      type: 'feature',
      priority: 'medium',
      status: 'open',
      subject: 'Add bulk delete option for expenses',
      description: 'It would be great to select multiple expenses and delete them at once instead of one by one.',
      module: 'Expenses',
      screenshots: [],
      voiceRecordings: [],
      attachments: [],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      ticketNumber: 'TKT-001236',
      userId: 'user1',
      userName: 'John Doe',
      userEmail: 'john@example.com',
      type: 'question',
      priority: 'low',
      status: 'resolved',
      subject: 'How to export customer data?',
      description: 'I need to export all my customers to Excel. How do I do that?',
      module: 'Customers',
      screenshots: [],
      voiceRecordings: [],
      attachments: [],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
      resolvedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
      comments: [
        {
          id: 'c1',
          ticketId: '3',
          userId: 'dev1',
          userName: 'Sarah Developer',
          userRole: 'developer',
          content: 'Go to Data Migration page and use the Export feature!',
          createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
    },
  ];

  // Use sample tickets for now
  const allTickets = tickets.length > 0 ? tickets : sampleTickets;

  const handleCreateTicket = (ticketData: Partial<Ticket>) => {
    const newTicket: Ticket = {
      ...ticketData,
      id: ticketData.id || Date.now().toString(),
      ticketNumber: ticketData.ticketNumber || `TKT-${Date.now()}`,
      userId: 'current-user',
      userName: 'Current User',
      userEmail: ticketData.userEmail || 'user@example.com',
      type: ticketData.type || 'issue',
      priority: ticketData.priority || 'medium',
      status: ticketData.status || 'open',
      subject: ticketData.subject || '',
      description: ticketData.description || '',
      screenshots: ticketData.screenshots || [],
      voiceRecordings: ticketData.voiceRecordings || [],
      attachments: ticketData.attachments || [],
      createdAt: ticketData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as Ticket;

    setTickets(prev => [newTicket, ...prev]);
    setShowCreateDialog(false);

    // In real app, send to backend API
    console.log('New ticket created:', newTicket);
  };

  const stats = {
    total: allTickets.length,
    open: allTickets.filter(t => t.status === 'open').length,
    inProgress: allTickets.filter(t => t.status === 'in_progress').length,
    resolved: allTickets.filter(t => t.status === 'resolved' || t.status === 'closed').length,
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
              <Headphones className="h-8 w-8 text-orange-600" />
              Support & Help Center
            </h1>
            <p className="text-gray-600">
              Report issues, request features, or get help from our development team
            </p>
          </div>

          <Button onClick={() => setShowCreateDialog(true)} size="lg">
            <Plus className="h-5 w-5 mr-2" />
            Create Ticket
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tickets</p>
                <p className="text-2xl font-bold mt-1">{stats.total}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Open</p>
                <p className="text-2xl font-bold mt-1 text-blue-600">{stats.open}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold mt-1 text-yellow-600">{stats.inProgress}</p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-2xl font-bold mt-1 text-green-600">{stats.resolved}</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="my-tickets">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="my-tickets">My Tickets</TabsTrigger>
          <TabsTrigger value="help">Help & FAQs</TabsTrigger>
        </TabsList>

        <TabsContent value="my-tickets">
          <TicketList
            tickets={allTickets}
            onTicketClick={(ticket) => setSelectedTicket(ticket)}
          />
        </TabsContent>

        <TabsContent value="help">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>📚 Documentation</CardTitle>
                <CardDescription>Browse our comprehensive guides</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li><a href="#" className="text-blue-600 hover:underline">Getting Started Guide</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">Invoice Management</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">Expense Tracking</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">Data Import/Export</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">Reports & Analytics</a></li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>❓ Common Questions</CardTitle>
                <CardDescription>Quick answers to frequent questions</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li><a href="#" className="text-blue-600 hover:underline">How to create an invoice?</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">How to add customers?</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">How to export data?</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">How to generate reports?</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">How to setup GST?</a></li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>🎥 Video Tutorials</CardTitle>
                <CardDescription>Learn by watching</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li><a href="#" className="text-blue-600 hover:underline">System Overview (5 min)</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">Creating Your First Invoice (3 min)</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">Bulk Data Import (8 min)</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">Monthly Reports (6 min)</a></li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>💬 Contact Us</CardTitle>
                <CardDescription>Other ways to reach us</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">Email Support</p>
                    <p className="text-sm text-gray-600">support@smartkhata.com</p>
                  </div>
                  <div>
                    <p className="font-medium">Phone Support</p>
                    <p className="text-sm text-gray-600">+91 9876543210</p>
                  </div>
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-sm text-gray-600">Mon-Fri: 9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Ticket Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>Create Support Ticket</DialogTitle>
            <DialogDescription>Report issues, request features, or get help from our development team</DialogDescription>
          </DialogHeader>
          <CreateTicketForm
            onSubmit={handleCreateTicket}
            onCancel={() => setShowCreateDialog(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}