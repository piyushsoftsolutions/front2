import { DebitNoteList } from '../../features/notes/components/DebitNoteList';
import { CreditNoteList } from '../../features/notes/components/CreditNoteList';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

export function DebitCreditNotesPage() {
  return (
    <div className="p-6">
      <Tabs defaultValue="debit" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="debit">Debit Notes</TabsTrigger>
          <TabsTrigger value="credit">Credit Notes</TabsTrigger>
        </TabsList>
        <TabsContent value="debit" className="mt-6">
          <DebitNoteList />
        </TabsContent>
        <TabsContent value="credit" className="mt-6">
          <CreditNoteList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
