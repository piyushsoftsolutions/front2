import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { GSTTable } from './GSTTable';
import { useGetGSTQuery, useDeleteGSTMutation } from '../api/gstApi';
import { useConfirmation } from '../../../hooks/useConfirmation';
import { toast } from 'sonner@2.0.3';
import { Plus, Search, Percent } from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';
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


export function GST() {
	const navigate = useNavigate();
	const { data: gstRecords, isLoading } = useGetGSTQuery();
	const gst = gstRecords?.gstData || [];
	const [deleteGST] = useDeleteGSTMutation();
	const { confirm } = useConfirmation();
	const [searchTerm, setSearchTerm] = useState("");
	const filteredGST = gst.filter(
		(item) =>
			item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
			item.hsnCode?.toLowerCase().includes(searchTerm.toLowerCase())
	);
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [gstToDelete, setGstToDelete] = useState<any>(null);

	const handleEdit = (gst: any) => {
		console.log("Editing GST:", gst);
		navigate(`/masters/gst/${gst._id}/edit`);
	};

	const handleDeleteClick = (gstId: string) => {
		setGstToDelete(gstId);
		setDeleteDialogOpen(true);
	};

	const handleDelete = async () => {
		if (!gstToDelete) return;

		try {
			await deleteGST(gstToDelete).unwrap();
			toast.success("GST rate deleted successfully");
			setDeleteDialogOpen(false);
			setGstToDelete(null);
		} catch (error: any) {
			toast.error(error?.data?.message || "Failed to delete GST rate");
			console.error("Error deleting gst:", error);
		}
	};

	if (isLoading) {
		return <div>Loading...</div>;
	}

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1>GST Rate Master</h1>
					<p className="text-sm text-muted-foreground">
						Manage GST rates, CGST, SGST, and IGST configurations
					</p>
				</div>
				<Button onClick={() => navigate("/masters/gst/new")}>
					<Plus className="mr-2 h-4 w-4" />
					Add GST Rate
				</Button>
			</div>

			{/* Stats */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				<TraditionalCard>
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-muted-foreground">Total Rates</p>
							<h3>{gst.length}</h3>
						</div>
						<Percent className="h-8 w-8 text-primary opacity-50" />
					</div>
				</TraditionalCard>

				<TraditionalCard>
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-muted-foreground">Active</p>
							<h3>{gst.filter((g) => g.isActive).length}</h3>
						</div>
						<div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
							<div className="h-3 w-3 rounded-full bg-green-500"></div>
						</div>
					</div>
				</TraditionalCard>

				<TraditionalCard>
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-muted-foreground">Inactive</p>
							<h3>{gst.filter((g) => !g.isActive).length}</h3>
						</div>
						<div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
							<div className="h-3 w-3 rounded-full bg-gray-500"></div>
						</div>
					</div>
				</TraditionalCard>

				<TraditionalCard>
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-muted-foreground">Avg Rate</p>
							<h3>
								{gst.length > 0
									? (
											gst.reduce((sum, g) => sum + g.rate, 0) / gst.length
									  ).toFixed(2)
									: 0}
								%
							</h3>
						</div>
						<Percent className="h-8 w-8 text-blue-500 opacity-50" />
					</div>
				</TraditionalCard>
			</div>

			{/* Search */}
			<div className="flex items-center gap-4">
				<div className="relative flex-1">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
					<Input
						placeholder="Search by name, code, or HSN..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className="pl-9"
					/>
				</div>
			</div>

			{/* Table */}
			<GSTTable
				gst={filteredGST}
				onEdit={handleEdit}
				onDelete={handleDeleteClick}
			/>

			{/* Delete Product Dialog */}
			<AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
						<AlertDialogDescription>
							This action cannot be undone. This will permanently delete the
							product from your catalog.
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