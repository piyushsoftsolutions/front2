import { useNavigate } from "react-router-dom";
import {
	useGetAccountsQuery,
	useDeleteAccountMutation,
} from "../../features/accounts/api/accountsApi";
import { AccountsTable } from "../../features/accounts/components/AccountsTable";
import { Button } from "../../components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "../../components/ui/card";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Plus, BookOpen, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useState } from "react";
import type { Account } from "../../features/accounts/types/accountTypes";

export function AccountsPage() {
	const navigate = useNavigate();
	const { data: accountsData, isLoading, refetch } = useGetAccountsQuery();
	const accounts = accountsData?.accounts || [];
	const [deleteAccount] = useDeleteAccountMutation();
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [accountToDeleteId, setAccountToDeleteId] = useState<String | null>(
		null
	);

	const handleEdit = (account: Account) => {
		navigate(`/masters/accounts/${account._id}/edit`);
	};

	const handleDeleteClick = (accountId: string) => {
		setAccountToDeleteId(accountId);
		setDeleteDialogOpen(true);
	};

	const handleDelete = async () => {
		if (!accountToDeleteId) return;
		console.log("Deleting account:", accountToDeleteId);

		try {
			await deleteAccount(accountToDeleteId).unwrap();
			toast.success("Account deleted successfully");
			setDeleteDialogOpen(false);
			setAccountToDeleteId(null);
			refetch();
		} catch (error) {
			toast.error("Failed to delete account");
			console.error("Error deleting account:", error);
		}
	};

	// Calculate stats
	const activeAccounts = accounts.filter(
		(a: Account) => a.isActive !== false
	).length;
	const inactiveAccounts = accounts.length - activeAccounts;

	return (
		<div className="p-6 space-y-6">
			{/* Header */}
			<div className="flex justify-between items-center">
				<div>
					<h1>Chart of Accounts</h1>
					<p className="text-muted-foreground">Manage your chart of accounts</p>
				</div>
				<Button onClick={() => navigate("/masters/accounts/new")}>
					<Plus className="h-4 w-4 mr-2" />
					Add Account
				</Button>
			</div>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Total Accounts
						</CardTitle>
						<BookOpen className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">
							{accountsData?.meta?.total}
						</div>
						<p className="text-xs text-muted-foreground">All account ledgers</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Active Accounts
						</CardTitle>
						<CheckCircle className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold text-green-600">
							{activeAccounts}
						</div>
						<p className="text-xs text-muted-foreground">Currently in use</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Inactive Accounts
						</CardTitle>
						<XCircle className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold text-red-600">
							{inactiveAccounts}
						</div>
						<p className="text-xs text-muted-foreground">Not in use</p>
					</CardContent>
				</Card>
			</div>

			{/* Accounts Table */}
			<Card>
				<CardHeader>
					<CardTitle>Accounts List</CardTitle>
					<CardDescription>View and manage all account ledgers</CardDescription>
				</CardHeader>
				<CardContent>
					<AccountsTable
						accounts={accounts}
						onEdit={handleEdit}
						onDelete={handleDeleteClick}
						isLoading={isLoading}
					/>
				</CardContent>
			</Card>

			{/* Delete Account Dialog */}
			<AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
						<AlertDialogDescription>
							This action cannot be undone. This will permanently delete the
							account from the chart of accounts.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	);
}
