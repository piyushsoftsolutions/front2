import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Edit, Trash2, Percent } from 'lucide-react';
import type { GST } from '../types/gstTypes';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../../components/ui/table';

interface GSTTableProps {
  gst: GST[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function GSTTable({ gst, onEdit, onDelete }: GSTTableProps) {
  return (
    <div className="rounded-md border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Code</TableHead>
            <TableHead>Name</TableHead>
            <TableHead className="text-right">Total Rate</TableHead>
            <TableHead className="text-right">CGST</TableHead>
            <TableHead className="text-right">SGST</TableHead>
            <TableHead className="text-right">IGST</TableHead>
            <TableHead>HSN/SAC</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {gst.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                <div className="flex flex-col items-center gap-2">
                  <Percent className="h-8 w-8 opacity-50" />
                  <p>No GST rates found</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            gst.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-mono">{item.code}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell className="text-right font-mono">{item.rate.toFixed(2)}%</TableCell>
                <TableCell className="text-right font-mono text-sm text-muted-foreground">
                  {item.cgstRate.toFixed(2)}%
                </TableCell>
                <TableCell className="text-right font-mono text-sm text-muted-foreground">
                  {item.sgstRate.toFixed(2)}%
                </TableCell>
                <TableCell className="text-right font-mono text-sm text-muted-foreground">
                  {item.igstRate.toFixed(2)}%
                </TableCell>
                <TableCell className="font-mono text-sm">{item.hsnCode || '-'}</TableCell>
                <TableCell>
                  <Badge variant={item.isActive ? 'default' : 'secondary'}>
                    {item.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(item.id)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
