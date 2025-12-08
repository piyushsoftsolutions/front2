import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Edit, Trash2, Eye, Image as ImageIcon, ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import {
  useGetPettyCashTransactionsQuery,
  useDeletePettyCashTransactionMutation,
} from "../api/pettyCashApi";
import { AdvancedDataTable, type ColumnDef } from "../../../components/AdvancedDataTable";
import type { PettyCash, PettyCashFilters } from "../types/pettyCashTypes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../../components/ui/alert-dialog";
import { toast } from "sonner@2.0.3";

interface PettyCashTableProps {
  filters: PettyCashFilters;
}

export function PettyCashTable({ filters }: PettyCashTableProps) {
  const navigate = useNavigate();
  const { data: transactions = [], isLoading } = useGetPettyCashTransactionsQuery(filters);
  const [deleteTransaction] = useDeletePettyCashTransactionMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewTransaction, setViewTransaction] = useState<PettyCash | null>(null);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteTransaction(deleteId).unwrap();
      toast.success("Transaction deleted successfully");
      setDeleteId(null);
    } catch (error) {
      toast.error("Failed to delete transaction");
      console.error("Delete error:", error);
    }
  };

  const columns: ColumnDef<PettyCash>[] = [
    {
      id: "voucherNo",
      header: "Voucher No",
      accessorKey: "voucherNo",
      cell: (row: PettyCash) => (
        <div className="flex items-center gap-2">
          {row.transactionType === "CASH_RECEIVED" ? (
            <ArrowUpCircle className="h-4 w-4 text-green-600" />
          ) : (
            <ArrowDownCircle className="h-4 w-4 text-red-600" />
          )}
          <span>{row.voucherNo}</span>
        </div>
      ),
    },
    {
      id: "date",
      header: "Date",
      accessorKey: "date",
      cell: (row: PettyCash) => new Date(row.date).toLocaleDateString("en-IN"),
    },
    {
      id: "transactionType",
      header: "Type",
      accessorKey: "transactionType",
      cell: (row: PettyCash) => (
        <Badge variant={row.transactionType === "CASH_RECEIVED" ? "default" : "secondary"}>
          {row.transactionType === "CASH_RECEIVED" ? "Cash Received" : "Expense"}
        </Badge>
      ),
    },
    {
      id: "description",
      header: "Description",
      cell: (row: PettyCash) => {
        if (row.transactionType === "CASH_RECEIVED") {
          return (
            <div className="space-y-1">
              <p>From: {row.receivedFrom}</p>
              {row.narration && (
                <p className="text-xs text-muted-foreground">{row.narration}</p>
              )}
            </div>
          );
        }
        return (
          <div className="space-y-1">
            <p className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {row.expenseCategory}
              </Badge>
              {row.images && row.images.length > 0 && (
                <ImageIcon className="h-3 w-3 text-primary" />
              )}
            </p>
            <p className="text-sm">{row.expenseDescription}</p>
            {row.payeeName && (
              <p className="text-xs text-muted-foreground">To: {row.payeeName}</p>
            )}
          </div>
        );
      },
    },
    {
      id: "amount",
      header: "Amount",
      cell: (row: PettyCash) => {
        const amount =
          row.transactionType === "CASH_RECEIVED" ? row.receivedAmount : row.expenseAmount;
        return (
          <span
            className={
              row.transactionType === "CASH_RECEIVED" ? "text-green-600" : "text-red-600"
            }
          >
            {row.transactionType === "CASH_RECEIVED" ? "+" : "-"}₹
            {amount?.toFixed(2)}
          </span>
        );
      },
    },
    {
      id: "balance",
      header: "Balance",
      accessorKey: "balance",
      cell: (row: PettyCash) => `₹${row.balance.toFixed(2)}`,
    },
    {
      id: "actions",
      header: "Actions",
      cell: (row: PettyCash) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewTransaction(row)}
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </Button>
          {row.images && row.images.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPreviewImages(row.images!.map((img) => img.url));
                setCurrentImageIndex(0);
              }}
              title="View Images"
            >
              <ImageIcon className="h-4 w-4 text-primary" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/petty-cash/${row.id}`)}
            title="Edit"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDeleteId(row.id)}
            title="Delete"
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <AdvancedDataTable
        data={transactions}
        columns={columns}
        isLoading={isLoading}
        emptyMessage="No petty cash transactions found"
      />

      {/* View Transaction Dialog */}
      <Dialog open={!!viewTransaction} onOpenChange={() => setViewTransaction(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
          </DialogHeader>
          {viewTransaction && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Voucher No</p>
                  <p>{viewTransaction.voucherNo}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p>{new Date(viewTransaction.date).toLocaleDateString("en-IN")}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <Badge
                    variant={
                      viewTransaction.transactionType === "CASH_RECEIVED" ? "default" : "secondary"
                    }
                  >
                    {viewTransaction.transactionType === "CASH_RECEIVED"
                      ? "Cash Received"
                      : "Expense"}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p
                    className={
                      viewTransaction.transactionType === "CASH_RECEIVED"
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {viewTransaction.transactionType === "CASH_RECEIVED" ? "+" : "-"}₹
                    {(viewTransaction.transactionType === "CASH_RECEIVED"
                      ? viewTransaction.receivedAmount
                      : viewTransaction.expenseAmount
                    )?.toFixed(2)}
                  </p>
                </div>
              </div>

              {viewTransaction.transactionType === "CASH_RECEIVED" ? (
                <div>
                  <p className="text-sm text-muted-foreground">Received From</p>
                  <p>{viewTransaction.receivedFrom}</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <Badge variant="outline">{viewTransaction.expenseCategory}</Badge>
                    </div>
                    {viewTransaction.payeeName && (
                      <div>
                        <p className="text-sm text-muted-foreground">Paid To</p>
                        <p>{viewTransaction.payeeName}</p>
                      </div>
                    )}
                  </div>
                  {viewTransaction.billNo && (
                    <div>
                      <p className="text-sm text-muted-foreground">Bill/Invoice No</p>
                      <p>{viewTransaction.billNo}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p>{viewTransaction.expenseDescription}</p>
                  </div>
                  {viewTransaction.images && viewTransaction.images.length > 0 && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Attached Images</p>
                      <div className="grid grid-cols-3 gap-2">
                        {viewTransaction.images.map((img, idx) => (
                          <div
                            key={img.id}
                            className="aspect-square bg-gray-100 rounded overflow-hidden cursor-pointer hover:opacity-80"
                            onClick={() => {
                              setPreviewImages(viewTransaction.images!.map((i) => i.url));
                              setCurrentImageIndex(idx);
                            }}
                          >
                            <img
                              src={img.url}
                              alt={img.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {viewTransaction.narration && (
                <div>
                  <p className="text-sm text-muted-foreground">Narration</p>
                  <p>{viewTransaction.narration}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-muted-foreground">Balance After Transaction</p>
                <p className="text-xl">₹{viewTransaction.balance.toFixed(2)}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Image Preview Dialog */}
      <Dialog
        open={previewImages.length > 0}
        onOpenChange={() => {
          setPreviewImages([]);
          setCurrentImageIndex(0);
        }}
      >
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              Image {currentImageIndex + 1} of {previewImages.length}
            </DialogTitle>
          </DialogHeader>
          {previewImages.length > 0 && (
            <div className="space-y-4">
              <img
                src={previewImages[currentImageIndex]}
                alt={`Preview ${currentImageIndex + 1}`}
                className="w-full h-auto rounded-lg"
              />
              {previewImages.length > 1 && (
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() =>
                      setCurrentImageIndex((prev) =>
                        prev > 0 ? prev - 1 : previewImages.length - 1
                      )
                    }
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {currentImageIndex + 1} / {previewImages.length}
                  </span>
                  <Button
                    variant="outline"
                    onClick={() =>
                      setCurrentImageIndex((prev) =>
                        prev < previewImages.length - 1 ? prev + 1 : 0
                      )
                    }
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the petty cash
              transaction and recalculate all subsequent balances.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
