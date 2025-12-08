/**
 * Maker Page - Entry and Status View
 */

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { MakerEntry, MakerStatus } from '../../features/authorization';
import { FileText, List } from 'lucide-react';

export default function MakerPage() {
  const [activeTab, setActiveTab] = useState('status');

  return (
    <div className="container mx-auto py-6 px-4">
      <div className="mb-6">
        <h1 className="text-3xl text-saffron mb-2">Maker Dashboard</h1>
        <p className="text-muted-foreground">
          Create new authorization requests and track their status
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
          <TabsTrigger value="status">
            <List className="h-4 w-4 mr-2" />
            My Requests
          </TabsTrigger>
          <TabsTrigger value="create">
            <FileText className="h-4 w-4 mr-2" />
            Create New
          </TabsTrigger>
        </TabsList>

        <TabsContent value="status">
          <MakerStatus />
        </TabsContent>

        <TabsContent value="create">
          <MakerEntry 
            onSuccess={() => setActiveTab('status')}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
